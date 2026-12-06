# ProvePath — Authoritative API Specification

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Authoritative REST API contract for `backend-node` (15 route modules) and `backend-python` (3 routers, 4 endpoints).
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [API_DOCUMENTATION.md](../../Documents/API_DOCUMENTATION.md) | [DATABASE_SCHEMA.md](../database/DATABASE_SCHEMA.md) | [SYSTEM_ARCHITECTURE.md](../../Documents/SYSTEM_ARCHITECTURE.md)

---

## Table of Contents
1. [Base URLs, Versioning & Conventions](#1-base-urls-versioning--conventions)
2. [Authentication, Rate Limiting & CORS](#2-authentication-rate-limiting--cors)
3. [Node.js API (`backend-node`) — 15 Route Modules](#3-nodejs-api-backend-node--15-route-modules)
4. [Python AI Service (`backend-python`) — 4 Endpoints](#4-python-ai-service-backend-python--4-endpoints)
5. [Known Validation Discrepancies](#5-known-validation-discrepancies)

---

## 1. Base URLs, Versioning & Conventions

- **Node.js API Base URL (Local):** `http://localhost:4000/api/v1` (root `/health` is also mounted)
- **Python AI Service Base URL (Local):** `http://localhost:8000`
- **API Version:** `v1` (`/api/v1/*`)
- **Standard Success Envelope (`backend-node`):**
  ```json
  {
    "success": true,
    "message": "Operation succeeded",
    "data": {},
    "meta": { "page": 1, "limit": 20, "total": 100 }
  }
  ```
- **Standard Error Envelope (`backend-node`):**
  ```json
  {
    "success": false,
    "message": "Human-readable error message",
    "error": {
      "code": "ERROR_CODE",
      "details": {}
    }
  }
  ```
- **Common Status Codes:** `200 OK`, `201 Created`, `400 Bad Request` / `422 Validation Error`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `429 Rate Limited`, `500 Internal Server Error`.

---

## 2. Authentication, Rate Limiting & CORS

- **Bearer JWT:** Protected Node.js routes require `Authorization: Bearer <accessToken>` (`authenticate` middleware).
- **Refresh Cookie:** `POST /api/v1/auth/login`, `/admin/login`, and `/refresh` set an `HttpOnly` refresh token cookie.
- **Role-Based Authorization (`authorize(...roles)`):**
  - Student routes accept `student`.
  - Admin routes accept `admin`, and where specified `super_admin` (see `/admin` and `/assessments` write routes).
- **Rate Limiting:** `authRateLimiter` applies `60` requests per `15` minutes per IP on `/api/v1/auth/*` (bypassed when `NODE_ENV=test`).
- **CORS:** Configured via `CORS_ORIGINS` (`credentials: true`, default `http://localhost:5173,http://localhost:5174`).
- **Internal AI Service Auth:** `backend-python` `/api/v1/*` routes require `X-Internal-Service-Key: <AI_SERVICE_INTERNAL_KEY>`.

---

## 3. Node.js API (`backend-node`) — 15 Route Modules

### 3.1 Health (`/health`)
| Method | Path | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` and `/api/v1/health` | Public | Returns service status, `NODE_ENV`, and MongoDB connection state (`health.controller.js`) |

### 3.2 Auth (`/api/v1/auth`, rate-limited)
| Method | Path | Auth / Role | Validation (`auth.validator.js`) | Purpose & DB Ops |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | `registerSchema`: `name` (2–100), `email`, `password` (8–128) | Creates `User`, `StudentProfile`, `RefreshToken`, `AuditLog` |
| `POST` | `/auth/login` | Public | `loginSchema`: `email`, `password` | Verifies `User`, checks `status !== 'suspended'`, issues JWT + refresh cookie |
| `POST` | `/auth/admin/register` | Public | `registerSchema` | Creates `Admin` record + `AuditLog` |
| `POST` | `/auth/admin/login` | Public | `loginSchema` | Verifies `Admin`, updates `lastLoginAt`, issues JWT + refresh cookie |
| `POST` | `/auth/refresh` | Refresh cookie / body | Token hash lookup | Rotates `RefreshToken` (`revokedAt`), issues new access + refresh token |
| `POST` | `/auth/logout` | Optional | Refresh token | Revokes `RefreshToken` and clears cookie |
| `POST` | `/auth/verify-email` | Public | `verifyEmailSchema`: `token` | Marks `User.emailVerified = true` |
| `POST` | `/auth/forgot-password` | Public | `forgotPasswordSchema`: `email` | Sets `passwordResetToken` + `passwordResetExpiresAt` |
| `POST` | `/auth/reset-password` | Public | `resetPasswordSchema`: `token`, `newPassword` (8–128) | Updates `User.passwordHash` and clears reset token |
| `GET` | `/auth/me` | Authenticated | — | Returns current `User` (+ `StudentProfile`) or `Admin` |
| `PATCH` | `/auth/change-password` | Authenticated | `changePasswordSchema`: `currentPassword`, `newPassword` | Verifies current password and updates `passwordHash` |

### 3.3 Users (`/api/v1/users`, authenticated)
| Method | Path | Auth | Validation (`users.validator.js`) | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/users/profile` | Authenticated | — | Reads `User` + `StudentProfile` |
| `PATCH` | `/users/profile` | Authenticated | `updateProfileSchema`: `name`, `college`, `course`, `currentYear` (1–5), `graduationYear` (2024–2035) | Updates `User` / `StudentProfile` |
| `PUT` | `/users/onboarding` | Authenticated | `onboardingSchema`: `college`, `course`, `currentYear`, `graduationYear` | Completes onboarding (`onboardingCompleted = true`) |

### 3.4 Skills (`/api/v1/skills`)
| Method | Path | Auth / Role | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/skills` | Public | Lists skills ordered by `displayOrder` (`skill.repository.js`) |
| `GET` | `/skills/:slug` | Public | Returns skill details by `slug` |
| `POST` | `/skills` | `admin` | Creates new `Skill` |
| `PATCH` | `/skills/:id` | `admin` | Updates `Skill` |

### 3.5 Topics (`/api/v1/topics`)
| Method | Path | Auth / Role | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/topics/skill/:skillId` | Public | Lists topics for `skillId` |
| `GET` | `/topics/:id` | Public | Returns single `Topic` |
| `POST` | `/topics` | `admin` | Creates `Topic` |
| `PATCH` | `/topics/:id` | `admin` | Updates `Topic` |

### 3.6 Questions (`/api/v1/questions`, authenticated)
| Method | Path | Auth / Role | Validation | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/questions/topic/:topicId` | Authenticated | — | Lists questions for `topicId` |
| `GET` | `/questions/:id` | Authenticated | — | Gets question by ID |
| `POST` | `/questions` | `admin` | `createQuestionSchema` | Creates `Question` |
| `PATCH` | `/questions/:id` | `admin` | — | Updates `Question` |
| `DELETE` | `/questions/:id` | `admin` | — | Deletes `Question` |

### 3.7 Assessments (`/api/v1/assessments`, authenticated)
| Method | Path | Auth / Role | Validation | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/assessments/skill/:skillId` | Authenticated | — | Lists assessments for `skillId` |
| `GET` | `/assessments/:id` | Authenticated | — | Gets assessment metadata |
| `GET` | `/assessments/:id/questions` | Authenticated | — | Returns **sanitized** questions (strips `isCorrect`, `expectedOutput`, `expectedFixCode`, hidden test cases) |
| `POST` | `/assessments` | `admin`, `super_admin` | `createAssessmentSchema` | Creates `Assessment` |
| `PATCH` | `/assessments/:id` | `admin`, `super_admin` | — | Updates `Assessment` |

### 3.8 Attempts (`/api/v1/attempts`, authenticated)
| Method | Path | Auth | Purpose & DB Operations |
| :--- | :--- | :--- | :--- |
| `POST` | `/attempts/assessment/:assessmentId/start` | Authenticated | Starts or resumes `AssessmentAttempt` with server-computed `expiresAt` |
| `GET` | `/attempts/assessment/:assessmentId/active` | Authenticated | Fetches active `in_progress` attempt |
| `PATCH` | `/attempts/:attemptId/answer` | Authenticated | Autosaves answer (`selectedOptionId`, `textResponse`, `codeResponse`, `isMarkedForReview`) |
| `POST` | `/attempts/:attemptId/submit` | Authenticated | Deterministically grades attempt, computes `topicBreakdown`, updates `UserSkillProgress`, triggers `aiService.api.js` |

### 3.9 Submissions (`/api/v1/submissions`, authenticated)
| Method | Path | Auth | External Dep | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/submissions` | Authenticated | Judge0 (`judge0.api.js`) | Persists `Submission` and executes code against Judge0 |
| `GET` | `/submissions/:id` | Authenticated | — | Returns `Submission` status, `stdout`, `stderr`, `testCaseResults` |

### 3.10 Results (`/api/v1/results`, authenticated)
| Method | Path | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/results/:attemptId` | Authenticated | Returns summary score, percentage, pass/fail, and `topicBreakdown` |
| `GET` | `/results/:attemptId/detailed` | Authenticated | Returns question-by-question responses, correct answers, and `AIFeedback` |

### 3.11 Improvement (`/api/v1/improvement`, authenticated)
| Method | Path | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/improvement/gaps` | Authenticated | Identifies weak topics from evaluated attempts |
| `GET` | `/improvement/roadmap` | Authenticated | Returns or generates `LearningRoadmap` tasks |
| `GET` | `/improvement/practice/:topicId` | Authenticated | Returns practice questions for `topicId` |
| `POST` | `/improvement/practice/submit` | Authenticated | Evaluates practice response and returns immediate explanation |

### 3.12 Analytics (`/api/v1/analytics`, authenticated)
| Method | Path | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/analytics/history` | Authenticated | Returns student's `AssessmentAttempt` history |
| `GET` | `/analytics/progress` | Authenticated | Returns all `UserSkillProgress` records for user |
| `GET` | `/analytics/progress/:skillId` | Authenticated | Returns `UserSkillProgress` for `skillId` |

### 3.13 Evidence (`/api/v1/evidence`, authenticated)
| Method | Path | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/evidence` | Authenticated | Lists student's `Evidence` items |
| `POST` | `/evidence` | Authenticated | Creates `Evidence` (`project` \| `certification` \| `link`) |
| `DELETE` | `/evidence/:id` | Authenticated | Deletes student's `Evidence` item |

### 3.14 Public Profiles & Credentials (`/api/v1/profiles`)
| Method | Path | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/profiles/credentials/my` | Authenticated | Lists current student's `Credential` records |
| `POST` | `/profiles/credentials/issue/:attemptId` | Authenticated | Issues `Credential` with unique `verificationCode` for a passed attempt |
| `GET` | `/profiles/verification/:credentialId` | Public | Verifies credential authenticity & revocation status |
| `GET` | `/profiles/report/:attemptId` | Public | Returns public attempt evidence report |
| `PUT` | `/profiles/me` | Authenticated | Creates or updates `PublicProfile` (`username`, `isPublic`, `headline`, `bio`) |
| `GET` | `/profiles/:username` | Public | Returns public profile, credentials, and verified evidence |

### 3.15 Admin (`/api/v1/admin`, authenticated admin)
| Method | Path | Query Params | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/admin/dashboard` | — | Platform KPIs (students, assessments, attempts, pass rates) |
| `GET` | `/admin/students` | `page`, `limit`, `search` | Paginated student list |
| `GET` | `/admin/students/:userId` | — | Detailed student profile & attempt history |
| `GET` | `/admin/attempts` | `page`, `limit` | Paginated platform attempt log |

---

## 4. Python AI Service (`backend-python`) — 4 Endpoints

| Method | Path | Headers | Request Schema | Response Schema |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/health` | None | — | `{ status, environment, provider }` |
| `POST` | `/api/v1/explanations` | `X-Internal-Service-Key` | `ExplanationRequest` (`questionPrompt`, `questionType`, `studentAnswer`, `expectedSummary`, `isCorrect`, `topicName`) | `ExplanationResponse` (`explanation`, `keyTakeaway`, `recommendedFocus`) |
| `POST` | `/api/v1/recommendations` | `X-Internal-Service-Key` | `RecommendationRequest` (`userId`, `weakTopics: [{ name, score }]`, `attemptSummary`) | `RecommendationResponse` (`recommendations: [{ topic, priority, action, resources }]`, `summary`) |
| `POST` | `/api/v1/learning-roadmap` | `X-Internal-Service-Key` | `RecommendationRequest` | `RecommendationResponse` |

---

## 5. Known Validation Discrepancies

- In `backend-node/src/validators/questions.validator.js`, `createQuestionSchema` currently validates `difficulty` against `['easy', 'medium', 'hard']`, whereas `Question.js` Mongoose schema uses `['beginner', 'intermediate', 'advanced']`. Admin question creation payloads must be aligned in a future code fix.
