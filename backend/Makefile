# Variables
PROJECT_ID = groceru
BACKEND_IMAGE = gcr.io/$(PROJECT_ID)/groceru-backend:latest
REGION = us-central1

# Targets
.PHONY: all backend-setup backend-build backend-deploy clean

all: backend-build backend-deploy

# Backend Service
backend-setup:
	cp .env.example .env  # Example command for environment setup

backend-build:
	docker buildx build --platform linux/amd64 -t $(BACKEND_IMAGE) --push .

backend-deploy:
	gcloud run deploy groceru-backend \
	  --image $(BACKEND_IMAGE) \
	  --platform managed \
	  --region $(REGION) \
	  --allow-unauthenticated \
	  --set-env-vars SECRET_KEY="prod_secret_key",\
FLASK_RUN_HOST="0.0.0.0",\
MAIL_SERVER="smtp.gmail.com",\
MAIL_PORT="587",\
MAIL_USE_TLS="True",\
MAIL_USERNAME="groceru.team@gmail.com",\
MAIL_PASSWORD="your_email_password_here",\
MAIL_DEFAULT_SENDER="groceru.team@gmail.com",\
SECURITY_PASSWORD_SALT="prodpassword",\
EDAMAM_APP_ID="94a3d85e",\
EDAMAM_APP_KEY="414460cb70620765a59788238f3e3db7",\
OPENAI_API_KEY="your_openai_api_key_here",\
DATABASE_URL="sqlite:///database/new_groceru.db",\
FRONTEND_URL="https://groceru-frontend-8594536820.us-central1.run.app" \
	  --port 8080 \
	  --timeout 600

# Clean up generated Docker images
clean:
	docker rmi $(BACKEND_IMAGE)
