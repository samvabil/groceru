from flask import Blueprint, jsonify, request, session
from services.database import get_db_connection
from utils.errorhandler import create_error_response
from routes.auth import login_required
import logging
from dotenv import load_dotenv
import requests
import os


# Load environment variables from .env file
load_dotenv()


# Load Edamam API credentials from environment variables
EDAMAM_APP_ID = os.getenv('EDAMAM_APP_ID')
EDAMAM_APP_KEY = os.getenv('EDAMAM_APP_KEY')

# Check if credentials are loaded correctly
if not EDAMAM_APP_ID or not EDAMAM_APP_KEY:
    raise ValueError("Edamam API credentials are not set. Please check the .env file.")

# Initialize Blueprint and Logger
recipes_bp = Blueprint('recipes', __name__)
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
logger.info("Recipes blueprint initialized with Edamam API credentials.")


@recipes_bp.route('/meals_generated', methods=['POST'])
@login_required
def receive_meals():
    user_id = session.get('user_id')
    if not user_id:
        logger.warning("User ID missing in session.")
        return create_error_response(401, "Unauthorized access. User ID is missing.")

    data = request.json
    logger.info("Received JSON payload: %s", data)

    items = data.get('items', [])
    logger.info("Extracted items: %s", items)

    if not items:
        logger.warning("Request missing required fields: items")
        return create_error_response(400, "Missing required field: items")

    # Construct the item_query using item names
    item_query = ','.join(item['item_name'].strip() for item in items)
    logger.info("Constructed item query: %s", item_query)

    # Construct the recipe URL without dietary restrictions
    recipe_url = (
        f"https://api.edamam.com/search?q={item_query}"
        f"&app_id={EDAMAM_APP_ID}&app_key={EDAMAM_APP_KEY}"
    )
    # Print the constructed URL for debugging
    print("Constructed Edamam API URL:", recipe_url)  # Add this line for debugging
    # Or you can use logging if preferred:
    logger.info("Constructed Edamam API URL: %s", recipe_url)

    try:
        # Make the request to the Edamam API
        response = requests.get(recipe_url)
        response.raise_for_status()
        recipes = response.json().get('hits', [])[:5]

        if not recipes:
            logger.info("No recipes found for the given criteria.")
            return create_error_response(404, "No recipes found with the specified criteria.")

        # Format recipes for response, including calories and diet labels
        recipe_links = [
            {
                "title": recipe['recipe']['label'],
                "link": recipe['recipe']['url'],
                "calories": recipe['recipe']['calories'],
                "dietLabels": recipe['recipe']['dietLabels'] if recipe['recipe']['dietLabels'] else None  # Only include if not empty
            } for recipe in recipes
        ]

        # Remove dietLabels from response if None
        for recipe in recipe_links:
            if recipe['dietLabels'] is None:
                del recipe['dietLabels']  # Remove the dietLabels key if it's None

        logger.info("Fetched %d recipes from Edamam API.", len(recipe_links))

        return jsonify({
            'message': 'Recipes fetched successfully',
            'recipes': recipe_links
        }), 200

    except requests.exceptions.RequestException as e:
        logger.error("Error fetching recipes from Edamam API: %s", e)
        return create_error_response(500, "Error fetching recipes from Edamam API.")


@recipes_bp.route('/recipe_search', methods=['POST'])
@login_required
def search_recipes():
    """Endpoint for recipe search based on criteria from RecipeBot.js."""
    
    user_id = session.get('user_id')
    if not user_id:
        logger.warning("User ID missing in session.")
        return create_error_response(401, "Unauthorized access. User ID is missing.")

    data = request.json
    logger.info("Received JSON payload for recipe search: %s", data)

    # Extract query parameters from the request data, ensure they default to empty if None or missing
    query = data.get('cuisineType') or ''  # Cuisine type, e.g., 'italian' (default empty string if None)
    diet = data.get('diet') or ''          # Diet preference, e.g., 'balanced' (default empty string if None)
    health = data.get('allergies') or []   # Health/allergy constraints, e.g., ['alcohol-free'] (default empty list if None)
    calories = data.get('calorieRange') or ''  # Calorie range, e.g., '0-500' (default empty string if None)

    # Build health parameters string for multiple health constraints, excluding None or empty values
    health_params = ''.join(f"&health={item}" for item in health if item and item != 'None')

    # Construct the full API URL using user input and specified format
    recipe_url = f"https://api.edamam.com/search?q={query}"

    # Check if diet is 'None', and if so, set it to an empty string
    if diet == 'None':
        diet = ''

    # Append diet only if it's not empty
    if diet:
        recipe_url += f"&health={diet}"

    # Append health parameters if they exist
    if health_params:
        recipe_url += health_params

    # Append calorie range if it exists
    if calories:
        recipe_url += f"&calories={calories}"

    # Append API credentials
    recipe_url += f"&app_id={EDAMAM_APP_ID}&app_key={EDAMAM_APP_KEY}"

    logger.info("Querying Edamam API with URL: %s", recipe_url)

    try:
        # Send the request to the Edamam API
        response = requests.get(recipe_url)
        response.raise_for_status()

        # Parse the response to get recipes
        recipes = response.json().get('hits', [])[:5]

        if not recipes:
            logger.info("No recipes found for the specified criteria.")
            return create_error_response(404, "No recipes found with the specified criteria.")

        # Format recipes for response
        recipe_links = [
            {
                "title": recipe['recipe']['label'],
                "link": recipe['recipe']['url'],
                "calories": recipe['recipe']['calories'],
                "dietLabels": recipe['recipe'].get('dietLabels', [])
            } for recipe in recipes
        ]

        logger.info("Fetched %d recipes from Edamam API.", len(recipe_links))

        return jsonify({
            'message': 'Cool! Here are your recipes! Happy cooking 🍳🍝🎉',
            'recipes': recipe_links
        }), 200

    except requests.exceptions.RequestException as e:
        logger.error("Error fetching recipes from Edamam API: %s", e)
        return create_error_response(500, "Error fetching recipes from Edamam API.")
