from flask import Blueprint, jsonify, request, session
from services.database import get_db_connection
from utils.errorhandler import create_error_response, validate_item_data
from routes.auth import login_required

items_bp = Blueprint('items', __name__)

# Read all grocery items
@items_bp.route('/items', methods=['GET'])
@login_required
def get_all_items():
    user_id = session['user_id']
    conn = get_db_connection()
    items = conn.execute('SELECT * FROM Items WHERE user_id = ?', (user_id,)).fetchall()
    conn.close()

    if not items:  # Check if the list is empty
        return create_error_response(404, "No items found.")
    return jsonify([dict(item) for item in items])

# Create a new item
@items_bp.route('/items', methods=['POST'])
@login_required
def create_item():
    user_id = session['user_id']
    data = request.json

    error_response = validate_item_data(data)
    if error_response:
        return error_response

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO Items (item_name, category, quantity, user_id) VALUES (?, ?, ?, ?)', 
                   (data['item_name'], data['category'], data['quantity'], user_id))
    conn.commit()
    item_id = cursor.lastrowid
    conn.close()

    return jsonify({"item_id": item_id, "item_name": data['item_name'], "category": data['category'], "quantity": data['quantity'], "user_id": user_id}), 201

# Retrieve an item by ID
@items_bp.route('/items/<int:item_id>', methods=['GET'])
@login_required
def get_item(item_id):
    conn = get_db_connection()
    item = conn.execute('SELECT * FROM Items WHERE item_id = ?', (item_id,)).fetchone()
    conn.close()

    if item is None:
        return create_error_response(404, "Item not found.")
    return jsonify(dict(item))

# Update an item by ID
@items_bp.route('/items/<int:item_id>', methods=['PUT'])
@login_required
def update_item(item_id):
    data = request.json
    user_id = session['user_id']
    
    error_response = validate_item_data(data)
    if error_response:
        return error_response

    conn = get_db_connection()
    item = conn.execute('SELECT * FROM Items WHERE item_id = ?', (item_id,)).fetchone()

    if item is None:
        conn.close()
        return create_error_response(404, "Item not found.")

    conn.execute('UPDATE Items SET item_name = ?, category = ?, quantity = ? WHERE item_id = ?', 
                 (data.get('item_name', item['item_name']), 
                  data.get('category', item['category']), 
                  data.get('quantity', item['quantity']), 
                  item_id))
    conn.commit()
    conn.close()

    return jsonify({
        "item_id": item_id,
        "item_name": data.get('item_name', item['item_name']),
        "category": data.get('category', item['category']),
        "quantity": data.get('quantity', item['quantity']),
        "user_id": user_id
    })

# Delete an item by ID
@items_bp.route('/items/<int:item_id>', methods=['DELETE'])
@login_required
def delete_item(item_id):
    user_id = session['user_id']
    conn = get_db_connection()

    item = conn.execute('SELECT * FROM Items WHERE item_id = ? AND user_id = ?', (item_id, user_id)).fetchone()
    if item is None:
        conn.close()
        return create_error_response(404, "Item not found or unauthorized to delete.")

    conn.execute('DELETE FROM Items WHERE item_id = ?', (item_id,))
    conn.commit()
    conn.close()

    return jsonify({"message": "Item deleted."}), 204
