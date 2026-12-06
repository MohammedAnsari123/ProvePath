# API Documentation

## `backend-node` (Express.js + MongoDB)
- **Base URL:** `http://localhost:4000/api/v1`
- **Authentication:** Bearer JWT in `Authorization` header + HTTP-only refresh token cookie (`POST /api/v1/auth/refresh`).
- **Response Format:** `{ success: boolean, message: string, data?: any, meta?: object, error?: { code, details } }`

### Summary of Mounted Routers (`backend-node/src/routes/index.js`)
- `/health` — Health & MongoDB readiness check
- `/auth` — Student & Admin registration/login, refresh token rotation, logout, email verification, password reset, `/me`, `/change-password`
- `/users` — Student profile & onboarding (`GET /profile`, `PATCH /profile`, `PUT /onboarding`)
- `/skills` & `/topics` — Skill & topic catalog (public read, admin write)
- `/questions` — Question bank CRUD (admin write, authenticated read)
- `/assessments` — Assessment details, sanitized question delivery (`GET /:id/questions`), admin CRUD
- `/attempts` — Start/resume attempt, autosave answer, submit & deterministic grading
- `/submissions` — Judge0 code execution & status retrieval
- `/results` — Summary & detailed attempt reports
- `/improvement` — Skill gaps, learning roadmap, topic practice questions & practice answer submission
- `/analytics` — Attempt history & per-skill progress tracking
- `/evidence` — Student project evidence CRUD
- `/profiles` — Public profiles (`/u/:username` backing), credential issuance & public verification (`/verification/:credentialId`)
- `/admin` — Admin dashboard KPIs, student directory, student details, and attempt logs

For full endpoint-by-endpoint details, see [API_SPECIFICATION.md](../docs/api/API_SPECIFICATION.md).

## `backend-python` (FastAPI AI Microservice)
- **Base URL:** `http://localhost:8000`
- `GET /health` — Returns AI service status and configured provider (`gemini` / `groq` / `huggingface`).
- **Internal Routes** *(require `X-Internal-Service-Key`)*:
  - `POST /api/v1/explanations`
  - `POST /api/v1/recommendations`
  - `POST /api/v1/learning-roadmap`
