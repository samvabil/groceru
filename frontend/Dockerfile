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

# Step 2: Serve the React build using Nginx
# Using nginx:stable instead of nginx:alpine for a more complete image
FROM nginx:stable

# Set the environment variable PORT, which Google Cloud Run will provide
ENV PORT 8080

# Copy the build output to the Nginx HTML directory
COPY --from=builder /app/build /usr/share/nginx/html

# Copy custom Nginx configuration file
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Set Nginx to use the correct port by explicitly editing the configuration
RUN sed -i 's/\${PORT}/8080/g' /etc/nginx/conf.d/default.conf

# Debugging step to verify the Nginx config file has the correct port
RUN cat /etc/nginx/conf.d/default.conf

# Expose the port Google Cloud Run will use
EXPOSE 8080

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
