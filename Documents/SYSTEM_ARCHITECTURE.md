# ProvePath — System Architecture

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** In-depth technical architecture covering all 4 runtime services, request lifecycles, authentication, Node-to-Python communication, data flow diagrams, and scalability roadmap.
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [PROJECT_BLUEPRINT.md](../docs/architecture/PROJECT_BLUEPRINT.md) | [API_SPECIFICATION.md](../docs/api/API_SPECIFICATION.md) | [DATABASE_SCHEMA.md](../docs/database/DATABASE_SCHEMA.md)

---

## Table of Contents
1. [Architecture Overview](#1-architecture-overview)
2. [Frontend Architecture (`Frontend-user` & `Frontend-admin`)](#2-frontend-architecture-frontend-user--frontend-admin)
3. [Node.js Backend Architecture (`backend-node`)](#3-nodejs-backend-architecture-backend-node)
4. [Python AI Service Architecture (`backend-python`)](#4-python-ai-service-architecture-backend-python)
5. [Database Architecture](#5-database-architecture)
6. [Authentication & Authorization Architecture](#6-authentication--authorization-architecture)
7. [Node-to-Python Service Communication](#7-node-to-python-service-communication)
8. [Core Data Flow Diagrams](#8-core-data-flow-diagrams)
9. [Current vs. Future Scalability](#9-current-vs-future-scalability)

---

## 1. Architecture Overview

ProvePath follows a **modular service-oriented monorepo architecture** separating user interfaces, transactional core API, AI inference, and untrusted code execution:

1. **`Frontend-user` (`:5173`)** — Student-facing SPA (React 19, Vite 6, React Router 7, Zustand 5, Axios, Tailwind CSS).
2. **`Frontend-admin` (`:5174`)** — Separate Admin Console SPA (React 19, Vite 6, React Router 7, Zustand 5, Axios, Tailwind CSS).
3. **`backend-node` (`:4000`)** — Authoritative Express 4 REST API + Mongoose 8 ODM.
4. **`backend-python` (`:8000`)** — Isolated FastAPI AI microservice.
5. **MongoDB (`:27017` local / Atlas in prod)** — Document database housing 29 collections.
6. **External Services** — Judge0 (code execution), Gemini/Groq/Hugging Face (LLMs), Cloudflare R2 (storage adapter), Razorpay (payment adapter).

---

## 2. Frontend Architecture (`Frontend-user` & `Frontend-admin`)

### `Frontend-user`
- **Entry & Routing:** `src/main.jsx` → `src/App.jsx` → `src/routes/AppRoutes.jsx` (26+ student & public routes).
- **Navigation & Layouts:** `StudentLayout.jsx`, `StudentNavbar.jsx`, `StudentSidebar.jsx`, `MobileDrawer.jsx`, `BottomNavigation.jsx`, `Breadcrumbs.jsx`, `GlobalSearch.jsx`, `NotificationCenter.jsx`, `UserProfileMenu.jsx`.
- **State & Auth:** `src/store/authStore.js` (Zustand), `src/contexts/AuthContext.jsx`, `src/hooks/useAuth.js`.
- **API Layer:** `src/services/apiClient.js` (Axios instance configured with `VITE_API_URL`, Bearer token injection, and refresh/401 handling) + domain services (`auth`, `user`, `assessment`, `improvement`, `report`, `credential`).
- **Theme:** Light and Dark themes styled via Tailwind CSS + `@provepath/theme` tokens.

### `Frontend-admin`
- **Entry & Routing:** `src/main.jsx` → `src/App.jsx` → `src/routes/AppRoutes.jsx` (10 `/admin/*` routes).
- **Navigation & Layouts:** `AdminLayout.jsx`, `AdminNavbar.jsx`, `AdminSidebar.jsx`, `CommandPalette.jsx`, `SystemHealthBadge.jsx`, `AdminProfileMenu.jsx`, `DataTable.jsx`, `StatCard.jsx`.
- **State & API Layer:** `src/store/adminAuthStore.js` (Zustand), `src/services/apiClient.js`, `src/services/admin.service.js`.

---

## 3. Node.js Backend Architecture (`backend-node`)

### Request Lifecycle
```text
Incoming HTTP Request
  → helmet() (security headers)
  → cors(corsOptions) (strict CORS_ORIGINS allowlist + credentials: true)
  → express.json({ limit: '1mb' })
  → requestLogger
  → /health OR /api/v1/<module>
      → [authRateLimiter on /auth/*]
      → [authenticate (JWT verify -> req.user)]
      → [authorize(...roles)]
      → [validateBody(zodSchema)]
      → Controller (controllers/*.controller.js)
      → Service (services/*.service.js) + Repository (repositories/*.repository.js)
      → Mongoose Models (models/*.js) / External Adapters (apis/*.api.js)
      → Standard Envelope (utils/response.js)
  → notFoundHandler (404) / errorHandler (500)
```

- **External Adapters (`src/apis/`):**
  - `aiService.api.js`: Calls `backend-python` `/api/v1/explanations` with `X-Internal-Service-Key`.
  - `judge0.api.js`: Calls `JUDGE0_API_URL/submissions?base64_encoded=false&wait=true`; returns explicit unconfigured object in non-production when `JUDGE0_API_KEY` is empty.
  - `r2.api.js`: Checks `R2_*` env vars and generates upload metadata (adapter-level).
  - `razorpay.api.js`: Verifies Razorpay HMAC-SHA256 signatures (adapter-level).

---

## 4. Python AI Service Architecture (`backend-python`)

- **App Entry:** `app/main.py` configures logging and mounts `health`, `explanations`, and `recommendations` routers.
- **Configuration & Security:** `app/core/config.py` (`pydantic-settings` reading `.env`) and `app/core/security.py` (`verify_internal_key` checking `X-Internal-Service-Key`).
- **Provider Abstraction (`app/providers/`):**
  - `BaseLLMProvider` (`base.py`)
  - `GeminiProvider` (`gemini.py`)
  - `GroqProvider` (`groq.py`)
  - `HuggingFaceProvider` (`huggingface.py`)
  - `ProviderRouter` (`router.py`): Iterates configured providers in order (`Gemini` → `Groq` → `HuggingFace`), skipping providers without API keys and catching runtime errors to fall back seamlessly.
- **Prompts & Schemas:** `app/prompts/answer_evaluation.txt`, `app/prompts/learning_roadmap.txt`, `app/schemas/explanation.py`, `app/schemas/recommendation.py`.
- **Important Note:** RAG, PDF parsing, embeddings, and vector databases are **Not implemented**; AI responses use direct prompt templates and structured Pydantic output.

---

## 5. Database Architecture

ProvePath uses **MongoDB** via **Mongoose** (`29` models in `backend-node/src/models/`).
- Relationships use `mongoose.Schema.Types.ObjectId` with `ref` metadata (application-level references, not SQL-enforced foreign keys).
- Embedded subdocuments are used where tight ownership and atomic reads matter (`Question.options`, `Question.testCases`, `AssessmentAttempt.answers`, `AssessmentAttempt.topicBreakdown`, `Submission.testCaseResults`, `RoadmapTemplate.stages`, `LearningRoadmap.tasks`).

---

## 6. Authentication & Authorization Architecture

```mermaid
sequenceDiagram
  actor C as Client (Student or Admin)
  participant API as backend-node /api/v1/auth
  participant DB as MongoDB (User / Admin / RefreshToken)

  C->>API: POST /login (or /admin/login)
  API->>DB: Lookup User or Admin by email
  API->>API: bcrypt.compare(password, passwordHash)
  API->>DB: Store hashed refresh token in RefreshToken
  API-->>C: 200 { accessToken (JWT), user } + Set-Cookie (HttpOnly refreshToken)
  C->>API: Protected Request (Authorization: Bearer <accessToken>)
  API->>API: jwt.verify(token, JWT_SECRET) -> req.user
  API->>API: authorize(...roles) check
  opt Token Expired
    C->>API: POST /refresh (with HttpOnly cookie)
    API->>DB: Verify & revoke old RefreshToken, issue new pair
    API-->>C: 200 { accessToken } + rotated Set-Cookie
  end
```

---

## 7. Node-to-Python Service Communication

- **Transport:** HTTP JSON over internal/private network (`AI_SERVICE_URL`, default `http://127.0.0.1:8000`).
- **Authentication Header:** `X-Internal-Service-Key: <AI_SERVICE_INTERNAL_KEY>`.
- **Example Payload (`POST /api/v1/explanations`):**
  ```json
  {
    "questionPrompt": "What does typeof null evaluate to in JavaScript?",
    "questionType": "mcq",
    "studentAnswer": "null",
    "expectedSummary": "object",
    "isCorrect": false,
    "topicName": "Variables & Data Types"
  }
  ```
- **Response (`ExplanationResponse`):**
  ```json
  {
    "explanation": "...",
    "keyTakeaway": "...",
    "recommendedFocus": "..."
  }
  ```

---

## 8. Core Data Flow Diagrams

### Assessment & Evaluation Flow
```mermaid
flowchart LR
  A[Start Attempt] --> B[Fetch Sanitized Questions]
  B --> C[Autosave Answers]
  C --> D{Coding Question?}
  D -->|Yes| E[POST /submissions -> Judge0]
  E --> C
  D -->|No| F[POST /attempts/:id/submit]
  F --> G[Deterministic Grading in backend-node]
  G --> H[Update UserSkillProgress]
  H --> I[Request AI Explanations -> backend-python]
  I --> J[Detailed Report /results/:id/detailed]
```

### Verification & Public Profile Flow
```mermaid
flowchart LR
  P[Passed AssessmentAttempt] --> I[POST /profiles/credentials/issue/:attemptId]
  I --> C[(Credential + verificationCode)]
  E[Add Project Evidence] --> EV[(Evidence)]
  C --> PUB[Public Profile /u/:username & /verification/:credentialId]
  EV --> PUB
```

---

## 9. Current vs. Future Scalability

| Dimension | Current Implementation | Future Scalability Path |
| :--- | :--- | :--- |
| **Rate Limiting** | In-memory `Map` in `rateLimit.middleware.js` | Redis-backed distributed rate limiter |
| **Caching** | Direct MongoDB queries | Redis cache for `/skills`, `/topics`, and public profiles |
| **AI & Grading** | Synchronous HTTP calls inside request lifecycle | Async job queue (BullMQ / Redis) for batch AI explanations |
| **Database** | Single MongoDB instance / Atlas cluster | Atlas read replicas, compound indexes, archived attempt cold storage |
| **Compute** | Single `backend-node` & `backend-python` processes | Horizontal auto-scaling behind Railway load balancer |
