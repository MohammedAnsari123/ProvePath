# ProvePath

**Don't Just Claim Skills. Prove Them.**

ProvePath is an AI-powered student skill assessment and career-readiness platform built with the **MERN stack (MongoDB, Express.js, React, Node.js — JavaScript)** plus an isolated **Python FastAPI** AI service.

Core journey: **Assess → Understand → Improve → Reassess → Demonstrate**

---

## Project Structure

```text
ProvePath/
├── Frontend-user/                     # Student-facing React + Vite (JavaScript) app (Port 5173)
│   ├── public/ (images/, icons/)
│   └── src/ (assets/, components/, pages/, hooks/, contexts/, routes/, services/, store/, utils/, constants/, styles/)
├── Frontend-admin/                    # Admin React + Vite (JavaScript) app (Port 5174)
│   ├── public/
│   └── src/ (assets/, components/, pages/, hooks/, contexts/, routes/, services/, store/, utils/, constants/, styles/)
├── backend-node/                      # Node.js + Express.js + MongoDB (Mongoose) API (Port 4000)
│   ├── src/ (config/, models/, controllers/, middleware/, routes/, services/, apis/, validators/, utils/)
│   └── tests/
├── backend-python/                    # Python + FastAPI AI service (Port 8000)
│   ├── app/ (api/routes/, core/, controllers/, services/, schemas/, providers/, prompts/, utils/)
│   └── tests/
├── Documents/                         # All documentation in .md format
├── UI stitch_provepath_saas_platform_design_system/
├── .gitignore
└── Readme.md
```

---

## How to Run Locally

1. Copy `.env.example` to `.env` in `backend-node/`, `backend-python/`, `Frontend-user/`, and `Frontend-admin/`.
2. Start each service in its own terminal:
   - `cd backend-node && npm run dev` → `http://localhost:4000/api/v1/health`
   - `cd backend-python && .\.venv\Scripts\uvicorn app.main:app --reload --port 8000` → `http://localhost:8000/health`
   - `cd Frontend-user && npm run dev` → `http://localhost:5173`
   - `cd Frontend-admin && npm run dev` → `http://localhost:5174`
