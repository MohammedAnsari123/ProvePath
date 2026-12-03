# Local Setup Guide

## 1. Install Dependencies
- `backend-node`: `cd backend-node && npm install`
- `Frontend-user`: `cd Frontend-user && npm install`
- `Frontend-admin`: `cd Frontend-admin && npm install`
- `backend-python`: `cd backend-python && python -m venv .venv && .venv\Scripts\activate && pip install -r requirements.txt`

## 2. Environment Files
Copy `.env.example` to `.env` inside `backend-node/`, `backend-python/`, `Frontend-user/`, and `Frontend-admin/`.

## 3. Run All 4 Services
1. `cd backend-node && npm run dev` (http://localhost:4000)
2. `cd backend-python && .venv\Scripts\uvicorn app.main:app --reload --port 8000` (http://localhost:8000)
3. `cd Frontend-user && npm run dev` (http://localhost:5173)
4. `cd Frontend-admin && npm run dev` (http://localhost:5174)
