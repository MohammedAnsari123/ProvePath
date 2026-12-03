# ProvePath — Implementation Roadmap

## Phase 1: Project Foundation
- Configure monorepo (`pnpm-workspace.yaml`, `turbo.json`), TypeScript strict configs, and shared packages (`types`, `contracts`, `validation`, `utils`).
- Scaffold `apps/student`, `apps/admin`, `apps/api`, `apps/ai-service`, `.env.example` files, and root `README.md`.
- Verify workspace build and baseline tests.

## Phase 2: Database & Authentication
- Configure Neon PostgreSQL + Drizzle ORM (`drizzle.config.ts`) and normalized 27-table schema.
- Generate and run Drizzle migrations + development seed script.
- Implement JWT access tokens, HTTP-only refresh token cookies, `STUDENT` / `ADMIN` / `SUPER_ADMIN` RBAC, email verification, password reset, and audit logging.

## Phase 3: MVP 1 Frontend (`apps/student` — 14 Core Routes)
- `/`, `/register`, `/login`, `/onboarding`, `/dashboard`, `/assessments`, `/skills/:skillSlug`, `/assessments/:id/instructions`, `/assessments/:id/attempt`, `/assessments/:id/coding` (Monaco Editor), `/assessments/:id/result/:attemptId`, `/reports/:attemptId`, `/history`, `/profile`.

## Phase 4: MVP 1 Backend (`apps/api` — 14 Modules + Assessment Engine)
- Implement `routes → controller → service → repository → validation → types` across all 14 modules.
- Assessment lifecycle (`CREATED → PUBLISHED → AVAILABLE → IN_PROGRESS → SUBMITTED → EVALUATING → EVALUATED → RESULT_GENERATED`), server-authoritative timer, autosave, deterministic scoring, and Judge0 integration.

## Phase 5: MVP 2 (AI Improvement Platform — 7 Student Routes)
- `/improvement`, `/skill-gaps`, `/roadmap`, `/practice`, `/practice/:topicId`, `/progress`, `/reassess/:skillSlug`.
- Python FastAPI Gemini/Groq/Hugging Face provider abstraction with timeouts, retries, and fallback.

## Phase 6: MVP 3 (Verification & Career Readiness — 5 Student Routes)
- `/u/:username`, `/u/:username/assessments/:attemptId`, `/credentials`, `/evidence`, `/verification/:credentialId`.

## Phase 7: Admin Application (`apps/admin` — 10 Admin Routes)
- `/admin/login`, `/admin/dashboard`, `/admin/students`, `/admin/students/:id`, `/admin/skills`, `/admin/topics`, `/admin/questions`, `/admin/assessments`, `/admin/reports`, `/admin/settings`.

## Phase 8: Integrations & Production Readiness
- Cloudflare R2 file storage, Razorpay server-side payment verification, security audit, E2E workflow tests, Railway + Cloudflare Pages deployment docs.
