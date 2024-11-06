from flask import Blueprint, jsonify, request
import pandas as pd
import numpy as np
import os

shelf_life_bp = Blueprint('shelf_life', __name__)

# Path to your CSV file
csv_path = "/app/database/FoodKeeper-Data.csv"

# Check if file exists
if not os.path.isfile(csv_path):
    raise FileNotFoundError(f"CSV file not found at path: {csv_path}")

# List of columns to consider, excluding Category_ID and ID
valid_columns = [
    "Name", "Name_subtitle", "Keywords", 
    "Pantry_Min", "Pantry_Max", "Pantry_Metric", "Pantry_tips", 
    "DOP_Pantry_Min", "DOP_Pantry_Max", "DOP_Pantry_Metric", "DOP_Pantry_tips", 
    "Pantry_After_Opening_Min", "Pantry_After_Opening_Max", "Pantry_After_Opening_Metric", 
    "Refrigerate_Min", "Refrigerate_Max", "Refrigerate_Metric", "Refrigerate_tips", 
    "DOP_Refrigerate_Min", "DOP_Refrigerate_Max", "DOP_Refrigerate_Metric", "DOP_Refrigerate_tips", 
    "Refrigerate_After_Opening_Min", "Refrigerate_After_Opening_Max", "Refrigerate_After_Opening_Metric", 
    "Refrigerate_After_Thawing_Min", "Refrigerate_After_Thawing_Max", "Refrigerate_After_Thawing_Metric", 
    "Freeze_Min", "Freeze_Max", "Freeze_Metric", "Freeze_Tips", 
    "DOP_Freeze_Min", "DOP_Freeze_Max", "DOP_Freeze_Metric", "DOP_Freeze_Tips"
]

# Load the CSV data into a DataFrame when the server starts, with only the relevant columns
data = pd.read_csv(csv_path, usecols=valid_columns)

# Helper function to get shelf life information for a specific location
def get_shelf_life_info(row, location):
    location_columns_map = {
        'pantry': [
            'Pantry_Min', 'Pantry_Max', 'Pantry_Metric', 'Pantry_tips',
            'DOP_Pantry_Min', 'DOP_Pantry_Max', 'DOP_Pantry_Metric', 'DOP_Pantry_tips',
            'Pantry_After_Opening_Min', 'Pantry_After_Opening_Max', 'Pantry_After_Opening_Metric'
        ],
        'fridge': [
            'Refrigerate_Min', 'Refrigerate_Max', 'Refrigerate_Metric', 'Refrigerate_tips',
            'DOP_Refrigerate_Min', 'DOP_Refrigerate_Max', 'DOP_Refrigerate_Metric', 'DOP_Refrigerate_tips',
            'Refrigerate_After_Opening_Min', 'Refrigerate_After_Opening_Max', 'Refrigerate_After_Opening_Metric',
            'Refrigerate_After_Thawing_Min', 'Refrigerate_After_Thawing_Max', 'Refrigerate_After_Thawing_Metric'
        ],
        'freezer': [
            'Freeze_Min', 'Freeze_Max', 'Freeze_Metric', 'Freeze_Tips',
            'DOP_Freeze_Min', 'DOP_Freeze_Max', 'DOP_Freeze_Metric', 'DOP_Freeze_Tips'
        ]
    }
    
    # Default to "any" if location is not valid
    if location not in location_columns_map and location != 'any':
        return {}

    storage_info = {}
    
    # If location is 'any', include all location information
    if location == 'any':
        for loc, cols in location_columns_map.items():
            storage_info[loc] = row[cols].dropna().to_dict() if not row[cols].isna().all() else f"Not recommended to store in {loc}"
    else:
        cols = location_columns_map.get(location, [])
        storage_info[location] = row[cols].dropna().to_dict() if not row[cols].isna().all() else f"Not recommended to store in {location}"
    
    return storage_info

# API endpoint to retrieve shelf life information for a product by name and location
@shelf_life_bp.route('/shelf_life', methods=['GET'])
def get_shelf_life():
    # Get the product name and location from query parameters
    product_name = request.args.get('name', '').strip().lower()
    location = request.args.get('location', 'any').strip().lower()  # Default to 'any' if location is not provided

    if not product_name:
        return jsonify({"error": "Product name is required"}), 400

    # Filter the DataFrame for an exact match on the requested product name
    product_data = data[data['Name'].str.lower() == product_name]

    # Check if the product was found
    if product_data.empty:
        return jsonify({"error": "Product not found"}), 404

    # If multiple matches are found, return a selection summary
    if len(product_data) > 1:
        selection_summary = [
            {
                "Name": row["Name"],
                "Name_subtitle": row["Name_subtitle"],
                "Keywords": row["Keywords"]
            }
            for _, row in product_data.iterrows()
        ]
        return jsonify({"options": selection_summary}), 200

    # If only one match, return the shelf life details for the specified location
    selected_item = product_data.iloc[0]
    shelf_life_info = get_shelf_life_info(selected_item, location)

    response_data = {
        "Name": selected_item["Name"],
        "Name_subtitle": selected_item["Name_subtitle"],
        "Keywords": selected_item["Keywords"],
        **shelf_life_info
    }

    response_data = product_data.replace({np.nan: None}).to_dict(orient='records')

    return jsonify(response_data)