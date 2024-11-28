FROM python:3.10-slim

ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

RUN apt-get update && apt-get install -y sqlite3

COPY . .

EXPOSE 8080

CMD ["sh", "-c", "python database/query_groceru.py && flask run --host=0.0.0.0 --port=8080"]