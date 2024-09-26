#!/usr/bin/env python -B
import sys
sys.dont_write_bytecode = True  

from routes import app

if __name__ == '__main__':
    app.run(debug=True)