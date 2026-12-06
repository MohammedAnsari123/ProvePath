# ProvePath — API Specification

**Node.js API Base URL:** `http://localhost:4000/api/v1`  
**Python AI Service Base URL:** `http://localhost:8000`

## Standard Response Envelope (`backend-node`)
- **Success:** `{ "success": true, "message": "...", "data": ..., "meta": { "page": 1, "limit": 20, "total": 100 } }`
- **Error:** `{ "success": false, "message": "...", "error": { "code": "ERROR_CODE", "details": ... } }`

---

## Node.js API (`backend-node`) — 15 Route Modules

### 1. Health (`/health`)
- `GET /api/v1/health` (and `GET /health`) — Service health, environment, and MongoDB connection status.

### 2. Auth (`/auth`, rate-limited)
- `POST /api/v1/auth/register` — Register student account
- `POST /api/v1/auth/login` — Login student account (returns JWT access token + sets HTTP-only refresh cookie)
- `POST /api/v1/auth/admin/register` — Register admin account
- `POST /api/v1/auth/admin/login` — Login admin account
- `POST /api/v1/auth/refresh` — Rotate refresh token & issue new access token
- `POST /api/v1/auth/logout` — Revoke refresh token & clear cookie
- `POST /api/v1/auth/verify-email` — Verify email token
- `POST /api/v1/auth/forgot-password` — Generate password reset token
- `POST /api/v1/auth/reset-password` — Reset password using token
- `GET /api/v1/auth/me` *(authenticated)* — Current authenticated user/admin
- `PATCH /api/v1/auth/change-password` *(authenticated)* — Change password

### 3. Users (`/users`, authenticated)
- `GET /api/v1/users/profile` — Get student profile
- `PATCH /api/v1/users/profile` — Update student profile
- `PUT /api/v1/users/onboarding` — Complete student onboarding

### 4. Skills (`/skills`)
- `GET /api/v1/skills` — List skills
- `GET /api/v1/skills/:slug` — Get skill by slug
- `POST /api/v1/skills` *(admin)* — Create skill
- `PATCH /api/v1/skills/:id` *(admin)* — Update skill

### 5. Topics (`/topics`)
- `GET /api/v1/topics/skill/:skillId` — List topics for a skill
- `GET /api/v1/topics/:id` — Get topic by ID
- `POST /api/v1/topics` *(admin)* — Create topic
- `PATCH /api/v1/topics/:id` *(admin)* — Update topic

### 6. Questions (`/questions`, authenticated)
- `GET /api/v1/questions/topic/:topicId` — List questions for a topic
- `GET /api/v1/questions/:id` — Get question by ID
- `POST /api/v1/questions` *(admin)* — Create question
- `PATCH /api/v1/questions/:id` *(admin)* — Update question
- `DELETE /api/v1/questions/:id` *(admin)* — Delete question

### 7. Assessments (`/assessments`, authenticated)
- `GET /api/v1/assessments/skill/:skillId` — List assessments for a skill
- `GET /api/v1/assessments/:id` — Get assessment metadata
- `GET /api/v1/assessments/:id/questions` — Get sanitized assessment questions (correct answers & hidden test cases stripped)
- `POST /api/v1/assessments` *(admin / super_admin)* — Create assessment
- `PATCH /api/v1/assessments/:id` *(admin / super_admin)* — Update assessment

### 8. Attempts (`/attempts`, authenticated)
- `POST /api/v1/attempts/assessment/:assessmentId/start` — Start or resume assessment attempt
- `GET /api/v1/attempts/assessment/:assessmentId/active` — Get active attempt
- `PATCH /api/v1/attempts/:attemptId/answer` — Autosave single answer
- `POST /api/v1/attempts/:attemptId/submit` — Submit attempt & compute deterministic score

### 9. Submissions (`/submissions`, authenticated)
- `POST /api/v1/submissions` — Submit code for Judge0 execution
- `GET /api/v1/submissions/:id` — Get code submission & execution status

### 10. Results (`/results`, authenticated)
- `GET /api/v1/results/:attemptId` — Get overall assessment result
- `GET /api/v1/results/:attemptId/detailed` — Get detailed question-by-question report & AI feedback

### 11. Improvement (`/improvement`, authenticated)
- `GET /api/v1/improvement/gaps` — Get identified weak topics & skill gaps
- `GET /api/v1/improvement/roadmap` — Get personalized learning roadmap
- `GET /api/v1/improvement/practice/:topicId` — Get topic practice questions
- `POST /api/v1/improvement/practice/submit` — Submit practice answer & receive immediate feedback

### 12. Analytics (`/analytics`, authenticated)
- `GET /api/v1/analytics/history` — Get student assessment attempt history
- `GET /api/v1/analytics/progress` — Get overall skill progress
- `GET /api/v1/analytics/progress/:skillId` — Get progress for a specific skill

### 13. Evidence (`/evidence`, authenticated)
- `GET /api/v1/evidence` — List student project evidence
- `POST /api/v1/evidence` — Add project evidence
- `DELETE /api/v1/evidence/:id` — Delete project evidence

### 14. Public Profiles & Credentials (`/profiles`)
- `GET /api/v1/profiles/credentials/my` *(authenticated)* — List current student's credentials
- `POST /api/v1/profiles/credentials/issue/:attemptId` *(authenticated)* — Issue verified credential for a passed attempt
- `GET /api/v1/profiles/verification/:credentialId` *(public)* — Verify credential authenticity
- `GET /api/v1/profiles/report/:attemptId` *(public)* — View public attempt evidence report
- `PUT /api/v1/profiles/me` *(authenticated)* — Create/update public profile settings
- `GET /api/v1/profiles/:username` *(public)* — View public student skill profile

### 15. Admin (`/admin`, authenticated admin)
- `GET /api/v1/admin/dashboard` — Platform metrics & overview
- `GET /api/v1/admin/students` — Paginated student directory
- `GET /api/v1/admin/students/:userId` — Detailed student record
- `GET /api/v1/admin/attempts` — All student assessment attempts

---

## Python AI Service (`backend-python`)
Internal endpoints require header `X-Internal-Service-Key`.

- `GET /health` — Service health, active LLM provider, and environment
- `POST /api/v1/explanations` — Generate question-level explanations & key takeaways
- `POST /api/v1/recommendations` — Generate skill-gap recommendations
- `POST /api/v1/learning-roadmap` — Generate structured learning roadmap recommendations
