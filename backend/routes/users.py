from flask import Blueprint, jsonify, request, session
from bcrypt import hashpw, gensalt, checkpw
from services.database import get_db_connection
from routes.auth import login_required
import sqlite3


users_bp = Blueprint('users', __name__)

# Register new user
@users_bp.route('/register', methods=['POST'])
def register_user():
    # Get JSON data from request
    data = request.json
    first_name = data.get('first_name')
    last_name = data.get('last_name')
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    # Validate required fields
    if not first_name or not last_name or not username or not email or not password:
        return jsonify({'error': 'All fields are required.'}), 400

    # Hash the password
    password_hash = hashpw(password.encode('utf-8'), gensalt())
    
    # Connect to the database
    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        # Insert new user into the database
        cursor.execute(
            '''INSERT INTO Users (first_name, last_name, username, email, password_hash) 
            VALUES (?, ?, ?, ?, ?)''',
            (first_name, last_name, username, email, password_hash)
        )
        conn.commit()
    except sqlite3.IntegrityError:
        # Handle case where username or email already exists
        return jsonify({'error': 'Username or email already exists.'}), 409
    except Exception as e:
        # Catch any other exceptions and log the error
        return jsonify({'error': 'An error occurred while registering the user.'}), 500
    finally:
        conn.close()  # Ensure the database connection is closed

    return jsonify({'message': 'User registered successfully.'}), 201

# Login existing user
@users_bp.route('/login', methods=['POST'])
def login_user():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    conn = get_db_connection()
    cursor = conn.cursor()
    user = cursor.execute('SELECT * FROM Users WHERE username = ?', (username,)).fetchone()
    conn.close()

    if user:
        user_id = user['user_id']
        password_hash = user['password_hash']

        # Ensure password_hash is in byte format for bcrypt check
        if isinstance(password_hash, str):
            password_hash = password_hash.encode('utf-8')

        if checkpw(password.encode('utf-8'), password_hash):
            session['user_id'] = user_id
            session['username'] = username
            session['first_name'] = user['first_name']  # Added to session
            session['last_name'] = user['last_name']    # Added to session
            return jsonify({"first_name": user['first_name'], "last_name": user['last_name']})

    return jsonify({"error": "Invalid username or password."}), 401

# Logout existing user
@users_bp.route('/logout', methods=['POST'])
@login_required
def logout_user():
    session.pop('user_id', None)
    session.pop('username', None)
    session.pop('first_name', None)  # Remove first name from session
    session.pop('last_name', None)   # Remove last name from session
    return jsonify({"msg": "Logout successful."}), 200

