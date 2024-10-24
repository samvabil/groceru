from flask import Blueprint, jsonify, session, request, render_template, flash, redirect, url_for
from functools import wraps
#from FlaskMail import Message
from app import app
from itsdangerous import URLSafeTimedSerializer


auth_bp = Blueprint('auth', __name__)

def login_required(f):
    @wraps(f)
    def wrap(*args, **kwargs):
        if 'user_id' not in session:
            return jsonify({"error": "Unauthorized access. Please log in."}), 401
        return f(*args, **kwargs)
    return wrap

# Login status route
@auth_bp.route('/login_status', methods=['GET'])
def login_status():
    if 'user_id' in session:
        return jsonify({"logged_in": True, "user_id": session['user_id']}), 200
    else:
        return jsonify({"logged_in": False}), 200


# Password recovery ########################################################################
def generate_confirmation_token(email):
    s = URLSafeTimedSerializer(current_app.config['SECRET_KEY'])
    return s.dumps(email, salt=current_app.config['SECURITY_PASSWORD_SALT'])

def verify_password_reset_token(token, expiration=3600):
    try:
        email = s.loads(token, salt='password-recovery-salt', max_age=expiration)
    except:
        return None
    return email

# Send password reset link to email
def send_email(to, reset_url):
    from app import mail
    msg = Message("Password Reset Request", recipients=[to])
    msg.body = f"Please click the following link to reset your password: {reset_url}"
    mail.send(msg)

# Password recovery route
@auth_bp.route('/recover_password', methods=['GET', 'POST'])
def recover_password():
    if request.method == 'POST':
        email = request.form['email']
        user = User.query.filter_by(email=email).first()  # Check if user exists
        if user:
            token = generate_password_reset_token(user.email)
            reset_url = url_for('auth.reset_password', token=token, _external=True)
            send_email(user.email, reset_url)
            return jsonify({'message': 'A password reset link has been sent to your email.'}), 200
        else:
            return jsonify({'error': 'Email address not found.'}), 404

# Password reset view (to handle resetting the password)
@auth_bp.route('/reset_password/<token>', methods=['POST'])
def reset_password(token):
    email = verify_password_reset_token(token)
    if not email:
        return jsonify({'error': 'The password reset link is invalid or has expired.'}), 400

    new_password = request.json.get('password')
    user = User.query.filter_by(email=email).first()
    if user:
        user.set_password(new_password)
        db.session.commit()
        return jsonify({'message': 'Your password has been updated.'}), 200
    
    return jsonify({'error': 'User not found.'}), 404

# Helper function to hash and update user password on password reset
def set_password(user_id, new_password):
    password_hash = hashpw(new_password.encode('utf-8'), gensalt())
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('UPDATE Users SET password_hash = ? WHERE user_id = ?', (password_hash, user_id))
    conn.commit()
    conn.close()

# Password update route
@auth_bp.route('/update_password', methods=['POST'])
def update_password():
    data = request.json
    new_password = data.get('new_password')

    if not new_password:
        return jsonify({'error': 'New password is required.'}), 400

    user_id = session['user_id']  # Get the current logged-in user ID
    set_password(user_id, new_password)
    return jsonify({'message': 'Password updated successfully.'}), 200
