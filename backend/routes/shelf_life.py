from flask import Blueprint, jsonify, request
import pandas as pd
import os

shelf_life_bp = Blueprint('shelf_life', __name__)

# Path to your CSV file
csv_path = "/app/database/FoodKeeper-Data.csv"

# Check if file exists
if not os.path.isfile(csv_path):
    raise FileNotFoundError(f"CSV file not found at path: {csv_path}")

# Load the CSV data into a DataFrame when the server starts
data = pd.read_csv(csv_path)

# Specify the columns you need
required_columns = [
    "Name", "Name_subtitle", "Keywords", "Pantry_Min", "Pantry_Max", "Pantry_Metric",
    "Pantry_tips", "DOP_Pantry_Min", "DOP_Pantry_Max", "DOP_Pantry_Metric", "DOP_Pantry_tips",
    "Pantry_After_Opening_Min", "Pantry_After_Opening_Max", "Pantry_After_Opening_Metric",
    "Refrigerate_Min", "Refrigerate_Max", "Refrigerate_Metric", "Refrigerate_tips",
    "DOP_Refrigerate_Min", "DOP_Refrigerate_Max", "DOP_Refrigerate_Metric", "DOP_Refrigerate_tips",
    "Refrigerate_After_Opening_Min", "Refrigerate_After_Opening_Max", "Refrigerate_After_Opening_Metric",
    "Refrigerate_After_Thawing_Min", "Refrigerate_After_Thawing_Max", "Refrigerate_After_Thawing_Metric",
    "Freeze_Min", "Freeze_Max", "Freeze_Metric", "Freeze_Tips", "DOP_Freeze_Min",
    "DOP_Freeze_Max", "DOP_Freeze_Metric", "DOP_Freeze_Tips"
]

# Filter the data to include only the required columns
filtered_data = data[required_columns]

# API endpoint to retrieve shelf life information for a product by name and location
@shelf_life_bp.route('/shelf_life', methods=['GET'])
def get_shelf_life():
    # Get the product name and location from query parameters
    product_name = request.args.get('name', '').strip().lower()
    location = request.args.get('location', '').strip().lower()
    
    if not product_name:
        return jsonify({"error": "Product name is required"}), 400

    if location not in ['pantry', 'fridge', 'freezer']:
        return jsonify({"error": "Valid location (pantry, fridge, freezer) is required"}), 400

    # Filter the DataFrame for the requested product name
    product_data = filtered_data[filtered_data['Name'].str.lower() == product_name]

    # Check if the product was found
    if product_data.empty:
        return jsonify({"error": "Product not found"}), 404

    # Select columns based on location
    if location == 'pantry':
        response_data = product_data[[
            'Pantry_Min', 'Pantry_Max', 'Pantry_Metric', 'Pantry_tips',
            'DOP_Pantry_Min', 'DOP_Pantry_Max', 'DOP_Pantry_Metric', 'DOP_Pantry_tips',
            'Pantry_After_Opening_Min', 'Pantry_After_Opening_Max', 'Pantry_After_Opening_Metric'
        ]]
    elif location == 'fridge':
        response_data = product_data[[
            'Refrigerate_Min', 'Refrigerate_Max', 'Refrigerate_Metric', 'Refrigerate_tips',
            'DOP_Refrigerate_Min', 'DOP_Refrigerate_Max', 'DOP_Refrigerate_Metric', 'DOP_Refrigerate_tips',
            'Refrigerate_After_Opening_Min', 'Refrigerate_After_Opening_Max', 'Refrigerate_After_Opening_Metric',
            'Refrigerate_After_Thawing_Min', 'Refrigerate_After_Thawing_Max', 'Refrigerate_After_Thawing_Metric'
        ]]
    elif location == 'freezer':
        response_data = product_data[[
            'Freeze_Min', 'Freeze_Max', 'Freeze_Metric', 'Freeze_Tips',
            'DOP_Freeze_Min', 'DOP_Freeze_Max', 'DOP_Freeze_Metric', 'DOP_Freeze_Tips'
        ]]

    # Convert to JSON format and drop NaN values
    response_data = response_data.dropna(axis=1).to_dict(orient='records')
    
    # Return response
    return jsonify(response_data)
