from flask import Flask, send_from_directory

app = Flask(__name__, static_folder='frontend/build/static')

# Serve the React app
@app.route('/')
def serve_react_app():
    return send_from_directory('frontend/build', 'index.html')

# Serve static files (CSS, images, JS, etc.)
@app.route('/static/<path:path>')
def send_static(path):
    return send_from_directory('frontend/build/static', path)

if __name__ == '__main__':
    app.run(debug=True)
