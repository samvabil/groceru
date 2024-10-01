from flask import Flask, jsonify, request

app = Flask(__name__)

# Custom error handler function
def create_error_response(status_code, message, error_code=None, details=None):
    response = {
        "status_code": status_code,
        "message": message,
    }
    if error_code:
        response["error_code"] = error_code
    if details:
        response["details"] = details
    
    return jsonify(response), status_code

# Example route
@app.route('/process_item', methods=['POST'])
def process_item():
    data = request.json

    # Validate that the 'name' field is present
    if 'name' not in data or not data['name']:
        return create_error_response(
            status_code=400,
            message="Missing required field: 'name'.",
            error_code="MISSING_FIELD",
            details={"field": "name", "expected_format": "non-empty string"}
        )

    # Validate that the 'quantity' field is present and is a positive integer
    if 'quantity' not in data:
        return create_error_response(
            status_code=400,
            message="Missing required field: 'quantity'.",
            error_code="MISSING_FIELD",
            details={"field": "quantity", "expected_format": "positive integer"}
        )

    try:
        quantity = int(data['quantity'])
    except ValueError:
        return create_error_response(
            status_code=400,
            message="Invalid input: 'quantity' must be an integer.",
            error_code="INVALID_INPUT",
            details={"field": "quantity", "expected_format": "positive integer"}
        )

    if quantity <= 0:
        return create_error_response(
            status_code=400,
            message="Invalid input: 'quantity' must be a positive integer.",
            error_code="INVALID_INPUT",
            details={"field": "quantity", "expected_format": "positive integer"}
        )

    # Validate other fields if needed
    if 'location' not in data or not data['location']:
        return create_error_response(
            status_code=400,
            message="Missing required field: 'location'.",
            error_code="MISSING_FIELD",
            details={"field": "location", "expected_format": "non-empty string"}
        )

    if 'use' not in data or not data['use']:
        return create_error_response(
            status_code=400,
            message="Missing required field: 'use'.",
            error_code="MISSING_FIELD",
            details={"field": "use", "expected_format": "non-empty string"}
        )

    # If everything is fine, return success response
    return jsonify({"message": "Item processed successfully!"}), 200

# Error handling for 404 - Not Found
@app.errorhandler(404)
def not_found_error(e):
    return create_error_response(404, "Resource not found.", "NOT_FOUND")

# Error handling for 500 - Internal Server Error
@app.errorhandler(500)
def internal_error(e):
    return create_error_response(500, "An internal server error occurred.", "INTERNAL_SERVER_ERROR")

if __name__ == '__main__':
    app.run(debug=True)

