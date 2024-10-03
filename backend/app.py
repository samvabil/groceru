from flask import Flask, jsonify, request
from errorhandler import create_error_response, validate_item_data  # Importing the error handler functions

app = Flask(__name__)

# In-memory storage for items
items = {}
item_id_counter = 1  # To keep track of item IDs

@app.route('/')
def home():
    return "Hello, Flask is working!"

# Create a new item
@app.route('/items', methods=['POST'])
def create_item():
    global item_id_counter
    data = request.json
    
    # Validate input using the new error handler
    error_response = validate_item_data(data)
    if error_response:
        return error_response

    # Assign an ID to the new item
    item_id = item_id_counter
    items[item_id] = {
        "id": item_id,
        "name": data['name'],
        "category": data['category'],
        "quantity": data['quantity']
    }
    
    item_id_counter += 1  # Increment the item ID counter
    return jsonify(items[item_id]), 201

# Retrieve an item by ID
@app.route('/items/<int:item_id>', methods=['GET'])
def get_item(item_id):
    item = items.get(item_id)
    if item is None:
        return create_error_response(404, "Item not found.")
    return jsonify(item)

# Update an item by ID
@app.route('/items/<int:item_id>', methods=['PUT'])
def update_item(item_id):
    data = request.json
    item = items.get(item_id)
    
    # Check if the item exists
    if item is None:
        return create_error_response(404, "Item not found.")
    
    # Validate input using the new error handler
    error_response = validate_item_data(data)
    if error_response:
        return error_response
    
    # Update the item's fields if they are provided in the request
    if 'name' in data:
        item['name'] = data['name']
    if 'category' in data:
        item['category'] = data['category']
    if 'quantity' in data:
        item['quantity'] = data['quantity']
    
    return jsonify(item)

# Delete an item by ID
@app.route('/items/<int:item_id>', methods=['DELETE'])
def delete_item(item_id):
    if item_id not in items:
        return create_error_response(404, "Item not found.")
    
    del items[item_id]
    return jsonify({"message": "Item deleted."}), 204

# Error handling for 500 - Internal Server Error
@app.errorhandler(500)
def internal_error(e):
    return create_error_response(500, "An internal server error occurred.")

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3000)
