# HireIQ — AI Recruitment Platform
## Complete Frontend (React + Tailwind CSS)

---

## 🚀 Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# Opens at http://localhost:5173

# 3. Production build
npm run build
```

---

## 📁 Project Structure

```
src/
├── api/
│   └── index.js          # All API calls (axios) — 14 endpoints
├── context/
│   ├── AuthContext.jsx   # JWT auth state
│   └── AppContext.jsx    # Navigation + Toast state
├── components/
│   ├── Sidebar.jsx       # Navigation sidebar
│   ├── Topbar.jsx        # Top header bar
│   ├── Toasts.jsx        # Notification toasts
│   └── UI.jsx            # Reusable: StatCard, ScoreRing, ProgressBar, etc.
├── pages/
│   ├── Landing.jsx       # Home + Project flow
│   ├── Auth.jsx          # Login + Register (POST /auth/login, /auth/register)
│   ├── Dashboard.jsx     # Stats, queue status, top candidates
│   ├── Resumes.jsx       # Upload + pipeline (POST /resumes/upload)
│   ├── ATS.jsx           # ATS Evaluation (POST /ats/evaluate)
│   ├── Interviews.jsx    # AI Interview chat (POST /interviews/create, /submit-answer)
│   ├── RAG.jsx           # RAG Search (POST /ai/recruiter-rag)
│   ├── Jobs.jsx          # [NEW] Job Postings (POST /jobs/create)
│   ├── Pipeline.jsx      # [NEW] Hiring Kanban Board
│   ├── Analytics.jsx     # [NEW] Charts + Reports (recharts)
│   ├── Notifications.jsx # [NEW] Email notifications
│   └── OtherPages.jsx    # Embeddings, Organization, Queue Monitor
├── App.jsx
├── main.jsx
└── index.css             # Tailwind + custom components
```

---

## 🔌 API Endpoints Integrated

| Module        | Method | Endpoint                              |
|---------------|--------|---------------------------------------|
| Auth          | POST   | /auth/login                           |
| Auth          | POST   | /auth/register                        |
| Resume        | POST   | /resumes/upload                       |
| Resume        | GET    | /resumes                              |
| Resume        | DELETE | /resumes/:id                          |
| ATS           | POST   | /ats/evaluate                         |
| Interview     | POST   | /interviews/create                    |
| Interview     | POST   | /interviews/submit-answer             |
| Embeddings    | POST   | /embeddings/search                    |
| RAG           | POST   | /ai/recruiter-rag                     |
| Jobs          | POST   | /jobs/create                          |
| Jobs          | GET    | /jobs                                 |
| Pipeline      | POST   | /recruiter/shortlist                  |
| Pipeline      | POST   | /recruiter/hiring-decision            |
| Analytics     | GET    | /analytics/dashboard                  |
| Analytics     | GET    | /analytics/funnel                     |
| Notifications | POST   | /notifications/send-invite            |
| Notifications | POST   | /notifications/result                 |
| Organization  | POST   | /recruiter/organization/create        |
| Health        | GET    | /health                               |

---

## 🎨 Tech Stack

- **React 18** — Component framework
- **Tailwind CSS 3** — Utility-first styling
- **Axios** — HTTP client with JWT interceptor
- **Recharts** — Analytics charts (Line, Bar, Pie)
- **Lucide React** — Icons
- **Socket.IO Client** — Real-time events
- **Vite** — Build tool

---

## 🌐 Backend Base URL

Change in `src/api/index.js`:
```js
const BASE = 'http://localhost:5000/api/v1'
```

---

## ✅ Pages & Features

| Page           | Features |
|----------------|----------|
| 🏠 Landing     | Hero, feature grid, complete project flow diagram |
| 📊 Dashboard   | KPI stats, ATS distribution, queue status, top candidates |
| 🔐 Auth        | Login + Register with API response preview |
| 📄 Resumes     | Drag-drop PDF upload, processing pipeline, resume table |
| 🎯 ATS         | JD input, score ring, matched/missing skills, batch table |
| 🤖 Interviews  | Live chat, submit answers, AI scoring display |
| 🔍 RAG Search  | NLP query, ranked candidate cards |
| ⚛️ Embeddings  | Vector search, DB stats |
| 💼 Jobs [NEW]  | Post jobs, manage openings, applicant count |
| 🏗️ Pipeline [NEW] | Kanban board: Applied→Shortlisted→Interviewed→Hired |
| 📊 Analytics [NEW] | Line chart, funnel, bar chart, pie chart |
| 🔔 Notifications [NEW] | Send invites, email queue, notification log |
| 🏢 Organization | Create/view org, plan info |
| ⚙️ Queue Monitor | All 5 queues, Socket.IO events |

---

## 📝 Notes

- **Demo mode**: All API calls have fallback — works without backend running
- **JWT**: Token stored in localStorage, auto-attached to all requests
- **Socket.IO**: UI shows real-time event examples (connect backend for live data)
- **Mobile**: Responsive sidebar with hamburger toggle
