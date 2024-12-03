# Deployment Documentation for GrocerU

This document summarizes the deployment process for the GrocerU application to **Google Cloud Run**, covering tasks, changes, challenges, and steps undertaken to ensure a production-ready application. The deployment process was iterative, involving significant debugging, testing, and collaboration.

---

## Overview of Deployment Process
1. **Deployment Platform**: Google Cloud Run.
2. **Build & Deploy Mechanism**: Docker containers for both frontend and backend, stored in Docker Hub.
3. **Environment Management**: Environment variables configured for secure and dynamic operation.
4. **Key Adjustments**:
   - Changes to configuration files: `Dockerfile`, `package.json`, and `webpack.config.js`.
   - Integration of Makefiles for automated builds and deployments.
   - Replacing hard-coded URLs with dynamic configurations for production.

---

## Tasks and Changes

### Task 1: Configure Environment Variables
- Created a `.env` file to securely store sensitive information, such as:
  - API keys
  - Database connection URLs
  - External service credentials
- Updated the application to dynamically load these variables:
  - Development: `.env` file loaded locally.
  - Production: Environment variables loaded via Google Cloud Run configuration.
- Ensured a fallback mechanism for any missing variables, improving app resilience.

### Task 2: Production-Ready Configurations
- Updated **Dockerfile**:
  - Reduced image size by using multi-stage builds.
  - Ensured compatibility with production requirements (`linux/amd64` architecture).
- Adjusted **package.json** and **webpack.config.js**:
  - Enabled optimizations for production builds.
  - Removed unnecessary dependencies and configurations for faster deployment.

### Task 3: Deployment Automation with Makefiles
Two Makefiles were created for frontend and backend automation:

#### Frontend Makefile
#### Backend Makefile

## **Challenges Encountered**

### **Session Management and Cookies**

* During deployment, session handling between the frontend and backend required adjustments.  
* Debugged cookie headers and implemented consistent CORS policies.

### **Hard-Coded URLs**

* Replaced hard-coded backend and API URLs with environment-based configurations.  
* Verified seamless communication between the frontend and backend in production.

### **Debugging the Deployment**

* Encountered issues with Docker builds and configurations.  
* Iterative testing and validation were conducted both locally and on Google Cloud Run.

---

## **Deployment Commands**

### **Frontend Deployment**

Set up the environment:  
bash  
Copy code  
`make frontend-setup`

1. 

Build the Docker image:  
bash  
Copy code  
`make frontend-build`

2. 

Deploy to Google Cloud Run:  
bash  
Copy code  
`make frontend-deploy`

3. 

### **Backend Deployment**

Set up the environment:  
bash  
Copy code  
`make backend-setup`

1. 

Build the Docker image:  
bash  
Copy code  
`make backend-build`

2. 

Deploy to Google Cloud Run:  
bash  
Copy code  
`make backend-deploy`

3. 

### **Cleanup**

Remove unnecessary Docker images:

bash  
Copy code  
`make clean`
---

## **Conclusion**

The deployment of GrocerU involved configuring environment variables, updating build configurations, automating processes, and troubleshooting issues with session management and CORS. These efforts resulted in a successful deployment on Google Cloud Run, making the application production-ready. Future work may involve scaling the deployment and improving CI/CD pipelines for faster iterations.
