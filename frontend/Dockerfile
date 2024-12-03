FROM node:18-buster

# Install a simple HTTP server
RUN npm install -g serve

# Set the working directory
WORKDIR /app

# Copy the React build output into the Docker image
COPY build/ .

# Expose the port
EXPOSE 8080

# Serve the React app
CMD ["serve", "-s", ".", "-l", "8080"]
