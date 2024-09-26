import os 
from flask import render_template, Flask
from markupsafe import escape # Protects against injection attacks

app = Flask("groceru")

@app.route('/')
def home():
    return render_template('home.html')