# Local Setup Guide

## 1. Prerequisites
- **Node.js** 20+
- **pnpm** 10 (`npm install -g pnpm`)
- **Python** 3.11+
- **MongoDB** (local service on `mongodb://127.0.0.1:27017/provepath` or MongoDB Atlas)

## 2. Install Dependencies
From the repository root (`ProvePath/`):
```powershell
pnpm install
```

Create and activate the Python virtual environment for `backend-python`:
```powershell
cd backend-python
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## 3. Environment Configuration
Copy `.env.example` to `.env` in each service directory:

### `backend-node/.env`
- `NODE_ENV=development`
- `PORT=4000`
- `MONGO_URI=mongodb://127.0.0.1:27017/provepath`
- `CORS_ORIGINS=http://localhost:5173,http://localhost:5174`
- `JWT_SECRET=<64-char-hex-secret>`
- `JWT_EXPIRES_IN=7d`
- `AI_SERVICE_URL=http://127.0.0.1:8000`
- `AI_SERVICE_INTERNAL_KEY=<shared-internal-secret>`
- `JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com`
- `JUDGE0_API_KEY=<optional-rapidapi-key>`
- Optional integrations: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`

### `backend-python/.env`
- `APP_ENV=development`
- `PORT=8000`
- `AI_SERVICE_INTERNAL_KEY=<same-shared-internal-secret>`
- `LLM_PROVIDER=gemini` (automatic fallback to `groq` and `huggingface`)
- `GEMINI_API_KEY=<gemini-api-key>`
- `GROQ_API_KEY=<groq-api-key>`
- `HF_API_KEY=<huggingface-api-key>`

### `Frontend-user/.env` & `Frontend-admin/.env`
- `VITE_API_URL=http://localhost:4000/api/v1`

## 4. Seed the Database
Run the idempotent database initializer from the workspace root:
```powershell
pnpm --filter provepath-backend-node run seed
```
Re-running this command is safe; existing records are skipped and no user data is overwritten.

## 5. Run All 4 Services
1. **Node.js API:** `pnpm --filter provepath-backend-node run dev` → `http://localhost:4000/api/v1/health`
2. **Python AI Service:** `cd backend-python && .\.venv\Scripts\uvicorn app.main:app --reload --port 8000` → `http://localhost:8000/health`
3. **Student App:** `pnpm --filter provepath-frontend-user run dev` → `http://localhost:5173`
4. **Admin Console:** `pnpm --filter provepath-frontend-admin run dev` → `http://localhost:5174`

Or start all JS/Node apps together with Turborepo:
```powershell
pnpm dev
```

## 6. Verification Commands
```powershell
pnpm -r --if-present run test
pnpm -r --if-present run build
cd backend-python && .\.venv\Scripts\pytest
```
