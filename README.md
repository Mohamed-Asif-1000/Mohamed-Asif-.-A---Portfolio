<div align="center">

# ✨ Mohamed Asif.A — Full Stack Developer Portfolio

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![Python](https://img.shields.io/badge/Python-3.12+-3776AB?logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-6-092E20?logo=django)
![Django REST Framework](https://img.shields.io/badge/Django_REST_Framework-API-red)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql)
![Cloudinary](https://img.shields.io/badge/Cloudinary-Media-3448C5?logo=cloudinary)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7?logo=render)

A modern, responsive, full-stack developer portfolio built with **Next.js, React, TypeScript, Tailwind CSS, Django, and Django REST Framework**.

The project uses a Django-powered content management system (CMS), allowing portfolio content to be managed through the Django Admin Panel without directly modifying frontend code. The frontend retrieves content through REST APIs and presents it through a responsive interface with animations and interactive features.

The application is deployed using **Vercel, Render, Neon PostgreSQL, and Cloudinary**.

</div>

---

## 📑 Table of Contents

- [🔗 Project Links](#-project-links)
- [👨‍💻 About the Project](#-about-the-project)
- [🏗️ System Architecture](#️-system-architecture)
- [💡 Why I Built This Project](#-why-i-built-this-project)
- [✨ Features](#-features)
- [🛠️ Technology Stack](#️-technology-stack)
- [🌟 Project Highlights](#-project-highlights)
- [📂 Repository Structure](#-repository-structure)
- [⚙️ How the Website Works](#️-how-the-website-works)
- [📸 Screenshots](#-screenshots)
- [💻 Local Installation and Development](#-local-installation-and-development)
- [🌐 Production Deployment](#-production-deployment)
- [📌 Important Deployment Notes](#-important-deployment-notes)
- [📚 Learning Outcomes](#-learning-outcomes)
- [🔮 Future Improvements](#-future-improvements)
- [🙏 Credits](#-credits)
- [👤 Author](#-author)

---

## 🔗 Project Links

| Resource                | Link                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------- |
| 🌐 Live Portfolio       | [View Portfolio](https://mohamed-asif-portfolio-eta.vercel.app/)                      |
| ⚙️ Backend API          | [API Endpoint Index](https://mohamed-asif-portfolio.onrender.com/api/)                |
| ❤️ Backend Health Check | [API Health](https://mohamed-asif-portfolio.onrender.com/api/health/)                 |
| 📦 GitHub Repository    | [View Source Code](https://github.com/Mohamed-Asif-1000/Mohamed-Asif-.-A---Portfolio) |
| 👨‍💼 LinkedIn             | [Mohamed Asif.A](https://www.linkedin.com/in/mohamed-asif-a-14162326atm)              |

---

## 👨‍💻 About the Project

This portfolio is a full-stack web application developed to showcase my technical skills, projects, experience, education, and achievements.

Instead of building a static portfolio, I developed a separate frontend and backend so that the website's content can be managed dynamically.

The application consists of two main parts:

**Frontend — Next.js**

- Built with Next.js App Router, React, TypeScript, and Tailwind CSS.
- Fetches portfolio content from the Django REST API.
- Provides responsive layouts, animations, interactive sections, and forms.
- Uses server-side rendering and data revalidation where appropriate.

**Backend — Django and Django REST Framework**

- Provides REST API endpoints for portfolio information.
- Uses Django Admin as a content management system.
- Stores portfolio information and form submissions in the database.
- Handles contact messages, resume requests, and the optional AI assistant.
- Integrates with Cloudinary for media storage.

The production application uses Neon PostgreSQL for database hosting, Render for the Django backend, and Vercel for the Next.js frontend.

---

## 🏗️ System Architecture

### Production Architecture

The application follows a separated frontend and backend architecture.

| Service        | Platform        | Responsibility                            |
| -------------- | --------------- | ----------------------------------------- |
| Frontend       | Vercel          | Hosts the Next.js application             |
| Backend        | Render          | Hosts the Django REST API                 |
| Database       | Neon PostgreSQL | Stores portfolio content and submissions  |
| Media Storage  | Cloudinary      | Stores and serves uploaded images         |
| AI Integration | Google Gemini   | Powers the optional AI assistant          |
| Source Control | GitHub          | Stores source code and deployment history |

### Application Architecture

```mermaid
flowchart TD
    Visitor["🌐 Website Visitor"]
    Admin["👨‍💻 Portfolio Admin"]

    Frontend["Next.js Frontend<br/>Vercel"]
    Backend["Django REST API<br/>Render"]
    Database[("Neon PostgreSQL")]
    Cloudinary["Cloudinary<br/>Media Storage"]
    Gemini["Google Gemini API<br/>Optional AI Assistant"]
    GitHub["GitHub Repository"]

    Visitor --> Frontend
    Admin --> Backend

    Frontend -->|"API Requests"| Backend
    Backend -->|"Read / Write"| Database
    Backend -->|"Upload / Retrieve Media"| Cloudinary
    Backend -->|"Assistant Requests"| Gemini

    GitHub -->|"Deploy Frontend"| Frontend
    GitHub -->|"Deploy Backend"| Backend
```

### Content Management Workflow

Portfolio content is managed through Django Admin.

```mermaid
flowchart TD
    Admin["Django Admin Panel"]
    Database[("PostgreSQL Database")]
    API["Django REST API"]
    Next["Next.js Frontend"]
    Browser["Visitor Browser"]

    Admin -->|"Create / Update Content"| Database
    Database --> API
    API -->|"JSON Response"| Next
    Next -->|"Render Portfolio Sections"| Browser
```

This separation allows the portfolio content to be updated without modifying the frontend components for every content change.

---

## 💡 Why I Built This Project

I wanted to build a portfolio that demonstrates more than frontend development.

A traditional static portfolio can display personal information and projects, but I wanted to understand how a complete web application works across frontend, backend, database, API integration, and deployment.

Through this project, I focused on:

- Building a modern frontend using Next.js and React.
- Developing REST APIs using Django REST Framework.
- Connecting the frontend and backend through API requests.
- Managing website content through Django Admin.
- Working with PostgreSQL in a production environment.
- Integrating Cloudinary for image management.
- Deploying a full-stack application using cloud platforms.
- Understanding the practical workflow of developing and maintaining a full-stack application.

---

## ✨ Features

### 🌐 Portfolio Experience

- Responsive portfolio layout for desktop, tablet, and mobile devices.
- Dynamic hero section with profile information and roles.
- About section with personal introduction.
- Skills section organized by technology categories.
- Experience and education sections.
- Project showcase with individual project details.
- Certificates and achievements.
- Testimonials section.
- Contact information and social media links.

### 🎨 Animations and User Interface

- Smooth animations using Framer Motion.
- Interactive section transitions.
- Animated hero role text.
- Dynamic skill highlighting.
- Responsive navigation.
- Project filtering and interactive project cards.
- Visual feedback for user interactions.
- Accessibility considerations and reduced-motion support.

### ⚙️ Django Content Management System

- Manage portfolio content through Django Admin.
- Add, update, and delete portfolio entries.
- Manage hero profile information and role descriptions.
- Manage skills, experience, education, projects, certificates, and achievements.
- Update contact section information independently.
- Store uploaded media through Cloudinary.

### 📩 Contact and Resume Requests

- Contact form integrated with the Django REST API.
- Server-side input validation.
- Request throttling to reduce abuse.
- Honeypot protection for form submissions.
- Resume request submission and storage for manual follow-up.

### 🤖 Optional AI Assistant

- Optional AI-powered portfolio assistant.
- Integrates with the Google Gemini API through the Django backend.
- Uses backend environment variables for API credentials.
- Can be enabled or disabled through frontend configuration.
- Includes request limits and response handling.

---

## 🛠️ Technology Stack

### Frontend

| Technology                  | Purpose                                 |
| --------------------------- | --------------------------------------- |
| Next.js 16                  | React framework and application routing |
| React 19                    | Component-based user interface          |
| TypeScript 5                | Type safety                             |
| Tailwind CSS 4              | Styling and responsive layouts          |
| Framer Motion               | Animations and transitions              |
| React Intersection Observer | Visibility-based interactions           |
| Lucide React / React Icons  | Icons                                   |
| Devicon                     | Technology icons                        |
| Vercel Analytics            | Website analytics                       |

### Backend

| Technology            | Purpose                      |
| --------------------- | ---------------------------- |
| Python 3.12+          | Backend programming language |
| Django 6              | Backend framework            |
| Django REST Framework | REST API development         |
| Gunicorn              | Production WSGI server       |
| WhiteNoise            | Static file serving          |
| Docker                | Containerization             |

### Database and Media

| Technology | Purpose                    |
| ---------- | -------------------------- |
| SQLite     | Local development database |
| PostgreSQL | Production database        |
| Neon       | Managed PostgreSQL hosting |
| Cloudinary | Image and media storage    |

### AI and Deployment

| Technology        | Purpose                                    |
| ----------------- | ------------------------------------------ |
| Google Gemini API | Optional AI assistant                      |
| Vercel            | Frontend hosting                           |
| Render            | Backend hosting                            |
| Git and GitHub    | Version control and source code management |

---

## 🌟 Project Highlights

### 1. Separate Frontend and Backend

The application uses Next.js for the frontend and Django REST Framework for the backend.

This separation keeps the presentation layer independent from the business logic and database operations.

### 2. Dynamic Content Management

Portfolio information is managed through Django Admin rather than being hardcoded into frontend components.

This makes it easier to maintain and update the website.

### 3. REST API Integration

The frontend communicates with the backend through REST API endpoints.

The backend returns structured JSON data, which the frontend uses to render the portfolio sections.

### 4. Production Database

The project uses SQLite during local development and Neon PostgreSQL in production.

This provides a separate development and production database environment.

### 5. Cloud-Based Media Storage

Cloudinary handles uploaded images and media instead of relying entirely on local server storage.

### 6. Full-Stack Deployment

The frontend and backend are deployed independently:

- Frontend: Vercel
- Backend: Render
- Database: Neon PostgreSQL
- Media: Cloudinary

---

## 📂 Repository Structure

The project is organized as a monorepo containing separate frontend and backend applications.

```text
Mohamed-Asif-.-A---Portfolio/
│
├── backend/
│   ├── config/
│   ├── portfolio/
│   ├── media/
│   ├── staticfiles/
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── sections/
│   │   │   └── ui/
│   │   ├── lib/
│   │   └── types/
│   ├── .env.example
│   ├── package.json
│   ├── next.config.ts
│   └── README.md
│
├── screenshots/
│
└── README.md
```

### Directory Responsibilities

| Directory                  | Description                                                      |
| -------------------------- | ---------------------------------------------------------------- |
| `backend/config/`          | Django project configuration                                     |
| `backend/portfolio/`       | Portfolio application, models, serializers, views, and API logic |
| `frontend/src/app/`        | Next.js App Router pages and layouts                             |
| `frontend/src/components/` | Reusable UI components and portfolio sections                    |
| `frontend/src/lib/`        | API utilities and shared frontend logic                          |
| `frontend/src/types/`      | TypeScript types and interfaces                                  |
| `frontend/public/`         | Static frontend assets                                           |
| `screenshots/`             | Project screenshots used in documentation                        |

For detailed setup instructions, refer to the individual README files:

- [Frontend Documentation](frontend/README.md)
- [Backend Documentation](backend/README.md)

---

## ⚙️ How the Website Works

### 1. Portfolio Content Management

The administrator logs into Django Admin and manages portfolio information.

The content is stored in the configured database.

### 2. API Communication

The Django REST Framework exposes endpoints that return portfolio information as JSON.

The Next.js frontend requests the required information from these endpoints.

### 3. Frontend Rendering

The frontend uses the API responses to display the portfolio sections.

Server-side data fetching and revalidation help keep the rendered content synchronized with backend data.

### 4. Contact Form Submission

Visitors can submit messages through the contact form.

The frontend sends the form data to the Django API, where it is validated and stored.

### 5. Resume Requests

Visitors can submit a resume request.

The backend validates and stores the request for manual follow-up.

### 6. AI Assistant

When enabled, the frontend sends assistant questions to the Django backend.

The backend communicates with the Gemini API and returns the generated response.

---

## 📸 Screenshots

The screenshots below show the portfolio's main sections and its AI assistant.

<table>
  <tr>
    <td align="center">
      <img src="screenshots/homepage.png" alt="Portfolio homepage and hero section" width="600">
      <br><strong>Homepage</strong>
    </td>
    <td align="center">
      <img src="screenshots/about.png" alt="About section" width="600">
      <br><strong>About</strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="screenshots/skills.png" alt="Skills and technologies" width="600">
      <br><strong>Skills</strong>
    </td>
    <td align="center">
      <img src="screenshots/experience.png" alt="Work experience section" width="600">
      <br><strong>Experience</strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="screenshots/projects.png" alt="Project showcase" width="600">
      <br><strong>Projects</strong>
    </td>
    <td align="center">
      <img src="screenshots/education.png" alt="Education section" width="600">
      <br><strong>Education</strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="screenshots/certificates.png" alt="Certificates section" width="600">
      <br><strong>Certificates</strong>
    </td>
    <td align="center">
      <img src="screenshots/milestone.png" alt="Portfolio milestones" width="600">
      <br><strong>Milestones</strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="screenshots/contact-section.png" alt="Contact section and message form" width="600">
      <br><strong>Contact</strong>
    </td>
    <td align="center">
      <img src="screenshots/AI-Assistant.png" alt="Portfolio AI assistant" width="600">
      <br><strong>AI Assistant</strong>
    </td>
  </tr>
</table>

---

## 💻 Local Installation and Development

Follow these instructions to run the project locally.

### Prerequisites

Install the following tools before starting:

| Tool       | Recommended Version            |
| ---------- | ------------------------------ |
| Python     | 3.12 or later                  |
| Node.js    | 20.19 or later                 |
| npm        | Comes with Node.js             |
| Git        | Latest stable version          |
| PostgreSQL | Optional for local development |

The backend uses SQLite by default for local development, so a local PostgreSQL installation is not required for the basic setup.

### 1. Clone the Repository

```powershell
git clone https://github.com/Mohamed-Asif-1000/Mohamed-Asif-.-A---Portfolio.git

cd Mohamed-Asif-.-A---Portfolio
```

### 2. Backend Setup

Open a PowerShell terminal:

```powershell
cd backend
```

Create a virtual environment:

```powershell
python -m venv venv
```

Activate the virtual environment:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required dependencies:

```powershell
pip install -r requirements.txt
```

Create your local environment file using the example:

```powershell
Copy-Item .env.example .env
```

Update the `.env` file with the required local configuration.

Run database migrations:

```powershell
python manage.py migrate
```

Create a Django administrator account:

```powershell
python manage.py createsuperuser
```

Start the backend development server:

```powershell
python manage.py runserver
```

Backend development server:

```text
http://127.0.0.1:8000/
```

Django Admin:

```text
http://127.0.0.1:8000/admin/
```

### 3. Frontend Setup

Open another PowerShell terminal:

```powershell
cd frontend
```

Install dependencies:

```powershell
npm ci
```

Create the frontend environment file:

```powershell
Copy-Item .env.example .env.local
```

Configure the required environment variables.

Start the Next.js development server:

```powershell
npm run dev
```

Frontend development server:

```text
http://localhost:3000/
```

### 4. Run Both Applications

Keep both terminal windows running:

| Application      | Local URL                      |
| ---------------- | ------------------------------ |
| Next.js Frontend | `http://localhost:3000/`       |
| Django Backend   | `http://127.0.0.1:8000/`       |
| Django Admin     | `http://127.0.0.1:8000/admin/` |

For more detailed configuration and troubleshooting, refer to:

- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)

---

## 🌐 Production Deployment

The production application uses separate hosting services for the frontend, backend, database, and media storage.

### Production Services

| Component     | Platform   | Configuration                   |
| ------------- | ---------- | ------------------------------- |
| Frontend      | Vercel     | Next.js application             |
| Backend       | Render     | Django application using Docker |
| Database      | Neon       | PostgreSQL                      |
| Media Storage | Cloudinary | Uploaded images and media       |

### 1. Database — Neon PostgreSQL

Neon provides the managed PostgreSQL database used by the production backend.

The backend connects to Neon using the `DATABASE_URL` environment variable.

### 2. Backend — Render

The Django backend is deployed on Render using Docker.

Production backend:

```text
https://mohamed-asif-portfolio.onrender.com
```

API base URL:

```text
https://mohamed-asif-portfolio.onrender.com/api/
```

Health check:

```text
https://mohamed-asif-portfolio.onrender.com/api/health/
```

The Docker configuration handles the backend startup process, including database migrations and starting the Gunicorn server.

### 3. Frontend — Vercel

The Next.js frontend is deployed on Vercel.

Live portfolio:

```text
https://mohamed-asif-portfolio-eta.vercel.app/
```

The frontend communicates with the Render backend through the configured API URL.

### 4. Required Environment Configuration

The frontend requires the production backend API URL:

```env
NEXT_PUBLIC_API_URL=https://mohamed-asif-portfolio.onrender.com/api
```

The backend requires the production database connection and the appropriate security, CORS, CSRF, and media-storage configuration.

Refer to the individual frontend and backend README files for the complete environment variable lists and deployment instructions.

---

## 📌 Important Deployment Notes

- Local development and production use separate database environments.
- Local SQLite data is not automatically transferred to the production Neon PostgreSQL database.
- Portfolio content must be created or updated in the production Django Admin when working with the deployed website.
- The frontend must use the correct production API URL.
- Backend CORS and CSRF trusted origins must include the deployed frontend domain.
- Secret keys, database URLs, Cloudinary secrets, and Gemini API keys must remain in backend environment variables.
- Variables prefixed with `NEXT_PUBLIC_` are exposed to the frontend and must never contain private credentials.
- The AI assistant is optional and depends on its frontend setting and backend Gemini configuration.
- Render's free hosting plan may have service availability and performance limitations, including possible delays when a service wakes from inactivity.

---

## 📚 Learning Outcomes

Developing this project helped me gain practical experience in several areas of full-stack development.

### Frontend Development

- Building responsive interfaces using Next.js and React.
- Working with TypeScript and reusable components.
- Implementing animations and interactive UI elements.
- Fetching and displaying data from REST APIs.
- Managing frontend environment variables.
- Understanding server-side rendering and data revalidation.

### Backend Development

- Building REST APIs using Django REST Framework.
- Designing Django models and serializers.
- Managing content through Django Admin.
- Implementing form validation and request throttling.
- Working with environment-based configuration.
- Integrating third-party APIs.

### Database and Storage

- Working with SQLite and PostgreSQL.
- Connecting Django to a managed PostgreSQL database.
- Managing uploaded media through Cloudinary.
- Understanding the separation between local and production data.

### Deployment and Development Workflow

- Managing source code using Git and GitHub.
- Deploying frontend applications through Vercel.
- Deploying Django applications through Render.
- Using Docker for backend deployment.
- Configuring production environment variables.
- Troubleshooting deployment and API integration issues.

---

## 🔮 Future Improvements

Some improvements planned for future development include:

- Expand automated testing for frontend and backend functionality.
- Improve error monitoring and application logging.
- Add more detailed project case studies.
- Improve performance and loading behavior.
- Expand accessibility testing.
- Improve CI/CD workflows.
- Add further analytics and usage insights.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Credits

This project was developed independently as part of my learning and practical experience in full-stack web development.

I used official documentation, developer resources, and development tools throughout the process.

Special thanks to the open-source communities behind the technologies used in this project.

---

## 👤 Author

**Mohamed Asif.A**

Python Full Stack Developer

- 🌐 Portfolio: [View Live Website](https://mohamed-asif-portfolio-eta.vercel.app/)
- 💻 GitHub: [Mohamed-Asif-1000](https://github.com/Mohamed-Asif-1000)
- 💼 LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/in/mohamed-asif-a-14162326atm)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback.
