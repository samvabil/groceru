# frontend/Dockerfile
# Use an official Node.js image for development
FROM node:18 AS builder

# Set working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to install dependencies
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

RUN npm run build 

FROM nginx:alpine 
COPY --from=builder /app/build /usr/share/nginx/html
# Expose the port that the React app runs on
EXPOSE 80

# Start the React development server
CMD ["nginx", "-g", "daemon off;"]
