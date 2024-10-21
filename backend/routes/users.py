from flask import Blueprint, jsonify, request, session
from bcrypt import hashpw, gensalt, checkpw
from services.database import get_db_connection
from routes.auth import login_required

users_bp = Blueprint('users', __name__)

# Register new user
@users_bp.route('/register', methods=['POST'])
def register_user():
    data = request.json
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    if not username or not email or not password:
        return jsonify({'error': 'All fields are required.'}), 400

    password_hash = hashpw(password.encode('utf-8'), gensalt())
    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            'INSERT INTO Users (username, email, password_hash) VALUES (?, ?, ?)',
            (username, email, password_hash)
        )
        conn.commit()
    except sqlite3.IntegrityError:
        return jsonify({'error': 'Username or email already exists.'}), 409
    finally:
        conn.close()

    return jsonify({'message': 'User registered successfully.'}), 201

# Login existing user
@users_bp.route('/login', methods=['POST'])
def login_user():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    conn = get_db_connection()
    user = conn.execute('SELECT * FROM Users WHERE username = ?', (username,)).fetchone()
    conn.close()

    if user:
        user_id = user['user_id']
        password_hash = user['password_hash']

        if isinstance(password_hash, str):
            password_hash = password_hash.encode('utf-8')

        if checkpw(password.encode('utf-8'), password_hash):
            session['user_id'] = user_id
            session['username'] = username
            return jsonify({"msg": "Login successful."}), 200

    return jsonify({"error": "Invalid username or password."}), 401

# Logout existing user
@users_bp.route('/logout', methods=['POST'])
@login_required
def logout_user():
    session.pop('user_id', None)
    session.pop('username', None)
    return jsonify({"msg": "Logout successful."}), 200
