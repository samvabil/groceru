from flask import Blueprint, jsonify, request, session
from utils.errorhandler import create_error_response
from routes.auth import login_required
from services.database import get_db_connection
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

    # Extract the specific parameters from the nested dictionary, assuming the entire dictionary is under `cuisineType`
    # Adapt to ensure the correct field names
    payload = data.get('cuisineType', {})
    cuisine_type = payload.get('cuisineType', '')  # Get only 'Italian'
    health = payload.get('diet', '') if payload.get('diet') != 'None' else ''  # Get diet, e.g., 'vegetarian'
    allergies = payload.get('allergies', [])   # Health/allergy constraints, e.g., ['None']
    calories = payload.get('calorieRange', '')  # Calorie range, e.g., '1000-1500'

    # Log extracted values to debug
    logger.info(f"Extracted values - cuisineType: {cuisine_type}, diet: {health}, allergies: {allergies}, calorieRange: {calories}")

    # Continue with constructing the URL as previously outlined
    allergies_params = ''.join(f"&allergies={item}" for item in allergies if item and item != 'None')
    recipe_url = f"https://api.edamam.com/search?q={cuisine_type}"
    
    if calories:
        recipe_url += f"&calories={calories}"
    if health:
        recipe_url += f"&health={health}"
    if allergies_params:
        recipe_url += allergies_params
    recipe_url += f"&app_id={EDAMAM_APP_ID}&app_key={EDAMAM_APP_KEY}"

    logger.info("Querying Edamam API with URL: %s", recipe_url)

    try:
        response = requests.get(recipe_url)
        response.raise_for_status()
        recipes = response.json().get('hits', [])[:5]
        
        if not recipes:
            logger.info("No recipes found for the specified criteria.")
            return create_error_response(404, "No recipes found with the specified criteria.")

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
    


@recipes_bp.route('/save_recipe', methods=['POST'])
@login_required
def save_recipe():
    user_id = session.get['user_id']
    if not user_id:
        logger.warning("User ID missing in session.")
        return create_error_response(401, "Unauthorized access. User ID is missing.")
    
    data = request.json
    logger.info("Received JSON data: %s", data)  # Log the full JSON data for debugging


    recipe_title = data.get("title")
    recipe_link = data.get("link")
    calories = data.get("calories")
    diet_labels = data.get("dietLabels", [])

    # Validation checks
    if not recipe_title:
        return create_error_response(400, "Recipe title is required.")
    
    # Convert calories to an integer, if possible
    try:
        calories = int(calories)
    except (TypeError, ValueError):
        return create_error_response(400, "Calories must be a valid integer.")
    
    # Ensure diet_labels is a list
    if not isinstance(diet_labels, list):
        return create_error_response(400, "Diet labels must be provided as a list.")

    # Log the processed data before sending it to the database
    logger.info("Processed recipe data - User ID: %s, Title: %s, Link: %s, Calories: %d, Diet Labels: %s",
                user_id, recipe_title, recipe_link, calories, diet_labels)

    # Establish database connection
    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        # SQL insert statement (store diet_labels as JSON string for simplicity)
        query = """
            INSERT INTO recipes (user_id, title, link, calories, diet_labels)
            VALUES (?, ?, ?, ?, ?)
        """
        # Execute the query with the provided data
        cursor.execute(query, (user_id, recipe_title, recipe_link, calories, str(diet_labels)))
        
        # Log the exact query data being sent to the database
        logger.info("Inserting into database with user_id: %s, title: %s, link: %s, calories: %d, diet_labels: %s",
                    user_id, recipe_title, recipe_link, calories, diet_labels)

        # Commit the transaction
        conn.commit()
        logger.info("Recipe saved successfully for user: %s", user_id)

        return jsonify({"message": "Recipe saved successfully!"}), 201

    except Exception as e:
        # Rollback in case of error
        conn.rollback()
        logger.error("Failed to save recipe: %s", e)
        return create_error_response(500, f"Failed to save recipe: {str(e)}")

    finally:
        # Close the connection in both success and error cases
        cursor.close()
        conn.close()
