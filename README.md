# 💻 HireHearsal - An interview prep helper based on the resume you submit

HireHearsal is a full-stack AI app that compares your resume with a job description and builds a personalised interview plan: match score, likely questions with model answers, skill gaps, a day-wise roadmap and a tailored resume PDF.

[<!-- Add your live link here: **🌐 Live demo:** https://your-frontend.onrender.com -->](https://hirehearsal-1.onrender.com/)

<p align="center">
  <img src="./images/landingpage.png" width="850" alt="Landing page"/>
</p>

---

## 📌 Table of Contents
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [How It Works](#-how-it-works)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Reference](#-api-reference)
- [Deployment](#-deployment-render)
- [Limitations and Roadmap](#-limitations-and-roadmap)
- [Credits](#-credits)

## ✨ Features
- 🔐 **Secure auth:** bcrypt password hashing, JWT in an HTTP-only cookie (1 day), Redis-backed token blacklisting on logout with dynamic TTL
- 🚦 **AI rate limiting:** Redis fixed-window throttling (5 requests / 10 min per user) on report & resume PDF generation with HTTP `429` + `Retry-After`
- 🎯 **Match score** from 0 to 100 for the target role
- 💬 **Technical and behavioral questions**, each with the interviewer's intention and a model answer
- 🧩 **Skill gaps** rated low, medium or high
- 🗺️ **Day-wise preparation roadmap**
- 📄 **Tailored, ATS-friendly resume** exported as PDF
- 🔁 **Model fallback** when an AI provider fails
- 🗂️ **Saved plans** you can reopen from the dashboard

## 📸 Screenshots

### Create a plan
![Create plan page](./images/Uploadpage.png)

### Technical questions
![Technical questions](./images/techques.png)

### Behavioral questions
![Behavioral questions](./images/behaviourques.png)

### Preparation roadmap
![Preparation roadmap](./images/roadmap.png)

## 🛠 Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 7, React Router 7, Axios, Sass |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose 9 |
| Cache / Rate Limiting | Redis (`ioredis`) |
| Auth | JWT, bcryptjs, cookie-parser |
| AI | Google Gemini (`@google/genai`), Groq fallback |
| Files and validation | multer, pdf-parse, Puppeteer, Zod |

## 🏗 Architecture
```mermaid
flowchart LR
    U[User] --> F[React frontend]
    F -->|REST + cookie| A[Express API]
    A --> C[(Redis)]
    A --> M[(MongoDB)]
    A --> P[pdf-parse]
    A --> G[Gemini]
    G -.on failure.-> Q[Groq]
    A --> R[Puppeteer PDF]
```

## 🔧 How It Works

### Interview plan
1. You sign in, paste a job description and upload a PDF resume (a self-description is optional).
2. `multer` holds the file in memory and `pdf-parse` extracts its text.
3. The text is sent to the AI with a JSON schema (defined with Zod) describing the report.
4. The JSON report is saved in MongoDB and shown in the UI.

### Model fallback
```text
gemini-3-flash-preview → gemini-2.5-flash → Groq (only if GROQ_API_KEY is set)
```
If every model fails, the app shows an error popup.

### Resume PDF
The saved resume, self-description and job description go back to the AI, which returns HTML. Puppeteer renders it to an A4 PDF.

## 📁 Project Structure
```text
HireHearsal/
├── Backend/
│   ├── server.js
│   └── src/
│       ├── config/       # database, redis connection
│       ├── controllers/  # auth, interview
│       ├── middlewares/  # auth, rate limit, file upload
│       ├── models/       # user, interview report
│       ├── routes/       # auth, interview
│       ├── services/     # AI and PDF generation
│       └── app.js
├── Frontend/
│   └── src/features/
│       ├── auth/         # login, register, protected routes
│       └── interview/    # landing, dashboard, report
└── images/
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+
- MongoDB (local or Atlas)
- Redis (local via Docker Desktop, or Render Key Value / Upstash)
- Google Gemini API key, and optionally a Groq API key

### Install
```bash
git clone https://github.com/Maaz-tariq/HireHearsal.git
cd HireHearsal
cd Backend && npm install
cd ../Frontend && npm install
```

### Environment variables
`Backend/.env`
```env
MONGO_URI=your_mongodb_connection_string
REDIS_URL=redis://localhost:6379    # optional locally (defaults to localhost:6379)
JWT_SECRET=a_long_random_string
GOOGLE_GENAI_API_KEY=your_gemini_key
GROQ_API_KEY=your_groq_key          # optional
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
PORT=3000
```
`Frontend/.env` (optional locally)
```env
VITE_API_URL=http://localhost:3000
```


> **Note:** The `localhost` URLs above are only for running the app on your own computer. In production on Render, set `FRONTEND_URL` (backend) to your deployed frontend URL and `VITE_API_URL` (frontend) to your deployed backend URL. Set `NODE_ENV=production` on the backend, and redeploy the frontend after changing `VITE_API_URL`.

### Run
```bash
# terminal 1 (Redis via Docker Desktop)
docker run -d --name hirehearsal-redis -p 6379:6379 redis:7-alpine
# terminal 2
cd Backend && node server.js
# terminal 3
cd Frontend && npm run dev
```
Open `http://localhost:5173`.

## 📡 API Reference
Protected routes need the `token` cookie set at register or login.

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | ❌ | Create an account (`username`, `email`, `password`) |
| POST | `/api/auth/login` | ❌ | Log in (`email`, `password`) |
| GET | `/api/auth/logout` | ❌ | Clear and blacklist the token |
| GET | `/api/auth/get-me` | ✅ | Current user |
| POST | `/api/interview/` | ✅ | Generate a report (form data: `resume`, `jobDescription`, `selfDescription`) — *rate limited: 5 req / 10 min* |
| GET | `/api/interview/` | ✅ | List your reports |
| GET | `/api/interview/report/:interviewId` | ✅ | Get one report |
| POST | `/api/interview/resume/pdf/:interviewReportId` | ✅ | Download the tailored resume PDF — *rate limited: 5 req / 10 min* |

## 🌐 Deployment (Render)

**Backend (Web Service)**
- Root directory: `Backend`
- Build command: `npm install`
- Start command: `node server.js`
- Set the backend variables above, with `NODE_ENV=production`, `FRONTEND_URL` set to the frontend URL, and `REDIS_URL` set to your managed Redis URL (Render Key Value or Upstash)
- Puppeteer needs its Chrome download to be available at runtime; if PDF export fails, set `PUPPETEER_CACHE_DIR` to a folder inside the project

**Frontend (Static Site)**
- Root directory: `Frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Set `VITE_API_URL` to the backend URL
- Add a rewrite rule: `/*` → `/index.html`

**MongoDB Atlas:** allow your backend under Network Access. `0.0.0.0/0` works but opens the database to any IP, so use a strong password.

## 🧭 Limitations and Roadmap
- A PDF resume is currently required; self-description alone is not yet supported
- Uploads are limited to 3 MB, and only PDF is parsed
- The configured Groq model (`llama-3.3-70b-versatile`) has been retired and needs replacing
- Free-tier AI rate limits and Render cold starts can slow requests
- Puppeteer is memory-heavy on small instances
- Planned: DOCX support, self-description-only plans

## 🙌 Credits
Built by [Maaz Tariq](https://github.com/Maaz-tariq)
