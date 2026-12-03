# API Documentation (`backend-node`)

Base URL: `http://localhost:4000/api/v1`

## Health
- `GET /health` and `GET /api/v1/health` — Returns service health, environment, and MongoDB connection status.

## Planned MVP 1 Endpoints (Phases 2–5)
- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- `PUT /students/onboarding`, `GET /students/profile`
- `GET /skills`, `GET /skills/:slug`
- `GET /assessments/:id`, `POST /attempts/start`, `POST /attempts/:attemptId/answer`, `POST /attempts/:attemptId/submit`
- `GET /attempts/history`, `GET /attempts/:attemptId/result`
- `Admin CRUD`: `/admin/skills`, `/admin/topics`, `/admin/questions`, `/admin/assessments`, `/admin/attempts`

## AI Service (`backend-python`)
Base URL: `http://localhost:8000`
- `GET /health` — Returns AI service status and configured LLM provider.
- Internal routes (`X-Internal-Service-Key` required): `/api/v1/explanations`, `/api/v1/skill-analysis`, `/api/v1/recommendations` (MVP 2).
