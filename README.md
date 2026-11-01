<div align="center">

# ✨ Asif Portfolio

### A full-stack developer portfolio powered by Next.js and Django REST Framework

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Django](https://img.shields.io/badge/Django-6-092e20?logo=django)
![Django REST Framework](https://img.shields.io/badge/Django_REST_Framework-API-a30000?logo=django)
![Railway](https://img.shields.io/badge/Backend-Railway-8b5cf6?logo=railway)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)
![Cloudinary](https://img.shields.io/badge/Media-Cloudinary-3448c5?logo=cloudinary)

**A responsive portfolio website with a Django-powered content management system, contact form, resume requests, and an optional AI assistant.**

</div>

---

## 📑 Table of Contents

- [📖 About This Project](#about-this-project)
- [🏗️ System Architecture](#system-architecture)
- [💡 Why I Built This Project](#why-i-built-this-project)
- [🚀 Features](#features)
- [⚙️ Tech Stack](#tech-stack)
- [🎯 Project Highlights](#project-highlights)
- [📂 Project Structure](#project-structure)
- [🔄 How the Website Works](#how-the-website-works)
- [📸 Screenshots](#screenshots)
- [💻 Local Installation](#local-installation)
- [🌍 Deployment](#deployment)
- [🌟 Learning Outcomes](#learning-outcomes)
- [📈 Possible Future Improvements](#possible-future-improvements)
- [🙏 Credits](#credits)
- [👨‍💻 Author](#author)

---

<a id="about-this-project"></a>
## 📖 About This Project

This repository contains my personal portfolio website and the CMS that powers it. The frontend is built with Next.js and React. A Django REST API provides the portfolio content, accepts contact and resume requests, and optionally connects to Google Gemini for portfolio questions.

Rather than editing page copy directly in the frontend, I can manage portfolio content through Django admin. Hero profile links and Contact section details are configured separately, and uploaded images are delivered through Cloudinary when configured.

The project is designed to run locally with SQLite and deploy as a Next.js frontend on Vercel with the Django backend and PostgreSQL on Railway.

---

<a id="system-architecture"></a>
## 🏗️ System Architecture

```mermaid
flowchart LR
    Visitor[Visitor browser] --> Frontend[Next.js on Vercel]
    Frontend -->|Server-side REST requests| API[Django REST API on Railway]
    API --> Database[(SQLite locally / PostgreSQL on Railway)]
    API --> Admin[Django admin CMS]
    API --> Media[Cloudinary media storage]
    API -. optional .-> Gemini[Google Gemini API]
    API -. optional owner alerts .-> SMTP[SMTP provider]
```

```text
Portfolio content workflow
        │
        ▼
Django admin ── saves content ──► Database
        │                            │
        │ uploaded media             │ JSON API responses
        ▼                            ▼
   Cloudinary ◄────────────── Next.js server rendering
                                      │
                                      ▼
                               Visitor's browser
```

---

<a id="why-i-built-this-project"></a>
## 💡 Why I Built This Project

I wanted a portfolio that is more than a static collection of pages. This project gives me a place to present my work while practicing how a frontend and backend fit together in a deployable application.

It brings together a content-managed Django API, a typed Next.js frontend, uploaded media, visitor forms, and an optional AI feature. It also gives me a practical environment to test the complete workflow locally before deploying.

---

<a id="features"></a>
## 🚀 Features

### 🖥️ Portfolio experience

- Responsive sections for the hero, about, skills, experience, projects, education, certificates, achievements, testimonials, and contact.
- Animated section entrances that replay when visitors return to a section.
- Skills section uses six rotating category colors (Violet, Emerald, Sky Blue, Amber, Rose, and Cyan) and individually colored skill highlights that cycle every 900 ms while visible.
- Hero typewriter roles managed in order through the Django admin.
- Project case studies, technology filters, and animated stack labels capped at four rows without a “more” badge.
- Accessible navigation, forms, dialogs, keyboard focus, and reduced-motion support.

### 🛠️ Django admin CMS

- Manage public portfolio content without editing frontend code.
- Enter typewriter roles one per line in Hero Profile; keep its links separate from Contact Section links.
- Upload and serve portfolio images through Cloudinary when configured.
- Review contact messages and resume requests from the admin panel.

### ✉️ Contact and resume requests

- Validated contact form submissions are stored in Django.
- Resume requests store the visitor's email for manual follow-up.
- Resume files are not sent automatically and do not have a public download endpoint.
- Optional owner email notifications can be configured later.

### 🤖 Optional AI assistant

- Answers questions using the portfolio data stored in Django.
- Uses Google Gemini when a backend-only API key is configured.
- Uses the public Contact Section for contact details and explains the manual resume-request process without exposing private submissions or public resume downloads.
- Can be hidden from the frontend with an environment setting.

---

<a id="tech-stack"></a>
## ⚙️ Tech Stack

### Frontend

| Technology | Use |
| --- | --- |
| Next.js 16 and React 19 | App Router, server rendering, and interactive sections |
| TypeScript | Typed components and API responses |
| Tailwind CSS 4 | Responsive styling |
| Framer Motion | Section and interface animation |
| React Icons and Lucide | Interface and social icons |

### Backend

| Technology | Use |
| --- | --- |
| Django 6 | Backend application and admin CMS |
| Django REST Framework | JSON API and request validation |
| SQLite / PostgreSQL | Local and deployed data storage |
| Cloudinary | Uploaded portfolio media |
| WhiteNoise and Gunicorn | Static files and production serving |
| Google Gemini | Optional portfolio assistant |

### Deployment and tooling

- **Railway** — Django backend and PostgreSQL.
- **Vercel** — Next.js frontend.
- **Cloudinary** — image storage and delivery.
- **Docker Compose** — optional local PostgreSQL and backend setup.

---

<a id="project-highlights"></a>
## 🎯 Project Highlights

- Separate frontend and backend responsibilities with a REST API between them.
- Content is updated through Django admin, not hardcoded into every page section.
- Public content endpoints support server-side rendering, cache revalidation, and optional-data fallbacks.
- Contact and resume forms validate and rate-limit incoming requests.
- Local development uses SQLite by default, while the production setup supports PostgreSQL.
- Private assistant credentials stay in the backend environment.

---

<a id="project-structure"></a>
## 📂 Project Structure

```text
Asif-Portfolio/
├── README.md
├── screenshots/                 # Add portfolio screenshots here
├── backend/
│   ├── config/                  # Django settings and URL configuration
│   ├── portfolio/               # Models, API, admin, migrations, and tests
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── manage.py
│   └── README.md                # Backend setup and deployment guide
└── frontend/
    ├── src/
    │   ├── app/                 # App Router pages, layout, and metadata
    │   ├── components/
    │   │   ├── layout/          # Navigation and footer
    │   │   ├── sections/        # Portfolio sections
    │   │   └── ui/              # Shared UI and assistant
    │   ├── lib/                 # API client and utilities
    │   └── types/               # API response types
    ├── package.json
    └── README.md                # Frontend setup and deployment guide
```

---

<a id="how-the-website-works"></a>
## 🔄 How the Website Works

1. **Manage content:** sign in to Django admin and add or update portfolio records.
2. **Store content:** Django saves the records to the local database or Railway PostgreSQL.
3. **Serve media:** backend-managed uploads use Cloudinary when its credentials are configured.
4. **Render the site:** Next.js requests portfolio data from the Django API and renders the page.
5. **Handle visitor forms:** contact and resume request submissions are stored in Django admin.
6. **Answer questions (optional):** when enabled and configured, the assistant uses portfolio records as context for Gemini.

> **Local and deployed content are separate.** Records entered in your local Django admin do not automatically appear in the Railway database.

---

<a id="screenshots"></a>
## 📸 Screenshots

Add your screenshots to the root-level `screenshots/` folder. Suggested filenames:

| Portfolio Homepage | Projects |
| --- | --- |
| **Homepage** — `screenshots/homepage.png`<br><br>*Screenshot will be added here.* | **Projects** — `screenshots/projects.png`<br><br>*Screenshot will be added here.* |

| About and Skills | Contact |
| --- | --- |
| **About / Skills** — `screenshots/about-skills.png`<br><br>*Screenshot will be added here.* | **Contact** — `screenshots/contact.png`<br><br>*Screenshot will be added here.* |

| Django Admin | Mobile Layout |
| --- | --- |
| **Admin CMS** — `screenshots/admin.png`<br><br>*Screenshot will be added here.* | **Mobile** — `screenshots/mobile.png`<br><br>*Screenshot will be added here.* |

When you add an image, replace the placeholder text in that cell with an image, for example:

```html
<img src="./screenshots/homepage.png" alt="Portfolio homepage" width="600">
```

---

<a id="local-installation"></a>
## 💻 Local Installation

### Requirements

- Python 3.12 or newer.
- Node.js 20.19 or newer.
- PowerShell on Windows (commands below use PowerShell syntax).

### 1. Set up the backend

From the repository root:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Set a private `SECRET_KEY` in `backend/.env`. SQLite is the local default, so PostgreSQL is optional. Configure Cloudinary if you want admin uploads to be stored and delivered; configure `GEMINI_API_KEY` only if you want assistant answers.

```powershell
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

The backend is available at:

- **API:** http://127.0.0.1:8000/api/
- **Django admin:** http://127.0.0.1:8000/admin/
- **Health check:** http://127.0.0.1:8000/api/health/

### 2. Set up the frontend

Open a second PowerShell window at the repository root:

```powershell
cd frontend
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm ci
npm run dev
```

Visit http://localhost:3000. The frontend's local API URL should be `http://127.0.0.1:8000/api`.

> For the full environment-variable reference and individual workflows, see the [backend guide](./backend/README.md) and [frontend guide](./frontend/README.md).

---

<a id="deployment"></a>
## 🌍 Deployment

### 🚂 Railway — backend

1. Create a Railway project and set the backend service root to `backend`.
2. Add a Railway PostgreSQL database.
3. Configure the Django secret, production hosts, frontend CORS/CSRF origins, and Cloudinary credentials.
4. Deploy the backend, run migrations, and create a Django superuser from the service shell.
5. Enter the deployment's public portfolio content through the Railway admin.

### ▲ Vercel — frontend

1. Import the repository into Vercel and set the project root to `frontend`.
2. Set `NEXT_PUBLIC_API_URL` to the Railway API URL ending with `/api`.
3. Set `NEXT_PUBLIC_SITE_URL` to the public frontend URL.
4. Keep the Railway API reachable during the Vercel build because the page loads portfolio data from Django.
5. If the Vercel domain changes, update the backend CORS and CSRF trusted origins.

See the detailed [Railway deployment guide](./backend/README.md#deployment-railway) and [Vercel deployment guide](./frontend/README.md#deployment-vercel) before deploying.

---

<a id="learning-outcomes"></a>
## 🌟 Learning Outcomes

This project demonstrates practical experience with:

- Full-stack application structure and REST API integration.
- Django models, admin workflows, serializers, and API views.
- Next.js server rendering and typed data fetching.
- Environment-based configuration for local and hosted environments.
- Media storage, form validation, and request throttling.
- Deploying a split frontend/backend application.

---

<a id="possible-future-improvements"></a>
## 📈 Possible Future Improvements

- Add owner email notifications when a transactional email provider is selected.
- Add automated browser-level checks for the most important visitor workflows.
- Expand the portfolio with new projects, case studies, and screenshots.
- Review caching and shared throttling if the backend grows beyond a single process.

---

<a id="credits"></a>
## 🙏 Credits

- **Next.js**, **React**, and **TypeScript** — frontend framework and language.
- **Django** and **Django REST Framework** — backend and API.
- **Tailwind CSS** — styling utilities.
- **Framer Motion** — animation library.
- **Lucide React** and **React Icons** — interface icons.
- **Cloudinary** — media storage and delivery.
- **Railway** and **Vercel** — deployment platforms.
- **Google Gemini** — optional assistant model provider.

---

<a id="author"></a>
## 👨‍💻 Author

### Mohamed Asif A

Python and Django full-stack developer.

Portfolio identity and links are maintained through Django admin.

---

<div align="center">

### ⭐ Thanks for visiting

If you find this project interesting, consider giving the repository a star.

</div>
