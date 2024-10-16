import os
from flask import Flask, jsonify, request, session
from flask_cors import CORS
import sqlite3
from bcrypt import hashpw, gensalt
from errorhandler import create_error_response, validate_item_data  # Importing the error handler functions

app = Flask(__name__)
CORS(app)

# In-memory storage for items
items = {}
item_id_counter = 1  # To keep track of item IDs

def get_db_connection():
    # Get the directory of the current file (app.py)
    base_dir = os.path.dirname(os.path.abspath(__file__))  # Absolute path to the backend directory
    db_path = os.path.join(base_dir, 'database', 'new_groceru.db')  # Construct the relative path
    conn = sqlite3.connect(db_path)  # Connect to the SQLite database
    conn.row_factory = sqlite3.Row  # Return rows as dictionaries
    
    return conn
@app.route('/')
def home():
    return "Hello, Flask is working!"

# Read all grocery items
@app.route('/items', methods=['GET'])
def get_all_items():
    conn = get_db_connection()
    items = conn.execute('SELECT * FROM Items').fetchall()  # Fetch all items
    conn.close()

    if not items:  # Check if the list is empty
        return create_error_response(404, "No items found.")

    # Convert the fetched items into a list of dictionaries
    return jsonify([dict(item) for item in items])


# Create a new item
@app.route('/items', methods=['POST'])
def create_item():
    data = request.json

    # Validate input using the new error handler
    error_response = validate_item_data(data)
    if error_response:
        return error_response

    # Insert the new item into the database
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO Items (item_name, category, quantity) VALUES (?, ?, ?)', 
                   (data['item_name'], data['category'], data['quantity']))  # Using item_name as specified
    conn.commit()
    item_id = cursor.lastrowid  # Get the ID of the newly created item
    conn.close()

    return jsonify({"item_id": item_id, "item_name": data['item_name'], "category": data['category'], "quantity": data['quantity']}), 201

# Retrieve an item by ID
@app.route('/items/<int:item_id>', methods=['GET'])
def get_item(item_id):
    conn = get_db_connection()
    item = conn.execute('SELECT * FROM Items WHERE item_id = ?', (item_id,)).fetchone()
    conn.close()
    
    if item is None:
        return create_error_response(404, "Item not found.")
    
    return jsonify(dict(item))

# Update an item by ID
@app.route('/items/<int:item_id>', methods=['PUT'])
def update_item(item_id):
    data = request.json

    # Validate input using the new error handler
    error_response = validate_item_data(data)
    if error_response:
        return error_response

    conn = get_db_connection()
    item = conn.execute('SELECT * FROM Items WHERE item_id = ?', (item_id,)).fetchone()

    if item is None:
        conn.close()
        return create_error_response(404, "Item not found.")

    # Update the item's fields if they are provided in the request
    conn.execute('UPDATE Items SET item_name = ?, category = ?, quantity = ? WHERE item_id = ?', 
                 (data.get('item_name', item['item_name']),  # Changed to item_name
                  data.get('category', item['category']), 
                  data.get('quantity', item['quantity']), 
                  item_id))
    conn.commit()
    conn.close()

    return jsonify({"item_id": item_id, "item_name": data.get('item_name', item['item_name']), "category": data.get('category', item['category']), "quantity": data.get('quantity', item['quantity'])})

# Delete an item by ID
@app.route('/items/<int:item_id>', methods=['DELETE'])
def delete_item(item_id):
    conn = get_db_connection()
    conn.execute('DELETE FROM Items WHERE item_id = ?', (item_id,))
    conn.commit()
    conn.close()

    return jsonify({"message": "Item deleted."}), 204

#Register new user
@app.route('/register', methods=['POST'])
def register_user():
    data = request.json
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    # Basic validation
    if not username or not email or not password:
        return jsonify({'error': 'All fields are required.'}), 400

    # Hash the password
    password_hash = hashpw(password.encode('utf-8'), gensalt())

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        # Insert user into the database
        cursor.execute(
            'INSERT INTO Users (username, email, password_hash) VALUES (?, ?, ?)',
            (username, email, password_hash)
        )
        conn.commit()
    except sqlite3.IntegrityError:
        return jsonify({'error': 'Username or email already exists.'}), 409
    except sqlite3.Error as e:
        return jsonify({'error': f'Database error: {str(e)}'}), 500
    finally:
        conn.close()

    return jsonify({'message': 'User registered successfully.'}), 201

#Login existing user 
@app.route('/login', methods=['POST'])
def login_user():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    session['username'] = username

    conn = get_db_connection()
    user = conn.execute('SELECT * FROM Users WHERE username = ?', (username,)).fetchone()
    conn.close()

    #ADD WHEN SESSION MANAGEMENT IS IN!! ------------------------------------------------------------
    # if user and checkpw(password.encode('utf-8'), user['password_hash'].encode('utf-8')):
    #     session['user_id'] = user['id']  # Store user ID in session
    #     return jsonify({"msg": "Login successful."}), 200
    # return jsonify({"msg": "Bad username or password"}), 401
    return jsonify({"msg": "Login successful."}), 200

# Logout existing user 
# include session.pop('username', None)

# SESSION MANAGEMENT 
app.secret_key = os.urandom(24)

# Error handling for 500 - Internal Server Error
#-----------------------------------------------------------------------------------------------------

@app.errorhandler(500)
def internal_error(e):
    return create_error_response(500, "An internal server error occurred.")

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000) #this needs to be 5000 for docker container, 
                                        #can change if youre running locally
