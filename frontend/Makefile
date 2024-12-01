# Variables
PROJECT_ID = groceru
FRONTEND_IMAGE = gcr.io/$(PROJECT_ID)/groceru-frontend:latest
REGION = us-central1
SERVICE_NAME = groceru-frontend

# Targets
.PHONY: all frontend-setup frontend-build frontend-push frontend-deploy clean

all: frontend-build frontend-push frontend-deploy

# Frontend Service Setup
frontend-setup:
	cp .env.example .env  # Example command for environment setup

# Build the Docker image for the frontend
frontend-build:
	docker buildx build --platform linux/amd64 -t $(FRONTEND_IMAGE) --push .

# Deploy the frontend to Google Cloud Run
frontend-deploy:
	@echo "Deploying the container to Google Cloud Run..."
	gcloud run deploy $(SERVICE_NAME) \
	  --image $(FRONTEND_IMAGE) \
	  --platform managed \
	  --region $(REGION) \
	  --allow-unauthenticated \
	  --port 8080 \
	  --timeout 600

# Clean up generated Docker images
clean:
	docker rmi $(FRONTEND_IMAGE)
