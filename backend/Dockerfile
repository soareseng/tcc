FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    FLASK_APP=run.py

ENV DATABASE_URL=postgresql://postgres:postgres@db:5432/tcc \
    SECRET_KEY=dev-secret-key \
    JWT_SECRET_KEY=dev-jwt-secret \
    FRONTEND_ORIGIN=http://localhost:3000,http://127.0.0.1:3000

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

ENTRYPOINT ["sh", "./entrypoint.sh"]
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--workers", "3", "run:app"]
