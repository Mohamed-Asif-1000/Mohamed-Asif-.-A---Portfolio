# Base image: official Python (same version as local dev, Django 6 needs 3.12+).
FROM python:3.14-slim

# Do not write .pyc bytecode files into the image.
ENV PYTHONDONTWRITEBYTECODE=1

# Send Python output straight to the console so logs show up in `docker logs`.
ENV PYTHONUNBUFFERED=1

# Everything below runs inside /app.
WORKDIR /app

# OS packages required to build psycopg2 and Pillow from source.
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy only the requirements first so this layer is cached when app code changes.
COPY requirements.txt .

# Install Python dependencies without keeping pip's download cache.
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the project source into the image.
COPY . .

# Build the static files (admin CSS/JS etc). A throwaway SECRET_KEY is only needed
# for this command, so it is passed inline and never stored in the image config.
RUN SECRET_KEY=build-only DEBUG=False python manage.py collectstatic --noinput

# Create a non-root user and give it ownership of the app directory.
RUN useradd --create-home appuser && chown -R appuser:appuser /app

# Run the container as the non-root user from here on.
USER appuser

# Document the port Gunicorn listens on.
EXPOSE 8000

# Run database migrations before starting the Django application.
# If migrations fail, Gunicorn will not start.
# One worker keeps in-process rate-limit counters and caches on one instance.
CMD python manage.py migrate --noinput && \
    exec gunicorn config.wsgi:application \
    --bind 0.0.0.0:${PORT:-8000} \
    --workers 1 \
    --threads 4