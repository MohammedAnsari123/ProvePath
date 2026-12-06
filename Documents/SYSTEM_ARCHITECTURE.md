# System Architecture

## Components

1. **`Frontend-user` (React + Vite + JavaScript + Tailwind CSS — Port 5173)**
   - Student landing page, authentication (`/login`, `/register`, `/forgot-password`), onboarding, dashboard, skills library, assessment engine (MCQ, output prediction, debugging, Monaco-style coding challenge), detailed reports, AI improvement hub, practice center, progress analytics, credentials, project evidence, and public shareable profiles (`/u/:username`, `/verification/:credentialId`).
2. **`Frontend-admin` (React + Vite + JavaScript + Tailwind CSS — Port 5174)**
   - Separate administrative console under `/admin/*` for student management, skill & topic taxonomy, question bank CRUD, assessment builder, attempt/audit monitoring, and system settings.
3. **`backend-node` (Node.js + Express.js + JavaScript + Mongoose — Port 4000)**
   - Owns authentication (JWT + bcrypt + HTTP-only refresh token rotation), role-based authorization (`student` vs `admin` / `super_admin` / specialized admin roles), deterministic scoring, MongoDB persistence across 29 Mongoose models, Judge0 orchestration, R2 evidence adapters, Razorpay adapters, and internal calls to `backend-python`.
4. **`backend-python` (Python + FastAPI — Port 8000)**
   - Isolated AI microservice with prompt templates (`app/prompts/`), Pydantic schemas (`app/schemas/`), and resilient multi-provider routing (`GeminiProvider`, `GroqProvider`, `HuggingFaceProvider` via `ProviderRouter`) for answer explanations, skill-gap analysis, and learning roadmaps.
5. **Shared Packages (`packages/`)**
   - `@provepath/contracts`, `@provepath/theme`, `@provepath/utils`, `@provepath/validation`.

## Request & Data Flows

- **Assessment Flow:** `Frontend-user` fetches sanitized questions → autosaves answers to `backend-node` (`PATCH /api/v1/attempts/:attemptId/answer`) → runs code via `POST /api/v1/submissions` (Judge0) → submits (`POST /api/v1/attempts/:attemptId/submit`) → `backend-node` computes deterministic score, updates `UserSkillProgress`, and requests AI explanations asynchronously/safely from `backend-python`.
- **Verification Flow:** Student issues a credential (`POST /api/v1/profiles/credentials/issue/:attemptId`) and attaches project evidence (`POST /api/v1/evidence`); recruiters/institutions verify publicly via `/u/:username` or `/verification/:credentialId`.

## Engineering & Security Rules

- **Deterministic Scoring:** `backend-node` grades MCQs, output predictions, debugging fixes, and Judge0 coding test cases deterministically. `backend-python` provides explanations and guidance only.
- **Sandboxed Code Execution:** Student-submitted code never executes via `eval` or `child_process` on ProvePath servers.
- **Server-Only Secrets & Answers:** Correct options (`isCorrect`), `expectedOutput`, `expectedFixCode`, and hidden test cases (`isHidden: true`) are stripped before sending assessment questions to students.
