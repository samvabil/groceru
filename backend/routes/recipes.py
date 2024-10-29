from flask import Blueprint, jsonify, request, session
from services.database import get_db_connection
from utils.errorhandler import create_error_response
from routes.auth import login_required
import logging
import os
import requests

# Load Edamam API credentials from environment variables
EDAMAM_APP_ID = os.getenv('EDAMAM_APP_ID', '94a3d85e')
EDAMAM_APP_KEY = os.getenv('EDAMAM_APP_KEY', '414460cb70620765a59788238f3e3db7')

# Initialize Blueprint and Logger
recipes_bp = Blueprint('recipes', __name__)
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@recipes_bp.route('/meals_generated', methods=['POST'])
@login_required
def receive_meals():
    user_id = session.get('user_id')
    if not user_id:
        logger.warning("User ID missing in session.")
        return create_error_response(401, "Unauthorized access. User ID is missing.")

    # Log the incoming JSON payload
    data = request.json
    logger.info("Received JSON payload: %s", data)

    # Retrieve required fields from request data
    meal_type = data.get('meal_type')
    dietary_restrictions = data.get('dietary_restrictions')
    items = data.get('items', [])

    # Debug extracted values
    logger.info("Extracted fields - Meal Type: %s, Dietary Restrictions: %s, Items: %s", meal_type, dietary_restrictions, items)

    # Check for missing required fields
    missing_fields = []
    if not meal_type:
        missing_fields.append("meal_type")
    if not dietary_restrictions:
        missing_fields.append("dietary_restrictions")
    if not items:
        missing_fields.append("items")

    if missing_fields:
        logger.warning("Request missing required fields: %s", ", ".join(missing_fields))
        return create_error_response(400, f"Missing required fields: {', '.join(missing_fields)}")

    # Construct the Edamam API URL with required parameters
    item_query = ','.join(items)
    recipe_url = (
        f"https://api.edamam.com/search?q={item_query}"
        f"&app_id={EDAMAM_APP_ID}&app_key={EDAMAM_APP_KEY}"
        f"&diet={dietary_restrictions}"
    )

    try:
        # Make the request to the Edamam API
        response = requests.get(recipe_url)
        response.raise_for_status()
        recipes = response.json().get('hits', [])[:5]

        # Check if any recipes were found
        if not recipes:
            logger.info("No recipes found for the given criteria.")
            return create_error_response(404, "No recipes found with the specified criteria.")

        # Format recipes for response
        recipe_links = [{"title": recipe['recipe']['label'], "link": recipe['recipe']['url']} for recipe in recipes]
        logger.info("Fetched %d recipes from Edamam API.", len(recipe_links))

        # Return formatted response
        return jsonify({
            'message': 'Recipes fetched successfully',
            'recipes': recipe_links,
            'meal_type': meal_type,
            'dietary_restrictions': dietary_restrictions
        }), 200

    except requests.exceptions.RequestException as e:
        logger.error("Error fetching recipes from Edamam API: %s", e)
        return create_error_response(500, "Error fetching recipes from Edamam API.")
