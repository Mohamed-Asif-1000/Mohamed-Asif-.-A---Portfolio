 <div align="center">

# ⚛️ Mohamed Asif.A Portfolio — Frontend

### Responsive Next.js Portfolio Experience

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-black?logo=framer)
![Vercel](https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel)

**A polished, responsive portfolio interface that retrieves and displays dynamically managed content from the Django REST API.**

Built with Next.js App Router, React, TypeScript, and Tailwind CSS, the frontend combines server-rendered portfolio content with interactive sections, animations, forms, and an optional AI assistant.

<br/>

<a href="https://mohamed-asif-portfolio-eta.vercel.app/">
  <strong>🌐 Live Portfolio</strong>
</a>
&nbsp; • &nbsp;
<a href="https://github.com/Mohamed-Asif-1000/Mohamed-Asif-.-A---Portfolio">
  <strong>📂 GitHub Repository</strong>
</a>
&nbsp; • &nbsp;
<a href="https://mohamed-asif-portfolio.onrender.com/api/health/">
  <strong>⚡ Backend API Health</strong>
</a>

</div>

---

## 📑 Table of Contents

- [📖 About the Frontend](#-about-the-frontend)
- [🏗️ Frontend Architecture](#️-frontend-architecture)
- [🚀 Features](#-features)
- [⚙️ Technology Stack](#️-technology-stack)
- [📂 Project Structure](#-project-structure)
- [🔄 Content and Visitor Workflows](#-content-and-visitor-workflows)
- [📸 Frontend Screenshots](#-frontend-screenshots)
- [💻 Local Setup](#-local-setup)
- [🔐 Environment Variables](#-environment-variables)
- [🧰 Available Commands](#-available-commands)
- [▲ Deployment on Vercel](#-deployment-on-vercel)
- [♿ Accessibility and Motion](#-accessibility-and-motion)
- [👨‍💻 Project Owner](#-project-owner)

---

## 📖 About the Frontend

The frontend is a **Next.js App Router application** developed for the Asif Portfolio website.

It retrieves portfolio information from the Django REST API, renders the main portfolio page, and uses client-side React components to provide interactive sections, animations, forms, navigation, and the optional AI assistant widget.

The frontend and backend are maintained as separate applications:

- **Frontend:** Next.js, React, TypeScript, and Tailwind CSS.
- **Backend:** Django and Django REST Framework.
- **Production frontend hosting:** Vercel.
- **Production backend hosting:** Render.

The frontend can communicate with either the local Django development server or the deployed production API through environment-based configuration.

---

## 🏗️ Frontend Architecture

The frontend follows a component-based architecture using Next.js App Router.

Portfolio content is retrieved from the Django backend through a typed API client. Server components handle data fetching where appropriate, while client components provide interactive functionality.

### Application Architecture

```mermaid
flowchart LR
    Visitor["🌐 Visitor Browser"]
    Next["Next.js App Router"]
    Django["Django REST API"]
    Database[("Neon PostgreSQL")]
    Forms["Contact and Resume Forms"]
    Assistant["Optional AI Assistant"]

    Visitor --> Next
    Next -->|"Server-side API Fetch"| Django
    Django -->|"Portfolio JSON"| Next
    Django --> Database

    Visitor -->|"Form Submission"| Forms
    Forms --> Django

    Next -.-> Assistant
    Assistant -->|"Assistant Request"| Django
```

### Frontend Data Flow

```text
              Django REST API
                     |
                     ▼
              Typed API Client
                     |
                     ▼
             Next.js App Router
                     |
          ┌──────────┼──────────┐
          ▼          ▼          ▼
        Hero     Portfolio    Other
                  Sections   Components
          |          |          |
          └──────────┼──────────┘
                     |
                     ▼
              Rendered Website
                     |
                     ▼
               Visitor Browser
```

### Rendering and Data Fetching

- Portfolio data is retrieved from the configured Django API.
- Server-side fetching provides the data required to render the portfolio page.
- Development requests use no cache.
- Production CMS requests use a 60-second revalidation interval.
- Optional portfolio records are handled with appropriate fallbacks.
- The production API must be reachable when the frontend performs server-side data fetching during the build or runtime.

---

## 🚀 Features

### 🌐 Portfolio Interface

- Responsive portfolio layout for desktop, tablet, and mobile devices.
- Dynamic hero section with profile information and animated role text.
- About section with personal introduction.
- Skills section organized by technology categories.
- Experience and education sections.
- Project showcase with individual case study details.
- Technology-based project filtering.
- Certificates, achievements, and testimonials.
- Contact section with Django API integration.

### 🎨 Animations and Interactions

- Smooth section and interface animations using Framer Motion.
- Section entrance animations that replay when visitors return to a section.
- Viewport-based animation triggers using React Intersection Observer.
- Animated hero typewriter roles loaded from the Django Hero Profile.
- Interactive project cards and animated technology labels.
- Responsive navigation and interface interactions.

### 🎯 Dynamic Skills Section

The skills section includes a category-based colour system and individual skill highlighting.

- Skills categories follow a six-colour theme cycle:
  - Violet
  - Emerald
  - Sky Blue
  - Amber
  - Rose
  - Cyan
- Categories after the sixth repeat the same colour cycle.
- Skills within each breakdown card receive individual highlight colours.
- Skill highlights cycle one at a time every 900 milliseconds while the section is visible.
- Highlight cycling stops when the section is outside the viewport.
- With reduced motion enabled, each card displays a static highlighted skill.

### 📁 Project Showcase

- Displays project information retrieved from Django.
- Provides individual project case study details.
- Supports technology-based filtering.
- Includes animated technology stack labels.
- Limits technology stack labels to four rows without displaying a separate "more" badge.

### 📩 Contact and Resume Requests

- Contact form connected to the Django REST API.
- Resume request dialog for collecting visitor email addresses.
- Form submissions are handled by the backend.
- Resume requests are stored for manual follow-up.
- Clear feedback states for user interactions.

### 🤖 Optional AI Assistant

- Optional portfolio assistant widget.
- Sends visitor questions to the Django backend.
- Uses the Google Gemini API through the backend.
- Provides suggested questions and loading and error feedback.
- Renders responses as safe plain text while preserving paragraph breaks.
- Can be hidden using the frontend environment variable.

The Gemini API key must remain on the backend and must never be exposed through frontend environment variables.

### 🖼️ Image and Media Handling

- Cloudinary image delivery through backend-provided media URLs.
- Next.js Image optimization.
- Image and metadata helper utilities.

---

## ⚙️ Technology Stack

| Technology                  | Responsibility                                                            |
| --------------------------- | ------------------------------------------------------------------------- |
| Next.js 16                  | App Router, server components, rendering, routing, and image optimization |
| React 19                    | Interactive page components and reusable UI                               |
| TypeScript                  | Typed API responses and frontend code                                     |
| Tailwind CSS 4              | Responsive styling and layouts                                            |
| Framer Motion               | Interface and section animations                                          |
| React Intersection Observer | Viewport-based animation triggers                                         |
| Lucide React                | Interface icons                                                           |
| React Icons                 | Interface and social icons                                                |
| Devicon                     | Technology icons                                                          |
| Vercel Analytics            | Website analytics integration                                             |

---

## 📂 Project Structure

The frontend application follows a modular structure to separate routing, reusable components, API logic, and TypeScript definitions.

```text
frontend/
│
├── public/                         # Static public assets
│
├── src/
│   │
│   ├── app/                        # Next.js App Router
│   │   ├── layout.tsx              # Root layout and metadata
│   │   └── page.tsx                # Main portfolio page
│   │
│   ├── components/
│   │   ├── layout/                 # Navigation and footer
│   │   ├── sections/               # Portfolio sections
│   │   └── ui/                     # Shared interface components
│   │
│   ├── lib/                        # API client and helper utilities
│   │
│   └── types/                      # TypeScript types and interfaces
│
├── .env.example                    # Example environment configuration
├── next.config.ts                  # Next.js configuration
├── package.json                    # Dependencies and scripts
├── package-lock.json               # Dependency lock file
└── README.md
```

### Directory Responsibilities

| Directory                  | Description                                                |
| -------------------------- | ---------------------------------------------------------- |
| `src/app/`                 | App Router pages, layouts, and metadata                    |
| `src/components/layout/`   | Navigation and footer components                           |
| `src/components/sections/` | Hero, About, Skills, Projects, Contact, and other sections |
| `src/components/ui/`       | Reusable interface components and assistant widget         |
| `src/lib/`                 | Django API client and shared utilities                     |
| `src/types/`               | API response types and TypeScript definitions              |
| `public/`                  | Static frontend assets                                     |

---

## 🔄 Content and Visitor Workflows

### 1. Portfolio Content Workflow

Portfolio content is managed through Django Admin.

1. The administrator creates or updates public portfolio content in Django Admin.
2. Django stores the information in the configured database.
3. Next.js fetches the information from the configured Django REST API.
4. The frontend passes the retrieved data to the relevant portfolio sections.
5. Updated content is reflected immediately during development and within the configured revalidation interval in production.

### 2. Contact Form Workflow

1. A visitor fills out the contact form.
2. The frontend sends the form data to the Django REST API.
3. Django validates the submitted information.
4. The backend stores the valid submission for administrator review.

### 3. Resume Request Workflow

1. A visitor opens the resume request dialog.
2. The visitor submits an email address.
3. The frontend sends the request to Django.
4. The backend validates and stores the request.
5. The request is available for manual follow-up.

The site does not automatically send a resume in response to this request.

### 4. AI Assistant Workflow

1. A visitor opens the assistant widget.
2. The visitor submits a question.
3. The frontend sends the question to the Django backend.
4. Django communicates with the Gemini API when the assistant is configured.
5. The backend returns the response to the frontend.
6. The assistant displays the response with paragraph formatting preserved.

The assistant can be hidden by setting:

```env
NEXT_PUBLIC_ENABLE_ASSISTANT=false
```

For AI responses to work, the backend must have the `GEMINI_API_KEY` configured. Do not put this key in Vercel frontend environment variables.

Backend question validation, rate limits, daily limits, and response handling are documented in the [Backend API Guide](../backend/README.md#api-endpoints).

---

## 📸 Frontend Screenshots

Screenshots are maintained in the repository's root-level `screenshots/` directory.

Suggested screenshots:

| Screenshot     | Description                      |
| -------------- | -------------------------------- |
| `homepage.png` | Homepage and hero section        |
| `projects.png` | Project showcase and filtering   |
| `skills.png`   | Skills and technology categories |
| `contact.png`  | Contact section                  |
| `mobile.png`   | Mobile responsive layout         |

When screenshots are available, add them to the root `screenshots/` directory and reference them using relative paths.

Example:

```html
<img src="../screenshots/homepage.png" alt="Portfolio homepage" width="600" />
```

---

## 💻 Local Setup

### Prerequisites

| Tool    | Recommended Version   |
| ------- | --------------------- |
| Node.js | 20.19 or newer        |
| npm     | Included with Node.js |
| Git     | Latest stable version |

The Django backend must be running before testing API-dependent frontend functionality.

Follow the [Backend Local Setup Guide](../backend/README.md#local-setup-windows-powershell) to configure and start the Django development server.

### 1. Navigate to the Frontend Directory

Open PowerShell in the repository root:

```powershell
cd frontend
```

### 2. Create the Environment File

If `.env.local` does not already exist, create it from the example file:

```powershell
if (-not (Test-Path .env.local)) {
    Copy-Item .env.example .env.local
}
```

### 3. Configure the API URL

Open `.env.local` and configure the Django API URL:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Make sure the URL includes `/api`.

### 4. Install Dependencies

```powershell
npm ci
```

### 5. Start the Development Server

```powershell
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:3000
```

Make sure the Django backend is running separately:

```text
http://127.0.0.1:8000
```

---

## 🔐 Environment Variables

The frontend uses environment variables to configure the backend API connection, public site URL, and optional assistant widget.

| Variable                       | Required    | Purpose                                                |
| ------------------------------ | ----------- | ------------------------------------------------------ |
| `NEXT_PUBLIC_API_URL`          | Yes         | Django API base URL, including `/api`                  |
| `NEXT_PUBLIC_SITE_URL`         | Recommended | Public website URL used for metadata and absolute URLs |
| `NEXT_PUBLIC_ENABLE_ASSISTANT` | No          | Set to `false` to hide the assistant widget            |

### Local Development Configuration

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_ENABLE_ASSISTANT=true
```

### Production Configuration

```env
NEXT_PUBLIC_API_URL=https://mohamed-asif-portfolio.onrender.com/api
NEXT_PUBLIC_SITE_URL=https://mohamed-asif-portfolio-eta.vercel.app
NEXT_PUBLIC_ENABLE_ASSISTANT=true
```

### Environment Variable Security

Only public configuration values should be stored in variables prefixed with `NEXT_PUBLIC_`.

Never expose the following backend credentials in frontend environment variables:

- Django `SECRET_KEY`
- Neon `DATABASE_URL`
- Cloudinary API secret
- SMTP password
- Gemini API key

These credentials must remain in the backend environment configuration.

---

## 🧰 Available Commands

Run these commands from the `frontend/` directory.

| Command             | Description                                   |
| ------------------- | --------------------------------------------- |
| `npm ci`            | Install dependencies from `package-lock.json` |
| `npm run dev`       | Start the Next.js development server          |
| `npm run build`     | Create the production build                   |
| `npm run start`     | Serve the production build locally            |
| `npm run lint`      | Run ESLint                                    |
| `npm run typecheck` | Run TypeScript checks without emitting files  |

### Production Build

```powershell
npm run build
```

### Run the Production Build Locally

```powershell
npm run start
```

**Important:** The Next.js application fetches Django portfolio content during server rendering and production build processes where applicable. Ensure the configured API is reachable when building and running the production application.

---

## ▲ Deployment on Vercel

The frontend is deployed on Vercel, while the Django REST API runs separately on Render.

### Production URLs

| Service             | URL                                                                                     |
| ------------------- | --------------------------------------------------------------------------------------- |
| 🌐 Live Portfolio   | [mohamed-asif-portfolio-eta.vercel.app](https://mohamed-asif-portfolio-eta.vercel.app/) |
| ⚙️ Backend API      | [mohamed-asif-portfolio.onrender.com](https://mohamed-asif-portfolio.onrender.com/api/) |
| ❤️ API Health Check | [Check API Health](https://mohamed-asif-portfolio.onrender.com/api/health/)             |

### Vercel Configuration

1. Import the GitHub repository into Vercel:
   [Mohamed-Asif-1000/Mohamed-Asif-.-A---Portfolio](https://github.com/Mohamed-Asif-1000/Mohamed-Asif-.-A---Portfolio).

2. Set the **Root Directory** to:

   ```text
   frontend
   ```

3. Keep the Next.js framework preset and default build settings unless the project requires otherwise.

4. Configure the frontend environment variables in Vercel:

   ```env
   NEXT_PUBLIC_API_URL=https://mohamed-asif-portfolio.onrender.com/api
   NEXT_PUBLIC_SITE_URL=https://mohamed-asif-portfolio-eta.vercel.app
   NEXT_PUBLIC_ENABLE_ASSISTANT=true
   ```

5. Ensure the Render backend is deployed and reachable during the Vercel build and at runtime.

6. Verify that the Render backend's `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` include the deployed Vercel frontend origin.

7. Deploy the application.

8. Keep the GitHub repository connected to Vercel to enable automatic deployments when repository updates are pushed.

### Deployment Architecture

```text
                GitHub Repository
                       |
             ┌─────────┴─────────┐
             ▼                   ▼
       Vercel Frontend      Render Backend
             |                   |
             |                   ▼
             |             Neon PostgreSQL
             |                   |
             └──── API Requests ─┘
```

For complete production architecture and backend configuration, refer to:

- [Root README — Production Deployment](../README.md#-production-deployment)
- [Backend README — Render Deployment](../backend/README.md#-render-deployment)

---

## ♿ Accessibility and Motion

Accessibility and user interaction are considered throughout the frontend.

- Navigation and dialogs support keyboard interaction.
- Visible focus states help users identify the currently focused element.
- Motion effects respect reduced-motion preferences.
- Section animations are connected to viewport visibility.
- Skill highlighting stops cycling when the section is outside the viewport.
- With reduced motion enabled, skill cards display a static highlighted skill.
- Forms provide labels and clear feedback states.
- Responsive layouts support narrow and wide screens.

---

## 👨‍💻 Project Owner

Maintained as the Full Stack Application for **Mohamed Asif.A Portfolio** by **Mohamed Asif.A**.

- 🌐 Portfolio: [View Live Website](https://mohamed-asif-portfolio-eta.vercel.app/)
- 💻 GitHub: [Mohamed-Asif-1000](https://github.com/Mohamed-Asif-1000)
- 📖 Main Project Documentation: [Root README](../README.md)
- ⚙️ Backend Documentation: [Backend README](../backend/README.md)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback.
