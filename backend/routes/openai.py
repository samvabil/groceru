from flask import Blueprint, jsonify, request, session
from utils.errorhandler import create_error_response
import logging
import os
from dotenv import load_dotenv
import openai  # import the openai library
import json

# Load environment variables
load_dotenv()

# OpenAI API Key from environment variables
OPENAI_API_KEY = os.getenv('OPENAI_API_KEY')

# Check if the API key is loaded correctly
if not OPENAI_API_KEY:
    raise ValueError("OpenAI API key is not set. Please check the .env file.")

# Initialize Blueprint and Logger
openai_bp = Blueprint('openai', __name__)
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
logger.info("OpenAI blueprint initialized with API credentials.")

# Initialize OpenAI API
openai.api_key = OPENAI_API_KEY

@openai_bp.route('/categorize_item', methods=['POST'])
def categorize_item():
    data = request.json
    item_name = data.get('item_name')
    
    if not item_name:
        logger.warning("Request missing required field: item_name")
        return create_error_response(400, "Missing required field: item_name")
    
    logger.info("Categorizing item: %s", item_name)

    # Construct the OpenAI API request (chat-based API)
    messages = [
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": f"Out of these categories: [Fresh Produce, Dairy, Pantry Staples, Meat and Seafood, Snacks and Beverages, Household and Miscellaneous, Frozen Foods] which category does the item '{item_name}' best fit in? Respond ONLY with the category name."}
    ]

    try:

        response = openai.ChatCompletion.create(
            model="gpt-4o", 
            messages=messages
        )

        # Extract the category from the OpenAI response
        category = response['choices'][0]['message']['content'].strip()

        if not category:
            logger.warning("No category predicted for the item.")
            return create_error_response(404, "No category predicted for the item.")

        logger.info("Category predicted by OpenAI: %s", category)
        
        return jsonify({
            'category': category  # Return the predicted category in the response
        }), 200

    except openai.error.OpenAIError as e:
        logger.error(f"Error communicating with OpenAI API: {str(e)}")
        return create_error_response(500, "Error predicting category.")
    
@openai_bp.route('/clean_ingredients', methods=['POST'])
def clean_ingredients():
    data = request.json
    ingredients = data.get('ingredients')
    
    if not ingredients or not isinstance(ingredients, list):
        logger.warning("Request missing required field: ingredients or it's not a list.")
        return create_error_response(400, "Missing required field: ingredients, or it must be a list.")
    
    logger.info("Cleaning ingredients: %s", ingredients)

    # Function to clean a single ingredient
    def clean_ingredient(item):
        # Remove quantities, units, and descriptors
        item = re.sub(r'[\d/]+(\s?[a-z]+)?(\s?[a-z]+)?', '', item)  # Remove measurements
        item = re.sub(r'\(.*?\)|,.*$', '', item)  # Remove parentheses and descriptions
        return item.strip().lower()

    try:
        # Process each ingredient in the list
        cleaned_ingredients = [clean_ingredient(ingredient) for ingredient in ingredients]
        
        logger.info("Cleaned ingredients: %s", cleaned_ingredients)
        
        return jsonify({
            'cleaned_ingredients': cleaned_ingredients  # Return the cleaned ingredients
        }), 200

    except Exception as e:
        logger.error(f"Error cleaning ingredients: {str(e)}")
        return create_error_response(500, "Error cleaning ingredients.")