 <div align="center">

# 🐍 Mohamed Asif.A Portfolio — Backend

### Django REST API and Content Management System

![Python](https://img.shields.io/badge/Python-3.12%2B-3776ab?logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-6-092e20?logo=django)
![Django REST Framework](https://img.shields.io/badge/Django_REST_Framework-API-a30000?logo=django)
![PostgreSQL](https://img.shields.io/badge/Database-Neon_PostgreSQL-4169e1?logo=postgresql)
![Cloudinary](https://img.shields.io/badge/Media-Cloudinary-3448c5?logo=cloudinary)
![Docker](https://img.shields.io/badge/Container-Docker-2496ed?logo=docker)
![Render](https://img.shields.io/badge/Deployment-Render-46e3b7?logo=render)

**The backend that powers the portfolio website, manages dynamic content, processes visitor requests, and provides optional AI-powered assistance.**

Built with Django and Django REST Framework, the backend provides a REST API, an administrative content management system, database integration, media storage, request validation, and optional Google Gemini integration.

<br/>

<a href="https://mohamed-asif-portfolio.onrender.com/api/health/">
  <strong>⚡ Backend API Health</strong>
</a>
&nbsp; • &nbsp;
<a href="https://mohamed-asif-portfolio-eta.vercel.app/">
  <strong>🌐 Live Portfolio</strong>
</a>
&nbsp; • &nbsp;
<a href="https://github.com/Mohamed-Asif-1000/Mohamed-Asif-.-A---Portfolio">
  <strong>📂 GitHub Repository</strong>
</a>

</div>

---

## 📑 Table of Contents

- [📖 About the Backend](#-about-the-backend)
- [🏗️ Backend Architecture](#️-backend-architecture)
- [🚀 Features](#-features)
- [🧠 Django App Modules](#-django-app-modules)
- [⚙️ Technology Stack](#️-technology-stack)
- [📂 Project Structure](#-project-structure)
- [🔗 API Endpoints](#-api-endpoints)
- [🛡️ Request Validation and Rate Limits](#️-request-validation-and-rate-limits)
- [📸 Admin Screenshots](#-admin-screenshots)
- [💻 Local Setup](#-local-setup-windows-powershell)
- [🔐 Environment Variables](#-environment-variables)
- [🧪 Tests and Checks](#-tests-and-checks)
- [🐳 Docker Setup](#-docker-setup)
- [🚀 Render Deployment](#-render-deployment)
- [🔒 Security and Behaviour Notes](#-security-and-behaviour-notes)
- [👨‍💻 Project Owner](#-project-owner)

---

## 📖 About the Backend

The backend is a Django application developed for the Mohamed Asif.A Portfolio website.

It serves as the application's REST API and content management system, allowing the frontend to retrieve portfolio information while providing an administrative interface for managing content and uploaded media.

It also handles visitor contact submissions, resume requests, and optional AI assistant questions.

The backend and frontend are maintained as separate applications:

- **Frontend:** Next.js, React, TypeScript, and Tailwind CSS.
- **Backend:** Python, Django, and Django REST Framework.
- **Production database:** Neon PostgreSQL.
- **Media storage:** Cloudinary.
- **Backend hosting:** Render.
- **Frontend hosting:** Vercel.

Local development supports SQLite and PostgreSQL. Production uses Neon PostgreSQL for persistent database storage.

Google Gemini integration is optional and configured exclusively on the backend.

---

## 🏗️ Backend Architecture

The backend follows a modular Django architecture that separates application configuration, database models, administrative content management, serialization, and API request handling.

### Application Architecture

```mermaid
flowchart LR
    Frontend["🌐 Next.js Frontend"]
    API["Django REST Framework"]
    Admin["Django Admin CMS"]
    Models["Django Models"]
    Database[("Neon PostgreSQL")]
    Media["Cloudinary Media Storage"]
    Gemini["Google Gemini"]
    SMTP["SMTP Notifications"]

    Frontend -->|"JSON Requests"| API
    Admin -->|"Content Management"| Models
    API --> Models
    Models --> Database
    Admin --> Media
    API -.->|"Optional Assistant"| Gemini
    API -.->|"Optional Notifications"| SMTP
```

### Visitor Request Workflow

```text
             Visitor Submission
                     |
                     ▼
              Django REST API
                     |
                     ▼
          Request Validation and
             Honeypot Checks
                     |
                     ▼
              Rate Limiting
                     |
                     ▼
             Database Storage
                     |
                     ▼
              Django Admin
                     |
                     ▼
             Manual Review
```

### Content Management Workflow

1. The administrator logs into Django Admin.
2. Portfolio information is created or updated.
3. Django stores the information in the configured database.
4. Uploaded images and media are stored through Cloudinary.
5. The Next.js frontend retrieves the published content through the REST API.
6. The frontend displays the updated portfolio information.

---

## 🚀 Features

### 🌐 REST API

- Dedicated API endpoints for portfolio sections.
- JSON responses through Django REST Framework.
- Serialized portfolio records for frontend consumption.
- Technology-based project filtering.
- Certificate category filtering.
- Public portfolio content retrieval.
- Health endpoint for deployment verification.

### 🛠️ Django Admin CMS

- Centralised portfolio content management.
- Separate Hero Profile and Contact Section configuration.
- Management of skills, projects, experience, education, and certificates.
- Management of achievements and testimonials.
- Uploaded image and media management through Cloudinary.
- Visitor contact and resume request review.

### 🎯 Dynamic Hero Profile

- Hero profile information managed through Django Admin.
- Multiple animated role descriptions.
- Roles entered one per line.
- Role descriptions returned in their configured order for the frontend typewriter animation.

### 📩 Contact and Resume Request Management

- Contact form submission handling.
- Resume request email collection.
- Server-side input validation.
- Hidden honeypot field for basic automated spam protection.
- Per-IP request throttling.
- Database storage for administrative review.
- Optional owner notification emails.

Resume requests are stored for manual follow-up. The backend does not automatically send a resume or expose a public resume-download endpoint.

### 🤖 Optional AI Assistant

- Google Gemini integration through the backend.
- Answers grounded in public portfolio information.
- Contact Section details used for public contact information.
- Private phone numbers and visitor submissions excluded from assistant responses.
- Question validation and per-IP rate limiting.
- Additional database-backed daily generation limit.
- One-hour response caching.
- Incomplete, blocked, or truncated Gemini responses are not cached or counted as successful generations.

The assistant can be disabled by leaving its backend configuration unset and hiding the frontend widget.

### 🗄️ Database Support

- SQLite for local development.
- PostgreSQL support for local and production environments.
- Neon PostgreSQL for production database hosting.
- Environment-based database configuration.
- Database-backed assistant generation limits.

### 🖼️ Media and Static Files

- Cloudinary integration for uploaded portfolio media.
- Persistent media storage independent of the application container.
- WhiteNoise for Django static file serving.
- Static asset collection during deployment.

### ❤️ Health Monitoring

- Dedicated `/api/health/` endpoint.
- Lightweight service health response.
- Used to verify that the deployed backend is responding.

---

## 🧠 Django App Modules

The Django backend is organised into two primary modules.

| Module      | Responsibility                                                          |
| ----------- | ----------------------------------------------------------------------- |
| `config`    | Django settings, root URL configuration, and WSGI application.          |
| `portfolio` | Portfolio models, admin, serializers, API views, migrations, and tests. |

### `config`

Contains the project-level configuration, including:

- Django settings and environment configuration.
- Root URL routing.
- WSGI application entry point.

### `portfolio`

Contains the main portfolio application functionality, including:

- Database models.
- Django Admin configuration.
- API serializers.
- API views and request handling.
- Application URLs.
- Database migrations.
- Automated tests.

---

## ⚙️ Technology Stack

| Technology            | Responsibility                                           |
| --------------------- | -------------------------------------------------------- |
| Python 3.12+          | Backend programming language and runtime.                |
| Django 6              | Backend framework and administrative CMS.                |
| Django REST Framework | REST API endpoints, serializers, and request throttling. |
| SQLite                | Local development database option.                       |
| PostgreSQL            | Relational database used in production through Neon.     |
| Cloudinary            | Uploaded media storage and delivery.                     |
| Gunicorn              | Production WSGI server.                                  |
| WhiteNoise            | Django static asset serving.                             |
| Docker                | Containerised application deployment.                    |
| Docker Compose        | Local multi-container development environment.           |
| Google Gemini         | Optional AI assistant integration.                       |
| Render                | Production backend hosting.                              |
| Neon                  | Managed PostgreSQL database hosting.                     |

---

## 📂 Project Structure

The backend follows Django's standard project structure, with project configuration separated from the portfolio application.

```text
backend/
│
├── config/
│   ├── settings.py             # Environment and Django configuration
│   ├── urls.py                 # Project-level URL configuration
│   └── wsgi.py                 # Production WSGI entry point
│
├── portfolio/
│   ├── migrations/             # Database schema history
│   ├── tests/                  # API, admin, and feature tests
│   ├── admin.py                # Django admin configuration
│   ├── models.py               # Portfolio and visitor request models
│   ├── serializers.py          # API input and output formats
│   ├── urls.py                 # Portfolio API routes
│   └── views.py                # API request handling
│
├── .env.example                # Example environment configuration
├── Dockerfile                  # Backend Docker configuration
├── docker-compose.yml          # Local multi-container setup
├── manage.py                   # Django management utility
├── requirements.txt            # Python dependencies
└── README.md
```

### Directory Responsibilities

| Directory / File           | Description                                            |
| -------------------------- | ------------------------------------------------------ |
| `config/`                  | Main Django project configuration.                     |
| `portfolio/`               | Portfolio application and API implementation.          |
| `portfolio/migrations/`    | Database migration files.                              |
| `portfolio/tests/`         | Automated application tests.                           |
| `portfolio/admin.py`       | Admin interface configuration.                         |
| `portfolio/models.py`      | Database models.                                       |
| `portfolio/serializers.py` | API serialization and validation.                      |
| `portfolio/views.py`       | API endpoint behaviour.                                |
| `Dockerfile`               | Container image and application startup configuration. |
| `docker-compose.yml`       | Local Docker services.                                 |
| `requirements.txt`         | Python package dependencies.                           |

---

## 🔗 API Endpoints

All API endpoints are mounted under `/api/`.

The application routes are defined in `portfolio/urls.py`, while the Django administration interface is available under `/admin/`.

The API index at [`/api/`](https://mohamed-asif-portfolio.onrender.com/api/) lists the available endpoints and links to each one.

### Public Portfolio Endpoints

| Method | Endpoint                | Purpose                                                   |
| ------ | ----------------------- | --------------------------------------------------------- |
| `GET`  | `/api/`                 | Lists the available API endpoints.                        |
| `GET`  | `/api/hero/`            | Retrieves the hero profile. Returns 404 until configured. |
| `GET`  | `/api/about/`           | Retrieves About content. Returns 404 until configured.    |
| `GET`  | `/api/contact-section/` | Retrieves contact copy and public contact details.        |
| `GET`  | `/api/skills/`          | Retrieves skill categories and nested skills.             |
| `GET`  | `/api/experience/`      | Retrieves experience records.                             |
| `GET`  | `/api/projects/`        | Retrieves projects; supports exact `?tech=` filtering.    |
| `GET`  | `/api/education/`       | Retrieves education records.                              |
| `GET`  | `/api/certificates/`    | Retrieves certificates; supports `?category=` filtering.  |
| `GET`  | `/api/achievements/`    | Retrieves achievement records.                            |
| `GET`  | `/api/testimonials/`    | Retrieves testimonials.                                   |

### Visitor Submission and Assistant Endpoints

| Method | Endpoint               | Purpose                                                     |
| ------ | ---------------------- | ----------------------------------------------------------- |
| `POST` | `/api/contact/`        | Validates and stores a contact form submission.             |
| `POST` | `/api/resume/request/` | Stores a visitor email for manual resume-request follow-up. |
| `POST` | `/api/assistant/`      | Processes optional AI assistant questions.                  |

### Health Endpoint

| Method | Endpoint       | Purpose                              |
| ------ | -------------- | ------------------------------------ |
| `GET`  | `/api/health/` | Returns the service health response. |

Expected response:

```json
{
  "status": "ok"
}
```

There is no public resume-download route. Contact and resume requests are stored for review, and assistant answers do not expose visitor submission records.

---

## 🛡️ Request Validation and Rate Limits

The backend validates visitor submissions before processing or storing them.

### Contact Form

- Requires a visitor name.
- Requires a valid email address.
- Requires a subject.
- Requires a message between 10 and 2,000 characters.
- Limited to 5 requests per hour per IP.
- Includes a hidden honeypot field.

### Resume Requests

- Requires a valid visitor email address.
- Limited to 5 requests per hour per IP.
- Includes a hidden honeypot field.
- Stores requests for manual administrative follow-up.

### AI Assistant

- Questions must contain between 3 and 300 characters.
- Responses are instructed to remain under 120 words.
- Limited to 10 requests per hour per IP.
- An additional global daily generation limit is controlled by `ASSISTANT_DAILY_LIMIT`.
- The default daily limit is 100 successful generations.
- The daily generation cap is recorded atomically in the database and shared across backend workers.
- Cached answers do not consume the daily generation cap.
- Empty, blocked, or token-truncated Gemini responses are not cached or counted as successful generations.

---

## 📸 Admin Screenshots

Django Admin provides the interface for managing portfolio information and reviewing visitor submissions.

Add screenshots to the repository's root-level `screenshots/` directory.

| Screenshot                   | Description                                |
| ---------------------------- | ------------------------------------------ |
| `backend-content-admin.png`  | Django Admin portfolio content management. |
| `backend-requests-admin.png` | Contact and resume request management.     |

Example screenshot reference:

```html
<img
  src="../screenshots/backend-content-admin.png"
  alt="Django admin content editor"
  width="600"
/>
```

Replace the suggested filenames with the actual screenshots when they are added.

---

## 💻 Local Setup (Windows PowerShell)

### Prerequisites

| Tool   | Recommended Version      |
| ------ | ------------------------ |
| Python | 3.12 or newer            |
| pip    | Latest available version |
| Git    | Latest stable version    |

### 1. Create a Virtual Environment

Open PowerShell in the `backend/` directory:

```powershell
python -m venv venv
```

### 2. Activate the Virtual Environment

```powershell
.\venv\Scripts\Activate.ps1
```

### 3. Upgrade pip and Install Dependencies

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 4. Create the Environment File

If `.env` does not already exist:

```powershell
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
}
```

Open `.env` and configure a private Django `SECRET_KEY`.

For SQLite development, set:

```env
DB_ENGINE=sqlite
```

Make sure `DATABASE_URL` is unset when using SQLite.

**Database configuration priority:** When `DATABASE_URL` is set, it takes precedence over `DB_ENGINE` and the individual `DB_*` settings.

### 5. Apply Database Migrations

```powershell
python manage.py migrate
```

### 6. Create an Administrator Account

```powershell
python manage.py createsuperuser
```

Follow the prompts to create your Django Admin login.

### 7. Start the Development Server

```powershell
python manage.py runserver
```

The backend will be available at:

| Service      | Local URL                           |
| ------------ | ----------------------------------- |
| Django Admin | `http://127.0.0.1:8000/admin/`      |
| API Base     | `http://127.0.0.1:8000/api/`        |
| Health Check | `http://127.0.0.1:8000/api/health/` |

---

## 🔐 Environment Variables

The backend uses environment variables to configure Django, database connectivity, media storage, optional assistant integration, and email notifications.

The example configuration is available in [`.env.example`](./.env.example).

Replace example values with your own configuration. Production values should be configured through Render's environment settings rather than committed to GitHub.

| Variable                                                                                                    | Purpose                                                                   |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `SECRET_KEY`                                                                                                | Required Django secret. Generate a unique value for each environment.     |
| `DEBUG`                                                                                                     | Set to `True` for local development and `False` in production.            |
| `ALLOWED_HOSTS`                                                                                             | Comma-separated backend hostnames served by Django.                       |
| `CORS_ALLOWED_ORIGINS`                                                                                      | Comma-separated frontend origins allowed to access the API.               |
| `CSRF_TRUSTED_ORIGINS`                                                                                      | Comma-separated trusted browser origins.                                  |
| `DATABASE_URL`                                                                                              | Optional database URL. Takes precedence over `DB_ENGINE` and `DB_*`.      |
| `DB_ENGINE`                                                                                                 | Set to `sqlite` for SQLite or `postgres` for local PostgreSQL.            |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`                                                   | Individual PostgreSQL connection settings.                                |
| `CLOUDINARY_CLOUD_NAME`                                                                                     | Cloudinary account cloud name.                                            |
| `CLOUDINARY_API_KEY`                                                                                        | Cloudinary API key.                                                       |
| `CLOUDINARY_API_SECRET`                                                                                     | Private Cloudinary API secret.                                            |
| `NUM_PROXIES`                                                                                               | Optional trusted-proxy count for client IP detection.                     |
| `GEMINI_API_KEY`                                                                                            | Optional backend-only credential for assistant responses.                 |
| `GEMINI_MODEL`                                                                                              | Assistant model; defaults to `gemini-3.5-flash-lite`.                     |
| `ASSISTANT_DAILY_LIMIT`                                                                                     | Optional daily successful assistant-generation cap; defaults to `100`.    |
| `NOTIFY_EMAIL_TO`                                                                                           | Optional recipient for owner notifications. Blank disables notifications. |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `EMAIL_USE_TLS`, `DEFAULT_FROM_EMAIL` | Optional SMTP configuration for owner notifications.                      |

### SQLite and PostgreSQL Configuration

**SQLite — Local Development**

```env
DB_ENGINE=sqlite
```

Leave `DATABASE_URL` unset. Django uses the local `backend/db.sqlite3` database.

**Local PostgreSQL**

Configure the individual database variables:

```env
DB_ENGINE=postgres
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=5432
```

**Neon PostgreSQL — Production**

Set `DATABASE_URL` in Render using the connection string supplied by Neon.

The Django settings parse the connection URL using `dj-database-url`.

### Cloudinary Configuration

Configure all three Cloudinary variables:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

The configured Django storage uses Cloudinary for uploaded media. Keep the API secret private and never expose it through frontend environment variables.

### Optional AI Assistant Configuration

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
ASSISTANT_DAILY_LIMIT=100
```

The Gemini API key must remain exclusively on the backend.

### Optional Email Notifications

Owner notification emails can be enabled through SMTP configuration.

Set `NOTIFY_EMAIL_TO` to the intended recipient address. Leave it blank to disable notifications.

---

## 🧪 Tests and Checks

Automated tests help verify the backend's API behaviour, application functionality, and configuration.

Run these commands from the `backend/` directory.

### Run Tests

```powershell
python manage.py test portfolio
```

### Check Django Configuration

```powershell
python manage.py check
```

### Check for Uncreated Migrations

```powershell
python manage.py makemigrations --check --dry-run
```

The tests use a temporary test database and in-memory file storage, so test runs do not upload media to Cloudinary.

---

## 🐳 Docker Setup

Docker Compose provides a local multi-container environment for running Django with PostgreSQL.

### 1. Configure Environment Variables

Create `.env` from `.env.example` and configure the required values.

### 2. Build and Start Containers

Run from the `backend/` directory:

```powershell
docker compose up --build
```

The Compose configuration starts the Django application and its PostgreSQL service.

The backend Docker startup process applies database migrations before starting Gunicorn.

### 3. Create an Administrator Account

Open another PowerShell terminal in the `backend/` directory:

```powershell
docker compose exec web python manage.py createsuperuser
```

### 4. Access the Application

Open:

```text
http://localhost:8000/
```

The Docker Compose configuration maps the backend application to port `8000`.

**Note:** The container uses one Gunicorn worker. The configured Django cache and DRF per-IP throttling behaviour should be considered when changing the worker or replica configuration.

---

## 🚀 Render Deployment

The backend is deployed as a Docker-based web service on Render.

Neon PostgreSQL provides the production database, while Cloudinary handles persistent uploaded media storage.

### Production Architecture

```text
              GitHub Repository
                     |
                     ▼
               Render Service
                Docker Image
                     |
             ┌───────┴────────┐
             ▼                ▼
       Django Backend    Gunicorn Server
             |
             ▼
       Neon PostgreSQL
             |
             ▼
       Cloudinary Media
```

### Render Configuration

1. Connect the GitHub repository to Render.
2. Create a web service using the existing Dockerfile.
3. Set the backend directory as the service root directory:

   ```text
   backend/
   ```

4. Configure the service to use Docker deployment.
5. Configure the production environment variables.

### Production Environment Variables

| Variable                | Configuration                                |
| ----------------------- | -------------------------------------------- |
| `SECRET_KEY`            | Unique production Django secret.             |
| `DEBUG`                 | `False`.                                     |
| `ALLOWED_HOSTS`         | Render backend service hostname.             |
| `DATABASE_URL`          | Neon PostgreSQL connection string.           |
| `CORS_ALLOWED_ORIGINS`  | Deployed Vercel frontend origin.             |
| `CSRF_TRUSTED_ORIGINS`  | Trusted Vercel frontend and backend origins. |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name.                       |
| `CLOUDINARY_API_KEY`    | Cloudinary API key.                          |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret.                       |

Configure the optional Gemini and SMTP variables only when enabling those features.

### Docker Deployment Process

The backend Dockerfile handles the production application setup:

1. Installs the Python dependencies from `requirements.txt`.
2. Collects Django static files.
3. Switches to a non-root application user.
4. Applies database migrations at startup.
5. Starts the application using Gunicorn.
6. Uses Render's `PORT` environment variable, with `8000` as the local default.

Because migrations run during Docker startup, a separate manual migration step is not normally required for the deployed service.

### Create the Production Administrator

After the service has deployed, open the Render service shell and run:

```powershell
python manage.py createsuperuser
```

Use the resulting administrator account to access the production Django Admin.

### Verify the Deployment

Check the health endpoint:

[https://mohamed-asif-portfolio.onrender.com/api/health/](https://mohamed-asif-portfolio.onrender.com/api/health/)

Expected response:

```json
{
  "status": "ok"
}
```

### Important Production Notes

- Render hosts the Django application; Neon hosts the production PostgreSQL database.
- Cloudinary stores uploaded media independently of the Render container filesystem.
- Local SQLite records are not automatically copied to the production Neon database.
- Add or update production portfolio content through the deployed Django Admin.
- Ensure the deployed frontend origin is included in the backend CORS and CSRF configuration.

For the complete deployment architecture, see the [Root README — Production Deployment](../README.md#-production-deployment).

For frontend hosting and environment configuration, see the [Frontend README — Deployment on Vercel](../frontend/README.md#-deployment-on-vercel).

---

## 🔒 Security and Behaviour Notes

- Never commit `.env` files or expose backend credentials in frontend environment variables.
- Keep Django `SECRET_KEY`, database credentials, Cloudinary API secret, SMTP password, and Gemini API key private.
- The resume request workflow stores visitor email addresses for manual review. It does not automatically send a resume or expose a public resume file.
- Owner notification emails are optional. A blank `NOTIFY_EMAIL_TO` disables notifications.
- Contact and resume requests use server-side validation, a honeypot field, and per-IP throttling.
- DRF per-IP throttles use the configured Django cache. A shared cache backend is needed if throttling must remain consistent across multiple workers or replicas.
- The assistant uses public portfolio information and excludes private phone numbers and visitor submissions.
- The assistant explains that resume requests are reviewed manually and does not provide a public resume download URL.
- Successful assistant answers are cached for one hour using both the question and current portfolio content. Changes to portfolio content change the cache key.
- The assistant returns concise plain-text responses. The frontend preserves paragraph and line breaks without rendering HTML.
- Local SQLite and production Neon PostgreSQL are separate databases. Local admin content does not automatically deploy to production.

---

## 👨‍💻 Project Owner

Maintained as the Django backend for the **Mohamed Asif.A Portfolio** project.

- 🌐 Portfolio: [View Live Website](https://mohamed-asif-portfolio-eta.vercel.app/)
- 💻 GitHub: [Mohamed-Asif-1000](https://github.com/Mohamed-Asif-1000)
- 📖 Main Project Documentation: [Root README](../README.md)
- ⚛️ Frontend Documentation: [Frontend README](../frontend/README.md)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback.
