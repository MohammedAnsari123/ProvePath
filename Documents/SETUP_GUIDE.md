# ProvePath — Complete Local Setup & Development Guide

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Step-by-step installation, environment variable reference, database initialization, service startup, testing, and troubleshooting for local development.
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [README.md](../Readme.md) | [DEPLOYMENT_GUIDE.md](../docs/deployment/DEPLOYMENT_GUIDE.md) | [API_DOCUMENTATION.md](API_DOCUMENTATION.md) | [DATABASE_SCHEMA.md](../docs/database/DATABASE_SCHEMA.md)

---

## Table of Contents
1. [Prerequisites](#1-prerequisites)
2. [Repository Installation](#2-repository-installation)
3. [Environment Variables Reference](#3-environment-variables-reference)
4. [Database Initialization & Seeding](#4-database-initialization--seeding)
5. [Running All 4 Services](#5-running-all-4-services)
6. [Testing & Build Verification](#6-testing--build-verification)
7. [Troubleshooting](#7-troubleshooting)

---

## 1. Prerequisites

| Tool | Required Version | Notes |
| :--- | :--- | :--- |
| **Operating System** | Windows 10/11, macOS, or Linux | Commands below show Windows PowerShell syntax |
| **Node.js** | `>= 20.x` | Required for native `node --test` and ESM |
| **pnpm** | `10.0.0` | Declared in root `package.json` (`packageManager`) |
| **Python** | `>= 3.11` | Required for `backend-python` FastAPI service |
| **MongoDB** | Local Community Server or Atlas | Default local URI: `mongodb://127.0.0.1:27017/provepath` |
| **Git** | Latest | Version control |

---

## 2. Repository Installation

### Step 1: Install Node.js Workspace Dependencies
From the repository root (`ProvePath/`):
```powershell
pnpm install
```
This installs dependencies for `Frontend-user`, `Frontend-admin`, `backend-node`, and `packages/*`.

### Step 2: Set Up Python Virtual Environment (`backend-python`)
```powershell
cd backend-python
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
cd ..
```

---

## 3. Environment Variables Reference

Copy `.env.example` to `.env` in each service directory. Never commit `.env` files.

### `backend-node/.env`
| Variable | Purpose | Required | Example |
| :--- | :--- | :--- | :--- |
| `NODE_ENV` | Runtime mode (`development` \| `test` \| `production`) | Yes | `development` |
| `PORT` | HTTP port for Express API | Yes | `4000` |
| `MONGO_URI` | MongoDB connection string | Yes | `mongodb://127.0.0.1:27017/provepath` |
| `CORS_ORIGINS` | Comma-separated allowed browser origins | Yes | `http://localhost:5173,http://localhost:5174` |
| `JWT_SECRET` | Secret key for signing JWT access tokens (min 8 chars) | Yes | `<random-64-char-hex-string>` |
| `JWT_EXPIRES_IN` | Access token lifetime | No | `7d` |
| `AI_SERVICE_URL` | Base URL of `backend-python` | Yes | `http://127.0.0.1:8000` |
| `AI_SERVICE_INTERNAL_KEY` | Shared secret sent in `X-Internal-Service-Key` | Yes | `<shared-internal-secret>` |
| `JUDGE0_API_URL` | Judge0 endpoint | No | `https://judge0-ce.p.rapidapi.com` |
| `JUDGE0_API_KEY` | RapidAPI key for Judge0 code execution | Optional (dev) | `<rapidapi-key>` |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME` | Cloudflare R2 storage adapter credentials | Optional | — |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Razorpay payment adapter credentials | Optional | — |

### `backend-python/.env`
| Variable | Purpose | Required | Example |
| :--- | :--- | :--- | :--- |
| `APP_ENV` | Runtime mode | Yes | `development` |
| `PORT` | Uvicorn port | Yes | `8000` |
| `AI_SERVICE_INTERNAL_KEY` | Must match `backend-node` key | Yes | `<shared-internal-secret>` |
| `LLM_PROVIDER` | Primary provider preference | No | `gemini` |
| `GEMINI_API_KEY` | Google Gemini API key | Recommended | `<gemini-key>` |
| `GROQ_API_KEY` | Groq fallback API key | Optional | `<groq-key>` |
| `HF_API_KEY` | Hugging Face fallback API key | Optional | `<hf-key>` |

### `Frontend-user/.env` & `Frontend-admin/.env`
| Variable | Service | Purpose | Required | Example |
| :--- | :--- | :--- | :--- | :--- |
| `VITE_API_URL` | `Frontend-user` | Node API base URL | Yes | `http://localhost:4000/api/v1` |
| `VITE_API_URL` | `Frontend-admin` | Node API base URL | Yes | `http://localhost:4000/api/v1` |

---

## 4. Database Initialization & Seeding

Ensure MongoDB is running locally on port `27017`, then run:
```powershell
pnpm --filter provepath-backend-node run seed
```
- **What it runs:** `node src/database/seed-runner.js`.
- **Dependency Order:** `roles` → `skills & topics` → `questions` → `codingChallenges` → `assessments` → `learningResources` → `roadmapTemplates` → `subscriptionPlans` → `achievements` → `notificationTemplates` → `systemSettings` → `devAccounts`.
- **Idempotency:** Safe to run repeatedly; existing records are skipped and no user data is overwritten.
- **Production Safety:** `seed-dev-accounts.js` skips creating test accounts when `NODE_ENV=production`.

---

## 5. Running All 4 Services

Run each service in a dedicated terminal (or use `pnpm dev` for all JS/Node apps):

1. **Node.js Backend (`:4000`):**
   ```powershell
   pnpm --filter provepath-backend-node run dev
   ```
   Expected output: `Connected to MongoDB` and `ProvePath backend-node listening on http://localhost:4000`.
2. **Python AI Service (`:8000`):**
   ```powershell
   cd backend-python
   .\.venv\Scripts\uvicorn app.main:app --reload --port 8000
   ```
   Verify: `http://localhost:8000/health`.
3. **Student Frontend (`:5173`):**
   ```powershell
   pnpm --filter provepath-frontend-user run dev
   ```
4. **Admin Console (`:5174`):**
   ```powershell
   pnpm --filter provepath-frontend-admin run dev
   ```

---

## 6. Testing & Build Verification

```powershell
# Node.js backend tests (21 tests)
pnpm -r --if-present run test

# Python AI service tests (run from inside backend-python/)
cd backend-python
.\.venv\Scripts\python -m pytest

# Production Vite builds (Frontend-user & Frontend-admin)
pnpm -r --if-present run build
```

---

## 7. Troubleshooting

| Symptom | Cause | Solution |
| :--- | :--- | :--- |
| `MongoDB connection failed on startup` | Local `mongod` service is stopped or `MONGO_URI` is wrong | Start the Windows `MongoDB` service or verify `MONGO_URI` in `backend-node/.env` |
| `ModuleNotFoundError: No module named 'app'` in `pytest` | Running `pytest` from repo root instead of `backend-python/` | `cd backend-python` and run `.\.venv\Scripts\python -m pytest` |
| `Origin ... is not allowed by CORS` | Frontend port missing from `CORS_ORIGINS` | Add `http://localhost:5173,http://localhost:5174` to `backend-node/.env` |
| `401` / `403` on Admin Console | Student JWT used on `/api/v1/admin/*` | Log in via `/admin/login` (`POST /api/v1/auth/admin/login`) |
| `Judge0 is not configured` on code run | `JUDGE0_API_KEY` is empty in `backend-node/.env` | Add a valid RapidAPI Judge0 key or test non-coding questions |
