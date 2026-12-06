# ProvePath

**Don't Just Claim Skills. Prove Them.**

ProvePath is an AI-powered student skill assessment and career-readiness SaaS platform built as a **pnpm + Turborepo** monorepo using the **MERN stack (MongoDB, Express.js, React, Node.js — JavaScript)** alongside an isolated **Python FastAPI** AI microservice.

Core product loop: **Assess → Understand → Improve → Reassess → Demonstrate**

---

## Monorepo Structure

```text
ProvePath/
├── Frontend-user/                     # Student-facing React + Vite + Tailwind CSS app (Port 5173, 26+ routes)
├── Frontend-admin/                    # Admin Console React + Vite + Tailwind CSS app (Port 5174, 10 routes)
├── backend-node/                      # Node.js + Express.js + MongoDB (Mongoose) API (Port 4000, 14 route modules, 29 models)
│   ├── src/
│   │   ├── apis/                      # External adapters (aiService, judge0, r2, razorpay)
│   │   ├── config/                    # Env, MongoDB connection, CORS, constants
│   │   ├── controllers/               # Route handlers
│   │   ├── database/                  # Seed runner & 12 idempotent seeders
│   │   ├── middleware/                # JWT auth, RBAC, rate limiting, Zod validation, errors
│   │   ├── models/                    # 29 Mongoose schemas
│   │   ├── repositories/              # Data access helpers
│   │   ├── routes/                    # Express v1 API routers
│   │   ├── services/                  # Business logic & deterministic scoring
│   │   └── validators/                # Request validation schemas
│   └── tests/                         # Node native test suite
├── backend-python/                    # Python + FastAPI AI service (Port 8000)
│   ├── app/
│   │   ├── api/routes/                # health, explanations, recommendations, learning-roadmap
│   │   ├── core/                      # Config, logging, internal service key security
│   │   ├── controllers/               # AI endpoint orchestration
│   │   ├── prompts/                   # System & task prompt templates
│   │   ├── providers/                 # Gemini, Groq, HuggingFace + ProviderRouter fallback
│   │   ├── schemas/                   # Pydantic request/response models
│   │   └── services/                  # AI formatting & resilience logic
│   └── tests/                         # Pytest suite
├── packages/
│   ├── contracts/                     # Shared API contract constants
│   ├── theme/                         # Shared ProvePath design tokens
│   ├── utils/                         # Shared pure utilities
│   └── validation/                    # Shared Zod validation schemas
├── docs/                              # Architecture, API, Database, Deployment & Progress docs
├── Documents/                         # High-level project, setup, roadmap & status docs
├── package.json                       # Root Turborepo scripts (`dev`, `build`, `test`)
├── pnpm-workspace.yaml
└── turbo.json
```

---

## Quick Start (Local Development)

### Prerequisites
- **Node.js** >= 20 and **pnpm** 10 (`npm i -g pnpm`)
- **Python** >= 3.11
- **MongoDB** running locally (`mongodb://127.0.0.1:27017/provepath`) or MongoDB Atlas URI

### 1. Install Dependencies
```powershell
pnpm install
```

Set up Python virtual environment for `backend-python`:
```powershell
cd backend-python
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` in:
- `backend-node/.env`
- `backend-python/.env`
- `Frontend-user/.env`
- `Frontend-admin/.env`

### 3. Initialize & Seed MongoDB
```powershell
pnpm --filter provepath-backend-node run seed
```
This runs the idempotent seeder (`backend-node/src/database/seed-runner.js`) to populate roles, 14 skill categories, 20 JavaScript topics, 100 JS questions, 25 coding challenges, 3 JS assessments, 40 curated learning resources, 1 8-stage JS roadmap template, 3 subscription plans, 10 achievements, 10 notification templates, 9 system settings, and development test accounts (`NODE_ENV !== 'production'`).

### 4. Start Services
Start the Python AI service:
```powershell
cd backend-python
.\.venv\Scripts\uvicorn app.main:app --reload --port 8000
```
And start all Node/Vite apps via Turborepo (or individually):
```powershell
pnpm dev
```
- **Student App (`Frontend-user`):** `http://localhost:5173`
- **Admin Console (`Frontend-admin`):** `http://localhost:5174`
- **Node API (`backend-node`):** `http://localhost:4000/api/v1/health`
- **Python AI Service (`backend-python`):** `http://localhost:8000/health`

### 5. Run Tests & Builds
```powershell
pnpm -r --if-present run test
pnpm -r --if-present run build
```

---

## Documentation Index
- [Project Overview](Documents/PROJECT_OVERVIEW.md)
- [Setup Guide](Documents/SETUP_GUIDE.md)
- [System Architecture](Documents/SYSTEM_ARCHITECTURE.md)
- [Project Blueprint](docs/architecture/PROJECT_BLUEPRINT.md)
- [Implementation Roadmap](docs/architecture/IMPLEMENTATION_ROADMAP.md)
- [API Specification](docs/api/API_SPECIFICATION.md)
- [Database Schema](docs/database/DATABASE_SCHEMA.md)
- [Deployment Guide](docs/deployment/DEPLOYMENT_GUIDE.md)
- [Progress Tracker](docs/development/PROGRESS_TRACKER.md)
