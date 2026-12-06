# ProvePath — Deployment Guide

## 1. Backend Services (Railway)

### `backend-node` (Node.js + Express + MongoDB)
- **Root Directory:** `backend-node`
- **Start Command:** `pnpm start` (`node src/server.js`)
- **Database Initialization (Production Safe):** `NODE_ENV=production node src/database/seed-runner.js` (seeds taxonomy, questions, challenges, assessments, plans, achievements, settings; skips dev test accounts automatically)
- **Required Env Vars:**
  - `NODE_ENV=production`
  - `PORT=4000`
  - `MONGO_URI=<MongoDB Atlas URI>`
  - `JWT_SECRET=<strong-random-secret>`
  - `CORS_ORIGINS=https://provepath.pages.dev,https://admin.provepath.pages.dev`
  - `AI_SERVICE_URL=https://<python-service>.up.railway.app`
  - `AI_SERVICE_INTERNAL_KEY=<shared-internal-key>`
  - `JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com`
  - `JUDGE0_API_KEY=<rapidapi-judge0-key>`
  - Optional integrations: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`

### `backend-python` (FastAPI AI Service)
- **Root Directory:** `backend-python`
- **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT` (or `Dockerfile`)
- **Required Env Vars:**
  - `APP_ENV=production`
  - `AI_SERVICE_INTERNAL_KEY=<same-shared-internal-key>`
  - `LLM_PROVIDER=gemini`
  - `GEMINI_API_KEY=<gemini-key>`
  - `GROQ_API_KEY=<groq-fallback-key>`
  - `HF_API_KEY=<huggingface-fallback-key>`

## 2. Frontend Applications (Cloudflare Pages)

### `Frontend-user` (Student App)
- **Root Directory:** `Frontend-user`
- **Build Command:** `pnpm run build`
- **Output Directory:** `dist`
- **Env Vars:** `VITE_API_URL=https://<node-api>.up.railway.app/api/v1`

### `Frontend-admin` (Admin Console)
- **Root Directory:** `Frontend-admin`
- **Build Command:** `pnpm run build`
- **Output Directory:** `dist`
- **Env Vars:** `VITE_API_URL=https://<node-api>.up.railway.app/api/v1`
