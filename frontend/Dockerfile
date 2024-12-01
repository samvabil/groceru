# Step 1: Build the React app
FROM node:18-buster AS builder

WORKDIR /app

# Copy package.json and package-lock.json
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy all files and build the project
COPY . .

RUN npm run build

# Step 2: Serve the React build using Nginx (using lightweight Alpine image)
FROM nginx:alpine

# Set the default environment variable for PORT
ENV PORT 8080

# Copy the build output to the Nginx HTML directory
COPY --from=builder /app/build /usr/share/nginx/html

# Copy custom Nginx configuration file
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Substitute the PORT variable in the Nginx configuration
RUN envsubst '${PORT}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

# Expose the port
EXPOSE 8080

# Start the Nginx server
CMD ["nginx", "-g", "daemon off;"]
