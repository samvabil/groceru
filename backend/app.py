from flask import Flask, jsonify, request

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
    
    # Validate input
    if not data or 'name' not in data or 'category' not in data or 'quantity' not in data:
        return jsonify({"error": "Invalid input, please provide 'name', 'category', and 'quantity'."}), 400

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
        return jsonify({"error": "Item not found."}), 404
    return jsonify(item)

# Update an item by ID
@app.route('/items/<int:item_id>', methods=['PUT'])
def update_item(item_id):
    data = request.json
    item = items.get(item_id)
    
    # Check if the item exists
    if item is None:
        return jsonify({"error": "Item not found."}), 404
    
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
        return jsonify({"error": "Item not found."}), 404
    
    del items[item_id]
    return jsonify({"message": "Item deleted."}), 204

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
