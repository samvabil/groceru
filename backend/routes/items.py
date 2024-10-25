from flask import Blueprint, jsonify, request, session
from services.database import get_db_connection
from utils.errorhandler import create_error_response, validate_item_data
from routes.auth import login_required
import logging

items_bp = Blueprint('items', __name__)

# Read all inventory items where in_list = 0 (i.e., not part of the grocery list)
@items_bp.route('/inventory_items', methods=['GET'])
@login_required
def get_inventory_items():
    user_id = session['user_id']
    conn = get_db_connection()

    # Fetch only items where in_list = 0 (inventory)
    items = conn.execute('SELECT * FROM Items WHERE user_id = ? AND in_list = 0', (user_id,)).fetchall()
    conn.close()

    if not items:
        return create_error_response(404, "No inventory items found.")
    
    return jsonify([dict(item) for item in items])

# Read all grocery items where in_list = 1 (i.e., part of the grocery list)
@items_bp.route('/grocery_items', methods=['GET'])
@login_required
def get_grocery_items():
    user_id = session['user_id']
    conn = get_db_connection()

    # Fetch only items where in_list = 1 (grocery)
    items = conn.execute('SELECT * FROM Items WHERE user_id = ? AND in_list = 1', (user_id,)).fetchall()
    conn.close()

    if not items:
        return create_error_response(404, "No grocery items found.")
    
    return jsonify([dict(item) for item in items])



# Read all items, regardless of `in_list` value
# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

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
    
    logger.info("Items fetched: %s", [dict(item) for item in items])  # Log items for debugging
    return jsonify([dict(item) for item in items])

# Create a new item with `in_list` field
@items_bp.route('/items', methods=['POST'])
@login_required
def create_item():
    user_id = session['user_id']
    data = request.json

    # Validate incoming data
    error_response = validate_item_data(data)
    if error_response:
        return error_response

    # Determine if this item is from the Inventory or Grocery page
    in_list = data.get('in_list', 0)  # Use 0 as default (for grocery); Inventory should explicitly send 1

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO Items (item_name, category, quantity, in_list, user_id, item_state) VALUES (?, ?, ?, ?, ?, ?)', 
        (data['item_name'], data['category'], data['quantity'], in_list, user_id, data.get('item_state', None))
    )
    
    conn.commit()
    item_id = cursor.lastrowid
    conn.close()

    return jsonify({
        "item_id": item_id,
        "item_name": data['item_name'],
        "category": data['category'],
        "quantity": data['quantity'],
        "in_list": in_list,
        "user_id": user_id,
        "item_state": data.get('item_state')
    }), 201
       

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

# Update an item by ID, including `in_list`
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

    # Update `in_list` along with other fields
    conn.execute(
        'UPDATE Items SET item_name = ?, category = ?, quantity = ?, in_list = ?, item_state = ? WHERE item_id = ?', 
        (data.get('item_name', item['item_name']),
         data.get('category', item['category']),
         data.get('quantity', item['quantity']),
         data.get('in_list', item['in_list']),  # Update `in_list` field
         data.get('item_state', item['item_state']),  # Access item_state correctly
         item_id)
    )
  
    conn.commit()
    conn.close()

    return jsonify({
        "item_id": item_id,
        "item_name": data.get('item_name', item['item_name']),
        "category": data.get('category', item['category']),
        "quantity": data.get('quantity', item['quantity']),
        "in_list": data.get('in_list', item['in_list']),  # Include `in_list` in the response
        "item_state": data.get('item_state', item['item_state']),  # Access item_state correctly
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
