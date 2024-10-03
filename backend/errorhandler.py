from flask import jsonify

def create_error_response(status_code, message):
    response = {
        "error": message
    }
    return jsonify(response), status_code

def validate_item_data(data):
    if not data:
        return create_error_response(400, "No data provided.")
    
    if 'name' not in data or not isinstance(data['name'], str) or not data['name'].strip():
        return create_error_response(400, "Invalid input: 'name' must be a non-empty string.")
    
    if 'category' not in data or not isinstance(data['category'], str) or not data['category'].strip():
        return create_error_response(400, "Invalid input: 'category' must be a non-empty string.")
    
    if 'quantity' not in data:
        return create_error_response(400, "Missing required field: 'quantity'.")
    
    if not isinstance(data['quantity'], (int, float)) or data['quantity'] <= 0:
        return create_error_response(400, "Invalid input: 'quantity' must be a positive number.")
    
    return None  # No errors
