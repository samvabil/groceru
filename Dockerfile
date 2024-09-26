# Step 1: Use Node.js as the base image
FROM node:14

# Step 2: Set the working directory in the container
WORKDIR /app

# Step 3: Copy package.json and package-lock.json to the working directory
COPY package.json package-lock.json ./

# Step 4: Install the dependencies (including React, ReactDOM, and Bootstrap)
RUN npm install

# Step 5: Copy the rest of your application files to the container
COPY . .

# Step 6: Expose the port your app runs on
EXPOSE 3000

# Step 7: Start the application
CMD ["npm", "start"]
