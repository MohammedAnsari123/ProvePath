# ProvePath — Master Technical & Functional Blueprint

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Central technical and functional blueprint covering architecture, module dependency matrix, security boundaries, deployment topology, and scalability strategy.
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [PROJECT_OVERVIEW.md](../../Documents/PROJECT_OVERVIEW.md) | [SYSTEM_ARCHITECTURE.md](../../Documents/SYSTEM_ARCHITECTURE.md) | [API_SPECIFICATION.md](../api/API_SPECIFICATION.md) | [DATABASE_SCHEMA.md](../database/DATABASE_SCHEMA.md)

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [Monorepo & Application Topology](#2-monorepo--application-topology)
3. [Component & System Interaction Diagrams](#3-component--system-interaction-diagrams)
4. [Complete Module Dependency Matrix](#4-complete-module-dependency-matrix)
5. [Frontend, Backend, AI & Auth Architecture](#5-frontend-backend-ai--auth-architecture)
6. [Security & Authority Boundaries](#6-security--authority-boundaries)
7. [Infrastructure, Testing & Scalability Strategy](#7-infrastructure-testing--scalability-strategy)

---

## 1. Executive Summary

ProvePath is a multi-service SaaS platform organized as a **pnpm + Turborepo** monorepo. It separates:
- **`Frontend-user`** (React 19 + Vite 6 + Tailwind CSS, port `5173`): Student assessment, learning, analytics, and verification workspace (`26+` routes).
- **`Frontend-admin`** (React 19 + Vite 6 + Tailwind CSS, port `5174`): Dedicated administrative console (`10` `/admin/*` routes).
- **`backend-node`** (Node.js + Express 4 + Mongoose 8, port `4000`): Authoritative REST API (`15` route modules, `29` MongoDB models).
- **`backend-python`** (Python + FastAPI + Pydantic v2, port `8000`): Isolated AI microservice for explanations and recommendations (`GeminiProvider` → `GroqProvider` → `HuggingFaceProvider`).
- **`packages/*`**: Shared workspace libraries (`@provepath/contracts`, `@provepath/theme`, `@provepath/utils`, `@provepath/validation`).

---

## 2. Monorepo & Application Topology

```text
ProvePath/
├── Frontend-user/              # Student app (React, Vite, Zustand, Axios, Tailwind)
├── Frontend-admin/             # Admin console (React, Vite, Zustand, Axios, Tailwind)
├── backend-node/               # Express API + Mongoose + Seeders + Node tests
├── backend-python/             # FastAPI AI microservice + Pytest
├── packages/
│   ├── contracts/              # Shared API contract constants
│   ├── theme/                  # Shared Light/Dark design tokens
│   ├── utils/                  # Shared pure helpers
│   └── validation/             # Shared Zod schemas
├── docs/                       # Technical specs (api, architecture, database, deployment, development)
├── Documents/                  # Product, setup, status & developer guides
├── package.json                # Turborepo scripts (dev, build, test)
├── pnpm-workspace.yaml
└── turbo.json
```

---

## 3. Component & System Interaction Diagrams

### Component Architecture
```mermaid
flowchart TB
  subgraph Clients
    SU[Frontend-user :5173]
    AD[Frontend-admin :5174]
  end

  subgraph CoreAPI [backend-node :4000]
    MW[Helmet / CORS / RateLimit / Auth / Zod]
    RT[15 Express Route Modules]
    SV[Services & Deterministic Scoring]
    RP[Repositories & Mongoose Models]
    ADPT[External Adapters]
  end

  subgraph AIService [backend-python :8000]
    PYRT[FastAPI Routers]
    PR[ProviderRouter]
  end

  MDB[(MongoDB :27017)]
  J0[Judge0 API]
  R2[Cloudflare R2]
  RZ[Razorpay]
  LLM[Gemini / Groq / Hugging Face]

  SU --> MW
  AD --> MW
  MW --> RT --> SV --> RP --> MDB
  SV --> ADPT
  ADPT -->|X-Internal-Service-Key| PYRT --> PR --> LLM
  ADPT --> J0
  ADPT --> R2
  ADPT --> RZ
```

### End-to-End Request Interaction
```mermaid
sequenceDiagram
  actor User as Student / Admin
  participant FE as Frontend (User / Admin)
  participant API as backend-node (:4000)
  participant DB as MongoDB
  participant AI as backend-python (:8000)
  participant EXT as Judge0 / LLM

  User->>FE: Interact with UI
  FE->>API: HTTPS + Bearer JWT (or refresh cookie)
  API->>DB: Mongoose query / write
  DB-->>API: Documents
  opt Code Submission
    API->>EXT: POST /submissions (Judge0)
    EXT-->>API: stdout / stderr / status
  end
  opt AI Explanation or Roadmap
    API->>AI: POST /api/v1/explanations (X-Internal-Service-Key)
    AI->>EXT: Gemini -> Groq -> HuggingFace fallback
    EXT-->>AI: Generated text
    AI-->>API: Structured Pydantic JSON
  end
  API-->>FE: Standard JSON envelope { success, message, data }
```

---

## 4. Complete Module Dependency Matrix

| Module | Purpose | Frontend Location | Backend Route (`/api/v1/...`) | Controller & Service | Primary Models | External / AI Deps | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Health** | Service & DB readiness | `SystemHealthBadge.jsx` | `/health` | `health.controller.js` | Mongoose connection | None | Implemented |
| **Auth** | Register, login, refresh rotation, logout, reset | `LoginPage`, `RegisterPage`, `ForgotPasswordPage`, `AdminLoginPage` | `/auth` | `auth.controller.js`, `auth.service.js` | `User`, `Admin`, `StudentProfile`, `RefreshToken`, `AuditLog` | `bcryptjs`, `jsonwebtoken` | Implemented |
| **Users** | Student profile & onboarding | `OnboardingPage`, `ProfilePage`, `SettingsPage` | `/users` | `users.controller.js`, `users.service.js` | `User`, `StudentProfile` | None | Implemented |
| **Skills** | Skill catalog & taxonomy | `AssessmentsPage`, `SkillDetailsPage`, `SkillsPage` (admin) | `/skills` | `skills.controller.js`, `skills.service.js`, `skill.repository.js` | `Skill`, `SkillCategory` | None | Implemented |
| **Topics** | Per-skill topic library | `SkillDetailsPage`, `TopicsPage` (admin) | `/topics` | `topics.controller.js`, `topics.service.js` | `Topic`, `Skill` | None | Implemented |
| **Questions** | Question bank CRUD | `QuestionBankPage` (admin) | `/questions` | `questions.controller.js`, `questions.service.js` | `Question`, `Topic` | None | Implemented |
| **Assessments** | Assessment metadata & sanitized questions | `AssessmentInstructionsPage`, `AssessmentsManagementPage` | `/assessments` | `assessments.controller.js`, `assessments.service.js`, `assessment.repository.js` | `Assessment`, `Question`, `Skill` | None | Implemented |
| **Attempts** | Start, resume, autosave, submit & grade | `AssessmentAttemptPage`, `ReassessPage` | `/attempts` | `attempts.controller.js`, `attempts.service.js`, `attempt.repository.js` | `AssessmentAttempt`, `Assessment`, `Question`, `UserSkillProgress` | Triggers `aiService.api.js` | Implemented |
| **Submissions** | Sandboxed code execution | `CodingChallengePage` | `/submissions` | `submissions.controller.js`, `submissions.service.js`, `submission.repository.js` | `Submission`, `AssessmentAttempt`, `Question` | `judge0.api.js` | Implemented |
| **Results** | Summary & detailed topic/question reports | `AssessmentResultPage`, `DetailedReportPage` | `/results` | `results.controller.js`, `results.service.js` | `AssessmentAttempt`, `AIFeedback`, `Question`, `Topic` | Reads `AIFeedback` | Implemented |
| **Improvement** | Skill gaps, roadmap, topic practice | `ImprovementPage`, `SkillGapsPage`, `RoadmapPage`, `PracticeCenterPage`, `PracticeTopicPage` | `/improvement` | `improvement.controller.js`, `improvement.service.js` | `AssessmentAttempt`, `LearningRoadmap`, `AIRecommendation`, `Question` | `aiService.api.js` | Implemented |
| **Analytics** | Attempt history & skill growth | `DashboardPage`, `AssessmentHistoryPage`, `ProgressAnalyticsPage` | `/analytics` | `analytics.controller.js`, `analytics.service.js` | `AssessmentAttempt`, `UserSkillProgress` | None | Implemented |
| **Evidence** | Project & certification links | `EvidencePage` | `/evidence` | `evidence.controller.js`, `evidence.service.js` | `Evidence` | `r2.api.js` (adapter only) | Implemented (R2 adapter partial) |
| **Public Profiles & Credentials** | Public `/u/:username`, credential issuance & verification | `PublicProfilePage`, `PublicAttemptEvidencePage`, `CredentialsPage`, `CredentialVerificationPage` | `/profiles` | `publicProfiles.controller.js`, `publicProfiles.service.js` | `PublicProfile`, `Credential`, `AssessmentAttempt`, `Evidence` | None | Implemented |
| **Admin** | Admin dashboard, students, attempts | `AdminDashboardPage`, `StudentsPage`, `StudentDetailsPage`, `ReportsPage`, `AdminSettingsPage` | `/admin` | `admin.controller.js`, `admin.service.js` | `User`, `Admin`, `StudentProfile`, `AssessmentAttempt`, `AuditLog` | None | Implemented |

---

## 5. Frontend, Backend, AI & Auth Architecture

- **Frontend Dual-Shell Design:** Both apps share ProvePath's Light/Dark design tokens (`#101713` dark background, `#18251D` surface, `#B8F36B` accent, `#F3F5EF` text) while keeping Student (`StudentLayout`: `OVERVIEW`, `ASSESS & PROVE`, `UNDERSTAND & IMPROVE`, `DEMONSTRATE`) and Admin (`AdminLayout`: `AdminNavbar`, `AdminSidebar`, `CommandPalette`, `DataTable`) information architectures cleanly separated.
- **Backend Layered Pattern:** `routes` → `middleware` (`authenticate`, `authorize`, `validateBody`, `authRateLimiter`) → `controllers` → `services` → `repositories` / `models`.
- **Auth & RBAC:** Separate `User` (`student`) and `Admin` (`admin`, `super_admin`, `content_admin`, `assessment_manager`, `support_admin`) collections. Short-lived Bearer JWTs paired with HTTP-only rotating refresh tokens stored as hashes in `RefreshToken`.
- **AI Microservice:** FastAPI exposes `/health`, `/api/v1/explanations`, `/api/v1/recommendations`, and `/api/v1/learning-roadmap`. `ProviderRouter` attempts Gemini, then Groq, then Hugging Face.

---

## 6. Security & Authority Boundaries

1. **Deterministic Scoring:** Only `backend-node` (`attempts.service.js`) calculates grades and pass/fail status.
2. **Sanitized Delivery:** `GET /api/v1/assessments/:id/questions` strips `isCorrect`, `expectedOutput`, `expectedFixCode`, and hidden test cases (`isHidden: true`).
3. **Internal Service Key:** `backend-python` rejects requests without a matching `X-Internal-Service-Key`.
4. **Code Sandboxing:** Student code is never evaluated in Node or Python; it is forwarded to Judge0.
5. **Security Headers & Limits:** `helmet()`, strict `CORS_ORIGINS`, `express.json({ limit: '1mb' })`, and `authRateLimiter` (60 requests / 15 min on `/api/v1/auth/*`).

---

## 7. Infrastructure, Testing & Scalability Strategy

- **Deployment Topology:** Railway (`backend-node`, `backend-python`), MongoDB Atlas (database), Cloudflare Pages (`Frontend-user`, `Frontend-admin`), Cloudflare R2 (evidence storage), Judge0 RapidAPI, Razorpay.
- **Testing:** `backend-node` uses `node --test tests/*.test.js` (`21` tests); `backend-python` uses `pytest`; `Frontend-user` and `Frontend-admin` verify builds via `vite build`. Automated E2E browser tests are **Planned**.
- **Scalability Path:** Add Redis for rate-limiting & public catalog caching, move AI explanation generation to a background worker queue, and scale `backend-node` and `backend-python` horizontally behind Railway replicas.
