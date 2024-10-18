import os
from flask import Flask, jsonify, request, session
from flask_cors import CORS
import sqlite3
import bcrypt
from bcrypt import hashpw, gensalt, checkpw
from errorhandler import create_error_response, validate_item_data

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}}, supports_credentials=True)

# SESSION MANAGEMENT 
app.secret_key = 'dev_secret_key' #os.urandom(24) #change #change

items = {}
item_id_counter = 1  # To keep track of item IDs

#Database connection
def get_db_connection():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    db_path = os.path.join(base_dir, 'database', 'new_groceru.db')
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row  # Return rows as dictionaries
    
    return conn

# Middleware to check if user is logged in
def login_required(f):
    def wrap(*args, **kwargs):
        if 'user_id' not in session:
            return jsonify({"error": "Unauthorized access. Please log in."}), 401
        return f(*args, **kwargs)
    wrap.__name__ = f.__name__  # Required to avoid Flask route issues
    return wrap

#Test root route
@app.route('/home')
def home():
    return "Hello, Flask is working!"

# Read all grocery items
@app.route('/items', methods=['GET'])
@login_required
def get_all_items():
    user_id = session['user_id']
    conn = get_db_connection()
    items = conn.execute('SELECT * FROM Items WHERE user_id = ?', (user_id,)).fetchall()
    conn.close()

    if not items:  # Check if the list is empty
        return create_error_response(404, "No items found.")

    # Convert the fetched items into a list of dictionaries
    return jsonify([dict(item) for item in items])


# Create a new item
@app.route('/items', methods=['POST'])
@login_required
def create_item():
    user_id = session['user_id']
    data = request.json

    # Validate input using the new error handler
    error_response = validate_item_data(data)
    if error_response:
        return error_response

    # Insert the new item into the database
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO Items (item_name, category, quantity, user_id) VALUES (?, ?, ?, ?)', 
                   (data['item_name'], data['category'], data['quantity'], user_id))  # Add user_id to the insert
    conn.commit()
    item_id = cursor.lastrowid  # Get the ID of the newly created item
    conn.close()

    return jsonify({"item_id": item_id, "item_name": data['item_name'], "category": data['category'], "quantity": data['quantity'], "user_id": user_id}), 201

# Retrieve an item by ID
@app.route('/items/<int:item_id>', methods=['GET'])
@login_required
def get_item(item_id):
    conn = get_db_connection()
    item = conn.execute('SELECT * FROM Items WHERE item_id = ?', (item_id,)).fetchone()
    conn.close()
    
    if item is None:
        return create_error_response(404, "Item not found.")
    
    return jsonify(dict(item))

# Update an item by ID
@app.route('/items/<int:item_id>', methods=['PUT'])
@login_required
def update_item(item_id):
    data = request.json
    user_id = session['user_id']  # Get the user ID from the session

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
        "user_id": user_id  # Include user_id in the response for confirmation
    })

# Delete an item by ID
@app.route('/items/<int:item_id>', methods=['DELETE'])
@login_required
def delete_item(item_id):
    user_id = session['user_id']  # Get the current user's ID
    conn = get_db_connection()

    # Check if the item belongs to the current user
    item = conn.execute('SELECT * FROM Items WHERE item_id = ? AND user_id = ?', (item_id, user_id)).fetchone()
    
    if item is None:
        conn.close()
        return create_error_response(404, "Item not found or unauthorized to delete.")

    # Proceed to delete the item
    conn.execute('DELETE FROM Items WHERE item_id = ?', (item_id,))
    conn.commit()
    conn.close()

    return jsonify({"message": "Item deleted."}), 204

# Register new user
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

    conn = get_db_connection()
    user = conn.execute('SELECT * FROM Users WHERE username = ?', (username,)).fetchone()
    conn.close()

    # Check if user is found
    if user:
        user_id = user['user_id']  # Access user ID
        password_hash = user['password_hash']  # Access password hash

        # Convert the password hash to bytes if necessary
        if isinstance(password_hash, str):
            password_hash = password_hash.encode('utf-8')  # Convert to bytes

        # Check the password
        if checkpw(password.encode('utf-8'), password_hash):
            print(user)  # Debug: Print user data
            session['user_id'] = user_id  # Store user ID in session
            session['username'] = username  # Optionally store username
            return jsonify({"msg": "Login successful."}), 200

# Logout existing user
@app.route('/logout', methods=['POST'])
@login_required
def logout_user():
    session.pop('user_id', None)
    session.pop('username', None)
    return jsonify({"msg": "Logout successful."}), 200

#test login status
@app.route('/login_status', methods=['GET'])
def login_status():
    if 'user_id' in session:
        return jsonify({"logged_in": True, "user_id": session['user_id']}), 200
    else:
        return jsonify({"logged_in": False}), 200

# Error handling for 500 - Internal Server Error
@app.errorhandler(500)
def internal_error(e):
    return create_error_response(500, "An internal server error occurred.")

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000) #this needs to be 5000 for docker container, 
                                        #can change if youre running locally
