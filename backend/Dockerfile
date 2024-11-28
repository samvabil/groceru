# Step 1: Base image
FROM python:3.10-slim

# Step 2: Environment Variables
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1
ENV FLASK_APP=app.py  # Specifies the main entry point for Flask
ENV PORT=8080         # Set the default port to 8080 for Cloud Run

# Step 3: Set working directory
WORKDIR /app

# Step 4: Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Step 5: Install additional dependencies (like sqlite3)
RUN apt-get update && apt-get install -y sqlite3

# Step 6: Copy the rest of the application
COPY . .

# Step 7: Expose the default port
EXPOSE 8080

# Step 8: Start the application
CMD ["sh", "-c", "python database/query_groceru.py && flask run --host=0.0.0.0 --port=8080"]
