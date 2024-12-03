# Variables
PROJECT_ID = groceru
BACKEND_IMAGE = gcr.io/$(PROJECT_ID)/groceru-backend:latest
REGION = us-central1
SERVICE_NAME = groceru-backend-new

# Targets
.PHONY: all backend-setup backend-build backend-deploy clean

all: backend-build backend-deploy

# Backend Service Setup
backend-setup:
	cp .env.example .env  # Example command for environment setup

# Build the Docker image for the backend
backend-build:
	docker buildx build --platform linux/amd64 -t $(BACKEND_IMAGE) --push .

# Deploy the backend to Google Cloud Run
backend-deploy:
	gcloud run deploy $(SERVICE_NAME) \
	  --image $(BACKEND_IMAGE) \
	  --platform managed \
	  --region $(REGION) \
	  --allow-unauthenticated \
	  --port 8080 \
	  --timeout 600

# Clean up generated Docker images
clean:
	docker rmi $(BACKEND_IMAGE)
