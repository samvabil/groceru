from flask import Blueprint, jsonify, request, session
from utils.errorhandler import create_error_response
import logging
import requests
import os
from dotenv import load_dotenv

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

@openai_bp.route('/categorize_item', methods=['POST'])
def categorize_item():
    data = request.json
    item_name = data.get('item_name')
    
    if not item_name:
        logger.warning("Request missing required field: item_name")
        return create_error_response(400, "Missing required field: item_name")
    
    logger.info("Categorizing item: %s", item_name)

    # Construct the OpenAI API prompt
    prompt = f"Out of these categories: [Fresh Produce, Dairy, Pantry Staples, etc.], 
        which best fits '{item_name}'? Respond ONLY with the name of the category."
    
    # Set up OpenAI API request
    headers = {
        'Authorization': f'Bearer {OPENAI_API_KEY}',
        'Content-Type': 'application/json'
    }
    payload = {
        'prompt': prompt,
        'max_tokens': 10,
    }

    try:
        response = requests.post('https://api.openai.com/v1/completions', headers=headers, json=payload)
        response.raise_for_status()
        result = response.json()

        # Extract the category from OpenAI response
        category = result.get('choices', [{}])[0].get('text', '').strip()

        if not category:
            return create_error_response(404, "No category predicted for the item.")

        logger.info("Category predicted by OpenAI: %s", category)
        
        return jsonify({
            'message': 'Category predicted successfully',
            'category': category
        }), 200

    except requests.exceptions.RequestException as e:
        logger.error("Error communicating with OpenAI API: %s", e)
        return create_error_response(500, "Error predicting category.")