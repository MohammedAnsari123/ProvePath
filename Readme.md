# ProvePath

> **Don't Just Claim Skills. Prove Them.**

ProvePath is an AI-powered student skill assessment and career-readiness SaaS platform built as a **pnpm + Turborepo** monorepo using the **MERN stack (MongoDB, Express.js, React, Node.js — JavaScript)** alongside an isolated **Python FastAPI** AI microservice.

- **Document Purpose:** Project homepage, architecture summary, quick-start guide, and navigation hub.
- **Version:** `0.1.0` (matches workspace package versions)
- **Last Updated:** `2026-12-06`
- **Status:** Active Development (MVP 1–3 implemented; database initialized and seeded)

---

## Table of Contents
1. [Product Vision & Problem Statement](#product-vision--problem-statement)
2. [Core Capabilities](#core-capabilities)
3. [Technology Stack](#technology-stack)
4. [System Architecture Overview](#system-architecture-overview)
5. [Repository Structure](#repository-structure)
6. [Quick Start by Service](#quick-start-by-service)
7. [Build, Seed & Test Commands](#build-seed--test-commands)
8. [Documentation Directory](#documentation-directory)
9. [Security Guidelines & Known Limitations](#security-guidelines--known-limitations)

---

## Product Vision & Problem Statement

Students frequently list technical skills on resumes without objective proof of competency, while existing practice platforms rarely connect assessment results to structured improvement and verifiable evidence.

ProvePath solves this through a closed-loop workflow:

```text
ASSESS  →  UNDERSTAND  →  IMPROVE  →  REASSESS  →  DEMONSTRATE
```

1. **Assess:** Timed multi-format evaluations (MCQ, Output Prediction, Debugging, and Coding Challenges).
2. **Understand:** Deterministic topic-level scorecards paired with AI-generated explanations.
3. **Improve:** Weak-topic gap analysis, 8-stage learning roadmaps, curated resources, and topic practice.
4. **Reassess:** Retake skill assessments and track longitudinal score growth.
5. **Demonstrate:** Issue verifiable skill credentials (`/verification/:credentialId`) and share public skill profiles (`/u/:username`).

**Target Audience:** College students (CS, IT, ECS, AI/DS), programming learners, platform administrators, and future institutional/recruiter stakeholders.

---

## Core Capabilities

| Domain | Capabilities |
| :--- | :--- |
| **Student Workspace (`Frontend-user`)** | 26+ routes with Light & Dark themes, onboarding, skill library, timed assessment engine, Monaco-style coding view, detailed topic reports, AI improvement hub, roadmap, practice center, progress analytics, credentials, project evidence, and public profiles |
| **Admin Console (`Frontend-admin`)** | 10 `/admin/*` routes for platform KPIs, student directory & details, skill/topic taxonomy, question bank CRUD, assessment management, attempt reports, and system settings |
| **Core API (`backend-node`)** | 15 Express route modules, 29 Mongoose models, JWT + rotating HTTP-only refresh tokens, RBAC, Zod validation, rate limiting, deterministic grading, Judge0/R2/Razorpay adapters |
| **AI Microservice (`backend-python`)** | FastAPI service protected by `X-Internal-Service-Key` with `ProviderRouter` fallback across Gemini, Groq, and Hugging Face for answer explanations and learning recommendations |

---

## Technology Stack

| Layer | Technology | Notes |
| :--- | :--- | :--- |
| **Monorepo** | `pnpm` 10 + `turbo` ^2.11.13 | Workspace packages in `Frontend-user`, `Frontend-admin`, `backend-node`, `packages/*` |
| **Frontends** | React 19, Vite 6, React Router 7, Zustand 5, Axios, Tailwind CSS 3, Lucide React | JavaScript (ESM) |
| **Core API** | Node.js 20+, Express 4, Mongoose 8, Zod 3, `jsonwebtoken`, `bcryptjs`, `helmet`, `cors` | JavaScript (ESM) |
| **Database** | MongoDB | 29 Mongoose models, 12 modular idempotent seeders |
| **AI Service** | Python 3.11+, FastAPI, Pydantic v2, `httpx`, `uvicorn`, `pytest` | Gemini, Groq, Hugging Face REST providers |
| **Integrations** | Judge0 (RapidAPI), Cloudflare R2, Razorpay | Configured via environment variables |

---

## System Architecture Overview

```mermaid
flowchart LR
  S[Student Browser :5173] --> API[backend-node Express API :4000]
  A[Admin Browser :5174] --> API
  API --> DB[(MongoDB :27017)]
  API -->|X-Internal-Service-Key| PY[backend-python FastAPI :8000]
  PY --> LLM[Gemini / Groq / Hugging Face]
  API -->|Code Execution| J0[Judge0 API]
  API -->|Storage Adapter| R2[Cloudflare R2]
  API -->|Billing Adapter| RP[Razorpay]
```

---

## Repository Structure

```text
ProvePath/
├── Frontend-user/              # Student React + Vite app (Port 5173)
├── Frontend-admin/             # Admin Console React + Vite app (Port 5174)
├── backend-node/               # Express + Mongoose API (Port 4000)
│   ├── src/
│   │   ├── apis/               # aiService, judge0, r2, razorpay adapters
│   │   ├── config/             # env, database, cors
│   │   ├── controllers/        # 15 HTTP controllers
│   │   ├── database/           # seed-runner.js + 12 modular seeders
│   │   ├── middleware/         # auth, error, logger, rateLimit, validate
│   │   ├── models/             # 29 Mongoose schemas
│   │   ├── repositories/       # assessment, attempt, skill, submission
│   │   ├── routes/             # 15 Express routers mounted under /api/v1
│   │   ├── services/           # Business logic & deterministic scoring
│   │   └── validators/         # Zod request validators
│   └── tests/                  # Node native test suite
├── backend-python/             # FastAPI AI microservice (Port 8000)
│   ├── app/
│   │   ├── api/routes/         # health, explanations, recommendations, learning-roadmap
│   │   ├── controllers/        # Request handlers
│   │   ├── core/               # config, logging, internal key verification
│   │   ├── prompts/            # Prompt templates
│   │   ├── providers/          # Gemini, Groq, HuggingFace, ProviderRouter
│   │   ├── schemas/            # Pydantic models
│   │   └── services/           # Explanation & recommendation services
│   └── tests/                  # Pytest suite
├── packages/                   # Shared workspace packages (@provepath/contracts, theme, utils, validation)
├── docs/                       # Detailed technical specs (api, architecture, database, deployment, development)
├── Documents/                  # Product overview, setup, status, roadmap & developer guides
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

---

## Quick Start by Service

### Prerequisites
- Node.js 20+, `pnpm` 10 (`npm i -g pnpm`)
- Python 3.11+
- MongoDB (`mongodb://127.0.0.1:27017/provepath`)

### 1. Install & Configure
```powershell
pnpm install
```
Copy `.env.example` to `.env` in `backend-node/`, `backend-python/`, `Frontend-user/`, and `Frontend-admin/`. (See [SETUP_GUIDE.md](Documents/SETUP_GUIDE.md) for every variable.)

### 2. Initialize Database
```powershell
pnpm --filter provepath-backend-node run seed
```

### 3. Run Individual Services
- **Node.js Backend (`:4000`):** `pnpm --filter provepath-backend-node run dev` → `http://localhost:4000/api/v1/health`
- **Python AI Service (`:8000`):**
  ```powershell
  cd backend-python
  python -m venv .venv
  .\.venv\Scripts\Activate.ps1
  pip install -r requirements.txt
  .\.venv\Scripts\uvicorn app.main:app --reload --port 8000
  ```
  → `http://localhost:8000/health`
- **Frontend User (`:5173`):** `pnpm --filter provepath-frontend-user run dev` → `http://localhost:5173`
- **Frontend Admin (`:5174`):** `pnpm --filter provepath-frontend-admin run dev` → `http://localhost:5174`

Or start all JS/Node apps together with Turborepo:
```powershell
pnpm dev
```

---

## Build, Seed & Test Commands

```powershell
# Seed MongoDB idempotently
pnpm --filter provepath-backend-node run seed

# Run Node.js & workspace tests
pnpm -r --if-present run test

# Run Python AI service tests
backend-python\.venv\Scripts\pytest backend-python\tests

# Build production bundles (Frontend-user & Frontend-admin)
pnpm -r --if-present run build
```

---

## Documentation Directory

| Document | Authoritative Responsibility | Location |
| :--- | :--- | :--- |
| **Project Overview** | Product vision, personas, functional & non-functional requirements | [Documents/PROJECT_OVERVIEW.md](Documents/PROJECT_OVERVIEW.md) |
| **Project Blueprint** | Master technical & functional blueprint + module matrix | [docs/architecture/PROJECT_BLUEPRINT.md](docs/architecture/PROJECT_BLUEPRINT.md) |
| **System Architecture** | Component architecture, request lifecycles & Mermaid flows | [Documents/SYSTEM_ARCHITECTURE.md](Documents/SYSTEM_ARCHITECTURE.md) |
| **API Specification** | Authoritative endpoint contracts, schemas & status codes | [docs/api/API_SPECIFICATION.md](docs/api/API_SPECIFICATION.md) |
| **API Documentation** | Practical developer usage, auth, cURL, fetch & Postman guide | [Documents/API_DOCUMENTATION.md](Documents/API_DOCUMENTATION.md) |
| **Database Schema** | Complete 29-model MongoDB/Mongoose schema & ER diagram | [docs/database/DATABASE_SCHEMA.md](docs/database/DATABASE_SCHEMA.md) |
| **Database Design** | Database engineering decisions, indexing & lifecycle | [Documents/DATABASE_DESIGN.md](Documents/DATABASE_DESIGN.md) |
| **Setup Guide** | Local installation, environment variables & troubleshooting | [Documents/SETUP_GUIDE.md](Documents/SETUP_GUIDE.md) |
| **Deployment Guide** | Production hosting (Railway + Cloudflare Pages), rollbacks & ops | [docs/deployment/DEPLOYMENT_GUIDE.md](docs/deployment/DEPLOYMENT_GUIDE.md) |
| **Implementation Roadmap** | Engineering phases, dependencies & Gantt timeline | [docs/architecture/IMPLEMENTATION_ROADMAP.md](docs/architecture/IMPLEMENTATION_ROADMAP.md) |
| **MVP Roadmap** | MVP 1, MVP 2, MVP 3 scope & page-to-feature mapping | [Documents/MVP_ROADMAP.md](Documents/MVP_ROADMAP.md) |
| **Development Status** | Truthful implementation status, gaps & known discrepancies | [Documents/DEVELOPMENT_STATUS.md](Documents/DEVELOPMENT_STATUS.md) |
| **Progress Tracker** | Task-level checklist, milestones & completion counts | [docs/development/PROGRESS_TRACKER.md](docs/development/PROGRESS_TRACKER.md) |

---

## Security Guidelines & Known Limitations

- **No Secrets in Git:** Never commit `.env` files, API keys, or `JWT_SECRET` values.
- **Deterministic Grading:** All official scores are calculated server-side in `backend-node`; `backend-python` only generates explanations and recommendations.
- **Code Execution Isolation:** Student code is routed to Judge0 (`judge0.api.js`), never `eval()` or `child_process`. Without `JUDGE0_API_KEY` in development, Judge0 returns an explicit unconfigured status.
- **Known Limitations:** Automated E2E browser tests are not yet implemented; Cloudflare R2 upload signing and Razorpay checkout routes are adapter-level (`r2.api.js`, `razorpay.api.js`) pending live credentials and full route wiring.
- **License & Contact:** No `LICENSE` file is currently present in the repository root.
