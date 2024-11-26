# Deployment Summary

## Task 1: Configure Environment Variables for Deployment
- Set up a `.env` file to securely store sensitive configuration values (e.g., API keys, database URL).
- Updated the app to dynamically load environment variables for both development and production environments.

## Task 2: Set Up Deployment Platform and Production Changes
- Updated Docker configurations to ensure production readiness.
- Deployed the backend to Google Cloud Run using Docker Hub images.
- Adjusted the frontend to communicate with the deployed backend.
- Verified that the app works seamlessly in production, with clear documentation of the process.

These tasks ensured the app is secure, production-ready, and successfully deployed with proper environment configurations.

Here’s comprehensive documentation for deploying your **GrocerU** application, covering the steps from building the images to verifying the deployment.

---

## **Deployment Documentation for GrocerU**

### **Prerequisites**
1. Docker and Docker Compose installed on your local machine or server.
2. Correct directory structure for your project:
   ```
   groceru/
   ├── backend/
   │   ├── Dockerfile
   │   ├── app.py
   │   ├── requirements.txt
   │   ├── routes/
   │   └── ...
   ├── frontend/
   │   ├── Dockerfile
   │   ├── nginx.conf
   │   ├── package.json
   │   ├── src/
   │   └── ...
   ├── docker-compose.yml
   └── README.md
   ```

### **Step 1: Verify Frontend Build**
1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the React app:
   ```bash
   npm run build
   ```
4. Confirm that the `build/` folder contains:
   - `index.html`
   - `bundle.js`
   - All required static assets (CSS, images, etc.)

---

### **Step 2: Configure Docker**

#### **Frontend Dockerfile**
Ensure the `frontend/Dockerfile` looks like this:
```dockerfile
# Stage 1: Build React App
FROM node:18 as builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with NGINX
FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### **Backend Dockerfile**
Ensure the `backend/Dockerfile` looks like this:
```dockerfile
FROM python:3.10
WORKDIR /app
COPY requirements.txt ./
RUN apt-get update && apt-get install -y sqlite3
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["python", "app.py"]
```

#### **docker-compose.yml**
Your `docker-compose.yml` should look like this:
```yaml
version: '3.8'
services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "8080:80"
    depends_on:
      - backend

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      - FLASK_ENV=production
networks:
  default:
    name: app-network
```

---

### **Step 3: Build and Run Containers**
1. Navigate to the root directory:
   ```bash
   cd groceru
   ```
2. Build and start the containers:
   ```bash
   docker compose up --build
   ```
3. Verify the logs for any errors.

---

### **Step 4: Verify Deployment**
1. Frontend: Open a browser and visit:
   ```
   http://localhost:8080
   ```
   You should see your React app with CSS, images, and functionality intact.
   
2. Backend: Verify API endpoints:
   ```
   http://localhost:5000/api
   ```
   Use tools like **Postman** or **cURL** to test backend API functionality.

---

### **Step 5: Production Deployment**

For production, consider using a cloud service like AWS, GCP, or DigitalOcean. Here’s how you can set it up on a cloud server:

#### **1. Push Images to Docker Hub**
1. Tag your images:
   ```bash
   docker tag eggsiebacon/frontend:prod your-dockerhub-username/groceru-frontend:latest
   docker tag eggsiebacon/backend:prod your-dockerhub-username/groceru-backend:latest
   ```
2. Push images:
   ```bash
   docker push your-dockerhub-username/groceru-frontend:latest
   docker push your-dockerhub-username/groceru-backend:latest
   ```

#### **2. Run on a Cloud Server**
1. SSH into your cloud server.
2. Pull the images:
   ```bash
   docker pull your-dockerhub-username/groceru-frontend:latest
   docker pull your-dockerhub-username/groceru-backend:latest
   ```
3. Copy your `docker-compose.yml` to the server.
4. Start the app:
   ```bash
   docker compose up -d
   ```

---

### **Step 6: Debugging Tips**
- Check logs for errors:
  ```bash
  docker logs <container-name>
  ```
- Inspect the network:
  ```bash
  docker network ls
  docker network inspect app-network
  ```
- Ensure the frontend correctly proxies requests to the backend (`/api`).