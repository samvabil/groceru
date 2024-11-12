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

    # Extract items, diet, health, and calorie range from the request data
    items = data.get('items', [])
    diet = data.get('diet')
    health = data.get('health')
    calories = data.get('calories')
    logger.info("Extracted items: %s, diet: %s, health: %s, calories: %s", items, diet, health, calories)

    if not items:
        logger.warning("Request missing required fields: items")
        return create_error_response(400, "Missing required field: items")

    # Construct the item_query using item names
    item_query = ','.join(item['item_name'].strip() for item in items)
    logger.info("Constructed item query: %s", item_query)

    # Construct the recipe URL with dietary preferences if available
    recipe_url = (
        f"https://api.edamam.com/search?q={item_query}"
        f"&app_id={EDAMAM_APP_ID}&app_key={EDAMAM_APP_KEY}"
    )
    
    # Add new optional parameters to the URL if provided
    if diet:
        recipe_url += f"&diet={diet}"
    if health:
        recipe_url += f"&health={health}"
    if calories:
        recipe_url += f"&calories={calories}"

    logger.info("Querying Edamam API with URL: %s", recipe_url)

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
                "dietLabels": recipe['recipe']['dietLabels'] if recipe['recipe']['dietLabels'] else None
            } for recipe in recipes
        ]

        # Remove dietLabels from response if None
        for recipe in recipe_links:
            if recipe['dietLabels'] is None:
                del recipe['dietLabels']

        logger.info("Fetched %d recipes from Edamam API.", len(recipe_links))

        return jsonify({
            'message': 'Recipes fetched successfully',
            'recipes': recipe_links
        }), 200

    except requests.exceptions.RequestException as e:
        logger.error("Error fetching recipes from Edamam API: %s", e)
        return create_error_response(500, "Error fetching recipes from Edamam API.")

# Save a recipe TO the database
@recipes_bp.route('/recipes', methods=['POST'])
@login_required
def save_recipe():
    user_id = session.get('user_id')
    if not user_id:
        return create_error_response(401, "Unauthorized access. User ID is missing!")
    data = request.json
    title = data.get('title')
    link = data.get('link')
    calories = data.get('calories',0)
    diet_labels = ','.join(data.get('dietLabels',[]))

    if not title or not link:
        return create_error_response(401,"Missing link and title")
    #inserts new recipe record into the recipes table 
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO Recipes (user_id, title, link, calories, diet_labels) VALUES (?, ?, ?, ?, ?)',
        (user_id, title, link, calories, diet_labels)
    )
    conn.commit()
    recipe_id = cursor.lastrowid
    conn.close()

    return jsonify({
        "message": "Recipes saved successfully 💫",
        "recipe_id": recipe_id,
        "title": title,
        "link": link,
        "calories":calories,
        "diet_labels": diet_labels
    }), 201

# Retrieve all saved recipes for the logged-in users 
@recipes_bp.route('/recipes', methods=['GET'])
@login_required
def get_save_recipe():
    user_id = session.get('user_id')
    conn = get_db_connection()
    recipes = conn.execute('SELECT * FROM Recipes WHERE user_id = ?', (user_id,)).fetchall()
    conn.close()

    if not recipes:
        return create_error_response(404, "No saved recipes found 🙊!")
    saved_recipes = [
        {
            "id": recipe['id'],
            "title": recipe['title'],
            "link": recipe['link'],
            "calories": recipe['calories'],
            "diet_labels": recipe['diet_labels'],
        }
        for recipe in recipes
    ]
    return jsonify(saved_recipes), 200
