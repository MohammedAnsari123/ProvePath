# ProvePath — API Specification

**Base URL:** `/api/v1`

## Response Envelope
- **Success:** `{ "success": true, "message": "...", "data": ..., "meta": { "page": 1, "limit": 20, "total": 100 } }`
- **Error:** `{ "success": false, "message": "...", "error": { "code": "ERROR_CODE", "details": ... } }`

## Node.js Backend (`apps/api`) — 14 Modules
1. `auth` — `POST /register`, `POST /login`, `POST /logout`, `POST /refresh`, `POST /verify-email`, `POST /forgot-password`, `POST /reset-password`, `GET /me`, `POST /admin/login`
2. `users` — `GET /profile`, `PATCH /profile`, `PUT /onboarding`, `PATCH /preferences`, `PATCH /password`
3. `skills` — `GET /`, `GET /:slug`, `POST /` (admin), `PATCH /:id` (admin)
4. `topics` — `GET /skill/:skillId`, `GET /:id`, `POST /` (admin), `PATCH /:id` (admin)
5. `questions` — `GET /topic/:topicId`, `GET /:id`, `POST /` (admin), `PATCH /:id` (admin), `DELETE /:id` (admin)
6. `assessments` — `GET /skill/:skillId`, `GET /:id`, `POST /` (admin), `PATCH /:id` (admin)
7. `attempts` — `POST /assessment/:assessmentId/start`, `GET /assessment/:assessmentId/active`, `PATCH /:attemptId/answer`, `POST /:attemptId/submit`
8. `submissions` — `POST /` (Judge0 code execution), `GET /:id`
9. `results` — `GET /:attemptId`, `GET /:attemptId/detailed`
10. `improvement` — `GET /gaps`, `GET /roadmap`, `GET /practice/:topicId`, `POST /practice/:topicId/submit`
11. `analytics` — `GET /history`, `GET /progress`, `GET /progress/:skillId`
12. `evidence` — `GET /`, `POST /`, `DELETE /:id`
13. `publicProfiles` — `GET /:username`, `GET /:username/assessments/:attemptId`, `PUT /me`, `GET /credentials/:credentialId`
14. `admin` — `GET /dashboard`, `GET /students`, `GET /students/:id`, `PATCH /students/:id/status`, `GET /attempts`, `GET /audit-logs`

## Python AI Service (`apps/ai-service`)
- `GET /api/v1/health`
- `POST /api/v1/explanations`
- `POST /api/v1/recommendations`
- `POST /api/v1/learning-roadmap`
