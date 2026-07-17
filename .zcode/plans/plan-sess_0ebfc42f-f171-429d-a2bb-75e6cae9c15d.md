# INTERVIA AI — Full-Stack Build Plan

A multi-page **React** frontend + **Flask (Python)** backend + **MySQL** database, converting your single-page `name.html` into a real working app. AI features use **free simulated/rule-based logic** (no API keys, no cost) — built pluggably so you can swap in real AI later.

---

## Tech Stack
- **Frontend:** React 18 + Vite, React Router v6, Tailwind CSS (matching your design tokens), Iconify, Axios, Context API for auth
- **Backend:** Flask + Flask-SQLAlchemy + Flask-CORS + Werkzeug (password hashing) + PyJWT
- **Database:** MySQL (via SQLAlchemy, `config.py` reads from `.env`; one-line switch to SQLite fallback if MySQL isn't ready)
- **AI (free):** Python question banks + heuristic scoring/keyword matching — fully offline

## Project Structure
```
D:\React\reactAIinterview\
├── frontend/                      ← React + Vite
│   ├── src/
│   │   ├── api/                   axios client + endpoint wrappers
│   │   ├── context/AuthContext.jsx
│   │   ├── components/            Navbar, Footer, Layout, Modal, ProtectedRoute, FeatureCard, FAQItem, Toast…
│   │   ├── pages/                 Home, About, SkillsEducation, Features (hub),
│   │   │                          MockInterview, AptitudeTest, SkillAssessment,
│   │   │                          HRInterview, TechnicalInterview, ResumeAnalysis,
│   │   │                          Dashboard, FAQs, CareerRecommendations, Contact,
│   │   │                          Login, Register, NotFound
│   │   ├── App.jsx               routes
│   │   ├── main.jsx
│   │   └── index.css             Tailwind + your custom CSS classes/animations
│   ├── index.html                preloader, fonts, iconify script
│   ├── tailwind.config.js        your color tokens (ivory/emerald/gold/charcoal)
│   ├── vite.config.js            dev proxy → Flask on :5000
│   └── package.json
│
├── backend/                       ← Flask
│   ├── app/
│   │   ├── __init__.py           app factory + CORS + JWT
│   │   ├── config.py             DB URI from .env (MySQL default, SQLite fallback)
│   │   ├── extensions.py         db = SQLAlchemy(), jwt = JWTManager()
│   │   ├── models.py             User, Skill, Education, InterviewResult,
│   │   │                          AssessmentResult, AptitudeResult, ContactMessage
│   │   ├── utils/auth.py         @jwt_required decorator, token encode/decode
│   │   ├── ai/                   ← FREE simulated AI
│   │   │   ├── question_bank.py  questions by role/topic/difficulty
│   │   │   ├── scorer.py         answer scoring (keywords, length, structure)
│   │   │   ├── career_matcher.py skill→career matching + job-readiness %
│   │   │   └── resume_analyzer.py text parse → section/keyword/length feedback
│   │   └── routes/               Blueprints
│   │       ├── auth.py           register/login/me
│   │       ├── profile.py        get/update profile
│   │       ├── skills.py         GET/POST/DELETE skills & education
│   │       ├── mock_interview.py
│   │       ├── aptitude.py
│   │       ├── skill_assessment.py
│   │       ├── hr_interview.py
│   │       ├── technical_interview.py
│   │       ├── resume.py         upload .txt/.pdf → analyze
│   │       ├── dashboard.py      aggregated stats
│   │       ├── career.py         recommendations
│   │       ├── contact.py        submit message
│   │       └── faq.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── run.py
│   └── seed_db.py               sample FAQs, careers, questions
│
└── README.md                     setup + run instructions
```

## Pages & Routes (multi-page, as you asked)
| Route | Page | Backend wired |
|---|---|---|
| `/` | Home (hero + features overview + CTA) | — |
| `/about` | About section | — |
| `/features` | Features hub (links to each tool) | — |
| `/skills` | Skills & Education **upload** | `GET/POST/DELETE /api/skills`, `/api/education` (auth) |
| `/mock-interview` | AI Mock Interview | `POST /api/mock-interview/*` |
| `/aptitude` | Aptitude Test | `POST /api/aptitude/*` |
| `/skill-assessment` | Skill Assessment | `POST /api/assessment/*` |
| `/hr-interview` | HR Interview | `POST /api/hr-interview/*` |
| `/technical-interview` | Technical Interview | `POST /api/technical-interview/*` |
| `/resume-analysis` | Resume Analysis (file upload) | `POST /api/resume/analyze` |
| `/dashboard` | Dashboard (real data) | `GET /api/dashboard` (auth) |
| `/career` | Career Recommendations | `GET /api/career` (uses your skills) |
| `/faqs` | FAQ (accordion) | `GET /api/faq` |
| `/contact` | Contact form | `POST /api/contact` |
| `/login`, `/register` | Auth pages | `POST /api/auth/*` |

Shared: `Navbar` (links to all routes + auth state), `Footer`, `Layout`, `ProtectedRoute` (redirects to `/login` when needed), `Toast` notifications.

## Database Models (MySQL, auto-created by SQLAlchemy)
- **User** — id, name, email, password_hash, created_at
- **Skill** — id, user_id, name, proficiency
- **Education** — id, user_id, degree, institution, year
- **InterviewResult** — id, user_id, type (mock/hr/technical), score, feedback, created_at
- **AssessmentResult** — id, user_id, topic, score, created_at
- **AptitudeResult** — id, user_id, score, created_at
- **ContactMessage** — id, name, email, subject, message, created_at

## How the FREE AI works (no keys, no cost)
- **Mock/HR/Technical interviews:** Backend serves role-specific questions from `question_bank.py`. On submit, `scorer.py` evaluates answers via keyword coverage + length + structure heuristics → returns a score (0–100) + textual feedback + strengths/improvements. Saves result to DB for the dashboard.
- **Aptitude test:** timed question set (quant/logic/verbal), auto-graded.
- **Skill assessment:** per-topic MCQs, scored, strengths/weaknesses computed.
- **Resume analysis:** parses uploaded file, checks for required sections (summary, experience, skills, education), keyword match vs target role, length — returns a score + bullet-point suggestions.
- **Career recommendations:** matches your saved skills against a career→skills map, computes job-readiness %, returns ranked roles + salary + roadmap.
- Every result is persisted so the **Dashboard** shows real numbers (interviews completed, avg confidence, skill scores, weekly chart).

## Design fidelity
Your `name.html` design is preserved exactly — same Tailwind color tokens, glass/gold/emerald palette, Iconify icons, reveal animations, preloader, toasts. Reused as reusable React components + global `index.css` holding your custom classes.

## Setup & run (documented in README)
1. **DB:** create MySQL database `intervia_ai` (or use built-in SQLite fallback by editing one line).
2. **Backend:** `cd backend && pip install -r requirements.txt`, copy `.env.example`→`.env`, `python run.py` (creates tables + seeds data, runs on :5000).
3. **Frontend:** `cd frontend && npm install && npm run dev` (runs on :5173, proxies API to :5000).

## Notes
- Passwords hashed with Werkzeug; JWT tokens stored in localStorage; `ProtectedRoute` guards skills/dashboard/career.
- Vite dev proxy avoids CORS pain in dev; Flask-CORS still enabled for production.
- AI module is isolated under `backend/app/ai/` — to upgrade to real AI later, you only edit those 4 files.

This gives you a complete, runnable full-stack foundation: every page built, all requested features functional with working backend logic, and your original design fully preserved.