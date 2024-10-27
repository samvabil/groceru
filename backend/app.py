from flask import Flask
from flask_cors import CORS
from routes.items import items_bp
from routes.users import users_bp
from routes.auth import auth_bp
from routes.shelf_life import shelf_life_bp

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}}, supports_credentials=True)

app.secret_key = 'dev_secret_key'

# Register blueprints
app.register_blueprint(items_bp)
app.register_blueprint(users_bp)
app.register_blueprint(auth_bp)
app.register_blueprint(shelf_life_bp)

# Root route for testing
@app.route('/home')
def home():
    return "Hello, Flask is working!"

# Error handling for 500 - Internal Server Error
@app.errorhandler(500)
def internal_error(e):
    return {"error": "An internal server error occurred."}, 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
