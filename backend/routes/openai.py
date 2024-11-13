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
        {"role": "user", "content": f"Out of these categories: Fresh Produce, Dairy, Pantry Staples, etc., which category does the item '{item_name}' best fit in? Respond ONLY with the category name."}
    ]

    try:
        # Call the chat completions endpoint of OpenAI's new chat-based API
        response = openai.ChatCompletion.create(
            model="gpt-4o",  # Choose the correct model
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