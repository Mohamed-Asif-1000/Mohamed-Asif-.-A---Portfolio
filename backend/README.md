<div align="center">

# 🐍 Asif Portfolio — Backend

### Django REST API and content management system

![Python](https://img.shields.io/badge/Python-3.12%2B-3776ab?logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-6-092e20?logo=django)
![Django REST Framework](https://img.shields.io/badge/Django_REST_Framework-API-a30000?logo=django)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169e1?logo=postgresql)
![Cloudinary](https://img.shields.io/badge/Media-Cloudinary-3448c5?logo=cloudinary)
![Railway](https://img.shields.io/badge/Deployment-Railway-8b5cf6?logo=railway)

**The backend that serves portfolio content, manages admin uploads, and processes contact and resume requests.**

</div>

---

## 📑 Table of Contents

- [📖 About the Backend](#about-the-backend)
- [🏗️ Architecture](#architecture)
- [🚀 Features](#features)
- [🧠 Django App Modules](#django-app-modules)
- [⚙️ Tech Stack](#tech-stack)
- [📂 Project Structure](#project-structure)
- [🔗 API Endpoints](#api-endpoints)
- [📸 Admin Screenshots](#admin-screenshots)
- [💻 Local Setup](#local-setup)
- [🧪 Tests and Checks](#tests-and-checks)
- [🐳 Docker Setup](#docker-setup)
- [🚂 Deployment (Railway)](#deployment-railway)
- [🔐 Security and Behavior Notes](#security-and-behavior-notes)
- [👨‍💻 Project Owner](#project-owner)

---

<a id="about-the-backend"></a>
## 📖 About the Backend

This Django application is the API and content management system for the Asif Portfolio website. It exposes portfolio records to the Next.js frontend, provides admin forms for editing those records, and stores visitor messages and resume requests.

Local development uses SQLite by default. The deployment setup uses PostgreSQL on Railway and Cloudinary for uploaded media. The Google Gemini assistant is optional and is configured only on the backend.

---

<a id="architecture"></a>
## 🏗️ Architecture

```mermaid
flowchart LR
    Frontend[Next.js frontend] -->|JSON requests| API[Django REST Framework]
    Admin[Portfolio owner] -->|Content and uploads| CMS[Django admin]
    CMS --> Models[Django models]
    API --> Models
    Models --> Database[(SQLite / PostgreSQL)]
    CMS --> Media[Cloudinary media]
    API -. optional .-> Gemini[Google Gemini]
    API -. optional .-> SMTP[SMTP owner notifications]
```

```text
Visitor form
    │ POST request
    ▼
DRF validation and rate limit
    │
    ▼
Database record ─────► Django admin review
                              │
                              └── manual follow-up for resume requests
```

---

<a id="features"></a>
## 🚀 Features

- REST endpoints for portfolio sections and public content.
- Django admin CMS for portfolio content and uploaded media.
- Hero Profile roles are entered one per line and returned in order for the frontend typewriter.
- Separate Hero Profile and Contact Section configuration.
- Contact form and resume request validation, honeypot, and per-IP rate limits.
- Optional owner notification email; disabled when `NOTIFY_EMAIL_TO` is blank.
- Optional portfolio-grounded Gemini assistant.
- SQLite local setup and PostgreSQL deployment support.
- Cloudinary media storage and WhiteNoise static files.
- Health endpoint for Railway service checks.

---

<a id="django-app-modules"></a>
## 🧠 Django App Modules

| Module | Responsibility |
| --- | --- |
| `config` | Django settings, root URL configuration, and WSGI application. |
| `portfolio` | Portfolio models, admin, serializers, API views, migrations, and tests. |

---

<a id="tech-stack"></a>
## ⚙️ Tech Stack

| Technology | Responsibility |
| --- | --- |
| Django 6 | Backend framework and admin CMS. |
| Django REST Framework | JSON endpoints, serializers, and request throttling. |
| SQLite | Default local database. |
| PostgreSQL | Production database on Railway. |
| Cloudinary | Uploaded media storage and delivery. |
| Gunicorn | Production WSGI server. |
| WhiteNoise | Django static asset serving. |
| Google Gemini | Optional assistant responses. |

---

<a id="project-structure"></a>
## 📂 Project Structure

```text
backend/
├── config/
│   ├── settings.py            # Environment and Django configuration
│   ├── urls.py                # Project routes
│   └── wsgi.py                # Production WSGI entry point
├── portfolio/
│   ├── migrations/            # Database schema history
│   ├── tests/                 # API, admin, and feature tests
│   ├── admin.py               # Django admin configuration
│   ├── models.py              # Portfolio and visitor request models
│   ├── serializers.py         # API input/output formats
│   ├── urls.py                # Portfolio API routes
│   └── views.py                # API behavior
├── .env.example
├── Dockerfile
├── docker-compose.yml
├── manage.py
├── requirements.txt
└── README.md
```

---

<a id="api-endpoints"></a>
## 🔗 API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/hero/` | Hero profile; 404 until configured. |
| `GET` | `/api/about/` | About content; 404 until configured. |
| `GET` | `/api/contact-section/` | Contact copy and independent contact links. |
| `GET` | `/api/skills/` | Skill categories and skills. |
| `GET` | `/api/experience/` | Work experience. |
| `GET` | `/api/projects/` | Projects; supports exact `?tech=` filtering. |
| `GET` | `/api/education/` | Education history. |
| `GET` | `/api/certificates/` | Certificates and category filtering. |
| `GET` | `/api/achievements/` | Achievement counters. |
| `GET` | `/api/testimonials/` | Testimonials. |
| `POST` | `/api/contact/` | Store a contact form submission; 5 requests/hour/IP. |
| `POST` | `/api/resume/request/` | Store a resume request; 5 requests/hour/IP. |
| `POST` | `/api/assistant/` | Ask the optional assistant; 10 requests/hour/IP. |
| `GET` | `/api/health/` | Service health check without database access. |

### Request validation and limits

- Contact submissions require a name, valid email, subject, and a message between 10 and 2,000 characters.
- Resume requests require a valid email address.
- Assistant questions must be between 3 and 300 characters. The assistant is instructed to keep answers under 120 words.
- Contact and resume requests are limited to 5 per hour per IP. Assistant requests are limited to 10 per hour per IP, with an additional global daily cap controlled by `ASSISTANT_DAILY_LIMIT`.
- The daily assistant cap is recorded atomically in the database, shared across backend workers, and counts successful Gemini generations. Cached answers do not consume the daily cap.
- Gemini output is checked for completion; empty, blocked, or token-truncated responses are not cached or counted as successful answers.
- Contact and resume forms include a hidden honeypot field to discard basic automated submissions.

---

<a id="admin-screenshots"></a>
## 📸 Admin Screenshots

Add Django admin screenshots to the repository's root `screenshots/` directory. Suggested filenames:

| Portfolio content editor | Visitor requests |
| --- | --- |
| **Admin content** — `screenshots/backend-content-admin.png`<br><br>*Screenshot will be added here.* | **Contact / resume requests** — `screenshots/backend-requests-admin.png`<br><br>*Screenshot will be added here.* |

When you add an image, replace the placeholder with a link, for example:

```html
<img src="../screenshots/backend-content-admin.png" alt="Django admin content editor" width="600">
```

---

<a id="local-setup"></a>
## 💻 Local Setup

Use Python 3.12 or newer. From PowerShell in this directory:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Set a private Django `SECRET_KEY` in `.env`. The default database is SQLite. For local image uploads, configure Cloudinary credentials; assistant and email credentials are optional.

```powershell
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

- Admin: http://127.0.0.1:8000/admin/
- API: http://127.0.0.1:8000/api/
- Health: http://127.0.0.1:8000/api/health/

### Environment Variables

See [`.env.example`](./.env.example) for the complete commented template. Values such as `your_database_name` and `replace-with-a-generated-secret-key` are examples; replace them with your own settings. The sample contains no live project credentials or database values.

| Variable | Required | Description |
| --- | --- | --- |
| `SECRET_KEY` | Yes | Private Django signing key. |
| `DEBUG` | No | Local development flag; use `False` in deployment. |
| `ALLOWED_HOSTS` | Production | Backend hostnames served by Django. |
| `CORS_ALLOWED_ORIGINS` | Production | Allowed frontend origins. |
| `CSRF_TRUSTED_ORIGINS` | Production | Trusted browser origins for unsafe requests. |
| `DATABASE_URL` | Production | Railway Postgres URL; takes priority over `DB_*`. |
| `DB_ENGINE` | No | Use `postgres` for local PostgreSQL; defaults to SQLite. |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` | Local PostgreSQL | Local PostgreSQL connection settings. |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Uploads | Cloudinary account credentials. |
| `NUM_PROXIES` | Optional | Trusted proxy count for client IP throttling. |
| `GEMINI_API_KEY` | Optional | Backend-only key for assistant answers. |
| `GEMINI_MODEL` | Optional | Gemini model; defaults to `gemini-3.5-flash-lite`. |
| `ASSISTANT_DAILY_LIMIT` | Optional | Global daily assistant request cap; defaults to `100`. |
| `NOTIFY_EMAIL_TO` | Optional | Owner inbox; blank disables email notifications. |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `EMAIL_USE_TLS`, `DEFAULT_FROM_EMAIL` | Optional | SMTP settings used for owner notifications. |

---

<a id="tests-and-checks"></a>
## 🧪 Tests and Checks

Run the backend tests:

```powershell
python manage.py test portfolio
```

Run Django configuration and migration checks:

```powershell
python manage.py check
python manage.py makemigrations --check --dry-run
```

Tests use a temporary test database and in-memory file storage, so test runs do not upload media to Cloudinary.

---

<a id="docker-setup"></a>
## 🐳 Docker Setup

Create `.env` from `.env.example`, then from the backend directory:

```powershell
docker compose up --build
```

In another terminal:

```powershell
docker compose exec web python manage.py migrate
docker compose exec web python manage.py createsuperuser
```

The app is served at http://localhost:8000/. The container uses one Gunicorn worker; the throttling counters and cache are process-local.

---

<a id="deployment-railway"></a>
## 🚂 Deployment (Railway)

1. Create a Railway project and set the backend service root directory to `backend`.
2. Add Railway PostgreSQL so `DATABASE_URL` is available to the backend.
3. Set production variables: `SECRET_KEY`, `DEBUG=False`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, and `CSRF_TRUSTED_ORIGINS`.
4. Add Cloudinary credentials for admin-managed images.
5. Add `GEMINI_API_KEY` only if enabling assistant answers. Keep `NOTIFY_EMAIL_TO` blank if notifications should stay disabled.
6. Deploy; the Dockerfile collects static assets and starts Gunicorn.
7. Open the Railway service shell and run:

   ```sh
   python manage.py migrate
   python manage.py createsuperuser
   ```

8. Add the deployed portfolio content through the Railway admin and confirm `/api/health/` responds with `{"status":"ok"}`.

For frontend configuration, see the [Vercel guide](../frontend/README.md#deployment-vercel).

---

<a id="security-and-behavior-notes"></a>
## 🔐 Security and Behavior Notes

- Keep `.env`, Django credentials, and the Gemini key private. Never expose backend secrets through frontend variables.
- The resume request feature stores visitor emails for manual follow-up; it does not send a resume or expose a public resume file.
- Owner notification emails are optional. A blank `NOTIFY_EMAIL_TO` disables them.
- Contact and resume requests are validated, include a honeypot, and are throttled per IP.
- DRF per-IP hourly throttles use the configured Django cache; use a shared cache backend if those limits must be consistent across multiple workers or replicas.
- Assistant answers use public portfolio data, prefer Contact Section details for public contact information, and exclude private phone numbers and visitor submissions.
- The assistant explains that resume requests are reviewed manually and never provides a public resume download URL.
- Successful assistant answers are cached for one hour using both the question and current portfolio content. Editing portfolio content changes the cache key.
- The assistant returns concise plain-text responses; the frontend preserves paragraph and line breaks without rendering HTML.
- The local database and Railway database are separate; local admin data does not deploy automatically.

---

<a id="project-owner"></a>
## 👨‍💻 Project Owner

Maintained as the Django backend for [Asif Portfolio](../README.md). For full project context and the frontend guide, return to the [root README](../README.md).
