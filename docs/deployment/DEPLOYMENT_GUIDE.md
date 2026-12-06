# ProvePath — Production Deployment Guide

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Production deployment architecture, service-by-service build/start configurations, environment variables, production-safe seeding, verification, rollback, and incident response.
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [SETUP_GUIDE.md](../../Documents/SETUP_GUIDE.md) | [SYSTEM_ARCHITECTURE.md](../../Documents/SYSTEM_ARCHITECTURE.md) | [DATABASE_DESIGN.md](../../Documents/DATABASE_DESIGN.md)

> [!NOTE]
> No `railway.toml`, `Dockerfile`, or GitHub Actions CI/CD workflow files are currently committed in the repository. The configurations below document the target **Railway + MongoDB Atlas + Cloudflare Pages** deployment architecture aligned with `package.json` scripts.

---

## Table of Contents
1. [Production Architecture Overview](#1-production-architecture-overview)
2. [Backend Services (Railway)](#2-backend-services-railway)
3. [Frontend Applications (Cloudflare Pages)](#3-frontend-applications-cloudflare-pages)
4. [Database & External Integrations](#4-database--external-integrations)
5. [Production-Safe Database Seeding](#5-production-safe-database-seeding)
6. [Deployment Verification & Rollback](#6-deployment-verification--rollback)
7. [Troubleshooting & Incident Response](#7-troubleshooting--incident-response)

---

## 1. Production Architecture Overview

```mermaid
flowchart LR
  U[Student Browser] --> CF1[Cloudflare Pages: Frontend-user]
  AD[Admin Browser] --> CF2[Cloudflare Pages: Frontend-admin]
  CF1 -->|HTTPS /api/v1| RW1[Railway: backend-node]
  CF2 -->|HTTPS /api/v1| RW1
  RW1 --> ATLAS[(MongoDB Atlas)]
  RW1 -->|Internal HTTPS + Key| RW2[Railway: backend-python]
  RW2 --> LLM[Gemini / Groq / Hugging Face]
  RW1 --> J0[Judge0 RapidAPI]
  RW1 --> R2[Cloudflare R2]
  RW1 --> RP[Razorpay]
```

---

## 2. Backend Services (Railway)

### 2.1 `backend-node` (Node.js + Express + Mongoose)
- **Root Directory:** `backend-node`
- **Build Command:** `pnpm install`
- **Start Command:** `pnpm start` (`node src/server.js`)
- **Health Check Endpoint:** `GET /api/v1/health` (or `GET /health`)
- **Required Environment Variables:**
  - `NODE_ENV=production`
  - `PORT=4000` (or Railway-injected `$PORT`)
  - `MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/provepath`
  - `CORS_ORIGINS=https://<student-domain>,https://<admin-domain>`
  - `JWT_SECRET=<strong-64-char-random-secret>`
  - `JWT_EXPIRES_IN=7d`
  - `AI_SERVICE_URL=https://<python-service>.up.railway.app`
  - `AI_SERVICE_INTERNAL_KEY=<shared-internal-secret>`
  - `JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com`
  - `JUDGE0_API_KEY=<rapidapi-judge0-key>`
  - Optional: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`

### 2.2 `backend-python` (FastAPI AI Microservice)
- **Root Directory:** `backend-python`
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Health Check Endpoint:** `GET /health`
- **Required Environment Variables:**
  - `APP_ENV=production`
  - `AI_SERVICE_INTERNAL_KEY=<same-shared-internal-secret>`
  - `LLM_PROVIDER=gemini`
  - `GEMINI_API_KEY=<gemini-key>`
  - `GROQ_API_KEY=<groq-fallback-key>`
  - `HF_API_KEY=<huggingface-fallback-key>`

---

## 3. Frontend Applications (Cloudflare Pages)

### 3.1 `Frontend-user` (Student App)
- **Root Directory:** `Frontend-user`
- **Build Command:** `pnpm run build`
- **Build Output Directory:** `dist`
- **Environment Variable:** `VITE_API_URL=https://<node-api>.up.railway.app/api/v1`

### 3.2 `Frontend-admin` (Admin Console)
- **Root Directory:** `Frontend-admin`
- **Build Command:** `pnpm run build`
- **Build Output Directory:** `dist`
- **Environment Variable:** `VITE_API_URL=https://<node-api>.up.railway.app/api/v1`

---

## 4. Database & External Integrations

- **MongoDB Atlas:** Enable TLS (`mongodb+srv://`), restrict IP access or use private networking with Railway, and enable automated daily snapshots.
- **HTTPS & Cookies:** Ensure `CORS_ORIGINS` uses exact `https://` origins (no trailing slashes) so `credentials: true` refresh cookies work across origins.
- **CI/CD Status:** *Planned / Not implemented* in repo. Recommended: add GitHub Actions running `pnpm -r --if-present run test`, `python -m pytest`, and `pnpm -r --if-present run build` on pull requests.

---

## 5. Production-Safe Database Seeding

> [!CAUTION]
> Never run destructive database resets or drop collections against production.

- `backend-node/src/database/seed-runner.js` is **non-destructive and idempotent**: it inserts only missing taxonomy/content records by unique key (`slug`, `key`, `url`) and skips existing documents.
- `seed-dev-accounts.js` explicitly checks `NODE_ENV === 'production'` and **skips creating test student/admin accounts**.
- **Recommended Production Seed Command:**
  ```bash
  NODE_ENV=production node src/database/seed-runner.js
  ```

---

## 6. Deployment Verification & Rollback

### Verification Checklist
1. `GET https://<node-api>.up.railway.app/api/v1/health` returns `200 OK` with database connected.
2. `GET https://<ai-service>.up.railway.app/health` returns `200 OK`.
3. Student login, skill catalog load, and admin login succeed from Cloudflare Pages URLs without CORS errors.

### Rollback Procedure
- **Railway:** Redeploy the previous healthy deployment snapshot in the Railway dashboard.
- **Cloudflare Pages:** Click **Rollback to this deployment** on the previous successful Pages build.
- **Database:** Restore from MongoDB Atlas point-in-time snapshot if a schema/data change caused regressions.

---

## 7. Troubleshooting & Incident Response

- **502 / Service Unavailable on `backend-node`:** Check Railway logs for `Failed to parse environment variables` (`env.js` exits if Zod validation fails).
- **AI Explanations Failing:** Verify `AI_SERVICE_URL` and matching `AI_SERVICE_INTERNAL_KEY` between `backend-node` and `backend-python`, and verify at least one of `GEMINI_API_KEY`, `GROQ_API_KEY`, or `HF_API_KEY` is valid.
- **CORS Errors in Production:** Confirm `CORS_ORIGINS` matches the exact Cloudflare Pages custom domain / `*.pages.dev` origin.
