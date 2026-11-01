<div align="center">

# ⚛️ Asif Portfolio — Frontend

### Responsive Next.js portfolio experience

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Vercel](https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel)

**A polished portfolio UI that loads editable content from the Django REST API.**

</div>

---

## 📑 Table of Contents

- [📖 About the Frontend](#about-the-frontend)
- [🏗️ Frontend Architecture](#frontend-architecture)
- [🚀 Features](#features)
- [⚙️ Tech Stack](#tech-stack)
- [📂 Project Structure](#project-structure)
- [🔄 Content and Visitor Workflows](#content-and-visitor-workflows)
- [📸 Frontend Screenshots](#frontend-screenshots)
- [💻 Local Setup](#local-setup)
- [🧰 Commands](#commands)
- [▲ Deployment (Vercel)](#deployment-vercel)
- [♿ Accessibility and Motion](#accessibility-and-motion)
- [👨‍💻 Project Owner](#project-owner)

---

<a id="about-the-frontend"></a>
## 📖 About the Frontend

The frontend is a Next.js App Router application for the Asif Portfolio website. It fetches portfolio data from Django, renders the main page on the server, and uses client-side React components for interactive sections, animations, forms, navigation, and the assistant widget.

The site is designed to use the Django API locally or a Railway deployment. Vercel serves the production frontend.

---

<a id="frontend-architecture"></a>
## 🏗️ Frontend Architecture

```mermaid
flowchart LR
    Visitor[Visitor browser] --> Next[Next.js App Router]
    Next -->|Server-side fetch| Django[Django REST API]
    Django -->|Portfolio JSON| Next
    Next -->|Rendered page and interactions| Visitor
    Visitor -->|Contact and resume forms| Django
    Next -. optional .-> Assistant[Assistant widget]
```

```text
Django API response
        │
        ▼
Typed API client ──► Server-rendered page
                           │
                           ├── Hero and portfolio sections
                           ├── Contact form
                           ├── Resume request dialog
                           └── Optional assistant widget
```

---

<a id="features"></a>
## 🚀 Features

- Server-rendered portfolio page with API-backed content.
- Responsive layout and animated section entrances.
- Section animations replay when visitors return to the section.
- Skills categories use a six-color theme cycle: Violet, Emerald, Sky Blue, Amber, Rose, and Cyan. Categories after the sixth repeat the cycle.
- Skills in each breakdown card receive their own highlight colors and cycle one at a time every 900 ms while the section is visible.
- Hero typewriter roles are read in order from the Hero Profile in Django admin.
- Project cards with case study details, technology filters, and animated stack labels capped at four rows without a “more” badge.
- Contact form connected to Django.
- Resume request dialog that stores visitor email for manual follow-up.
- Optional AI assistant widget.
- Accessible dialog and navigation patterns, visible focus, and reduced-motion support.
- Cloudinary image delivery and metadata helpers.

---

<a id="tech-stack"></a>
## ⚙️ Tech Stack

| Technology | Responsibility |
| --- | --- |
| Next.js 16 | App Router, server components, rendering, and routing. |
| React 19 | Interactive page components. |
| TypeScript | Typed API responses and frontend code. |
| Tailwind CSS 4 | Responsive styling. |
| Framer Motion | Interface and section animations. |
| React Intersection Observer | Viewport-based animation triggers. |
| Lucide React and React Icons | Interface and social icons. |
| Vercel Analytics | Optional site analytics integration. |

---

<a id="project-structure"></a>
## 📂 Project Structure

```text
frontend/
├── public/                    # Static public assets
├── src/
│   ├── app/                   # App Router, root page, layout, and metadata
│   ├── components/
│   │   ├── layout/            # Navbar and footer
│   │   ├── sections/          # Hero, projects, contact, and other sections
│   │   └── ui/                # Assistant and shared interface components
│   ├── lib/                   # Django API client and helpers
│   └── types/                 # API response types
├── .env.example
├── next.config.ts
├── package.json
└── README.md
```

---

<a id="content-and-visitor-workflows"></a>
## 🔄 Content and Visitor Workflows

### Portfolio content

1. Add public content in Django admin.
2. Next.js fetches data from the configured Django API.
3. Portfolio sections render the API data, with fallbacks for optional records.
4. Updates are picked up immediately in development and within the configured cache window in production.

### Contact form

The visitor submits a message to Django. Django validates and stores it for review in admin.

### Resume request

The visitor provides an email address. Django stores the request for manual follow-up. The site does not send a resume automatically.

### AI assistant

The widget can be hidden with `NEXT_PUBLIC_ENABLE_ASSISTANT=false`. For answers to be generated, the backend must have `GEMINI_API_KEY`; do not place that key in Vercel's frontend variables.

The assistant provides suggested questions, loading and error feedback, and sends requests to Django. Responses are rendered as safe plain text with paragraph breaks preserved. Backend question length, rate limits, daily limits, and answer grounding are described in the [backend guide](../backend/README.md#api-endpoints).

---

<a id="frontend-screenshots"></a>
## 📸 Frontend Screenshots

Add screenshots to the root-level `screenshots/` directory. Suggested filenames:

| Homepage | Projects |
| --- | --- |
| **Homepage** — `screenshots/homepage.png`<br><br>*Screenshot will be added here.* | **Projects** — `screenshots/projects.png`<br><br>*Screenshot will be added here.* |

| Contact section | Mobile layout |
| --- | --- |
| **Contact** — `screenshots/contact.png`<br><br>*Screenshot will be added here.* | **Mobile** — `screenshots/mobile.png`<br><br>*Screenshot will be added here.* |

When you add an image, replace the placeholder with a link, for example:

```html
<img src="../screenshots/homepage.png" alt="Portfolio homepage" width="600">
```

---

<a id="local-setup"></a>
## 💻 Local Setup

Use Node.js 20.19 or newer. Start the Django API first; follow the [backend local setup guide](../backend/README.md#local-setup).

From this directory:

```powershell
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm ci
npm run dev
```

Open http://localhost:3000. Confirm `NEXT_PUBLIC_API_URL` in `.env.local` includes `/api` and points to the running Django server.

### Environment Variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Django API base URL, including `/api`. Local default: `http://127.0.0.1:8000/api`. |
| `NEXT_PUBLIC_SITE_URL` | Public site URL used for metadata and absolute links. |
| `NEXT_PUBLIC_ENABLE_ASSISTANT` | Set to `false` to hide the assistant widget. |

Only public configuration belongs in `NEXT_PUBLIC_` variables. Keep Django secrets, SMTP passwords, Cloudinary secrets, and `GEMINI_API_KEY` on the backend.

---

<a id="commands"></a>
## 🧰 Commands

Run these commands from `frontend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create the production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Run TypeScript checks without emitting files. |

The production build loads portfolio content from Django. Make sure the API is reachable during the build.

---

<a id="deployment-vercel"></a>
## ▲ Deployment (Vercel)

1. Import this repository into Vercel and set the project root directory to `frontend`.
2. Configure the frontend environment variables:
   - `NEXT_PUBLIC_API_URL`: Railway backend URL ending in `/api`.
   - `NEXT_PUBLIC_SITE_URL`: deployed Vercel site URL.
   - `NEXT_PUBLIC_ENABLE_ASSISTANT`: `true` to show the widget or `false` to hide it.
3. Make the Railway API reachable during the Vercel build.
4. If the frontend domain changes, update `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` in the backend service.

See the [Railway backend guide](../backend/README.md#deployment-railway) for API, database, and backend environment configuration.

---

<a id="accessibility-and-motion"></a>
## ♿ Accessibility and Motion

- Navigation and dialogs support keyboard interaction and visible focus.
- Motion is tied to section visibility and respects the site's reduced-motion styling.
- Skill highlights stop cycling when the section is offscreen. With reduced motion enabled, each card shows one static highlighted skill.
- Forms use labels and clear feedback states.
- Responsive layouts support narrow and wide screens.

---

<a id="project-owner"></a>
## 👨‍💻 Project Owner

Maintained as the frontend for [Asif Portfolio](../README.md). See the [root README](../README.md) for the whole-project overview, architecture, and local workflow.
