# ProvePath — Development Status Report

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Truthful, evidence-based status report of all implemented, partially implemented, planned, and unverified components.
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [PROGRESS_TRACKER.md](../docs/development/PROGRESS_TRACKER.md) | [IMPLEMENTATION_ROADMAP.md](../docs/architecture/IMPLEMENTATION_ROADMAP.md) | [MVP_ROADMAP.md](MVP_ROADMAP.md)

---

## Table of Contents
1. [Executive Status Summary](#1-executive-status-summary)
2. [Module-by-Module Implementation Status](#2-module-by-module-implementation-status)
3. [Testing & Build Verification Evidence](#3-testing--build-verification-evidence)
4. [Known Discrepancies, Gaps & Technical Debt](#4-known-discrepancies-gaps--technical-debt)
5. [Immediate Next Priorities](#5-immediate-next-priorities)

---

## 1. Executive Status Summary

- **Current Stage:** MVP 1, MVP 2, MVP 3, Admin Console, and complete Database Initialization are **Completed** in local development.
- **Active Stack:** `pnpm` + Turborepo monorepo (`Frontend-user`, `Frontend-admin`, `backend-node`, `backend-python`, `packages/*`).

---

## 2. Module-by-Module Implementation Status

| Area | Status | Codebase Evidence |
| :--- | :--- | :--- |
| **Monorepo & Shared Packages** | **Completed** | `pnpm-workspace.yaml`, `turbo.json`, `packages/{contracts,theme,utils,validation}` |
| **Student Frontend (`Frontend-user`)** | **Completed** | 26+ routes in `Frontend-user/src/routes/AppRoutes.jsx`, `StudentLayout`, Light/Dark themes, Vite build passes |
| **Admin Frontend (`Frontend-admin`)** | **Completed** | 10 `/admin/*` routes in `Frontend-admin/src/routes/AppRoutes.jsx`, `AdminLayout`, Vite build passes |
| **Node.js Core API (`backend-node`)** | **Completed** | 15 Express route modules in `backend-node/src/routes/index.js`, JWT + refresh rotation, Zod validators, 21/21 tests pass |
| **Database & Seeding** | **Completed** | 29 Mongoose models in `backend-node/src/models/`, idempotent `seed-runner.js` + 12 seeders verified against MongoDB |
| **Python AI Service (`backend-python`)** | **Completed** | FastAPI app with `/health`, `/api/v1/explanations`, `/api/v1/recommendations`, `/api/v1/learning-roadmap`, `ProviderRouter` (Gemini/Groq/HF) |
| **Judge0 Code Execution** | **Partially Implemented** | `judge0.api.js` implemented; requires live `JUDGE0_API_KEY` in `.env` (returns explicit unconfigured status in dev without key) |
| **Cloudflare R2 & Razorpay** | **Partially Implemented** | Adapter modules (`r2.api.js`, `razorpay.api.js`) exist; live upload/checkout routes & webhooks are **Planned** |
| **Institution & Recruiter Portals** | **Planned** | `Institution.js` and `RecruiterProfile.js` models exist; dedicated routes and UI pages are **Not implemented** |
| **Automated E2E Browser Tests & CI/CD** | **Not Implemented** | No Playwright/Cypress suite or GitHub Actions workflows in repo |

---

## 3. Testing & Build Verification Evidence

| Check | Command | Observed Result |
| :--- | :--- | :--- |
| **Database Seeding & Idempotency** | `pnpm --filter provepath-backend-node run seed` (run twice) | Exit 0; second run reported `inserted: 0` across all 12 seeders (104 questions, 25 coding challenges, 40 resources, 14 categories, 20 topics, etc.) |
| **Node.js Backend Tests** | `pnpm -r --if-present run test` | **21/21 tests passed** (0 failed, 0 skipped) covering models, auth, RBAC, and controllers |
| **Frontend Production Builds** | `pnpm -r --if-present run build` | `Frontend-user` and `Frontend-admin` Vite builds both succeeded (`exit code 0`) |
| **Python AI Service Tests** | `cd backend-python; .\.venv\Scripts\python -m pytest` | Collects 4 tests in `tests/test_ai_routes.py` & `tests/test_health.py` (must be run from `backend-python/` directory) |

---

## 4. Known Discrepancies, Gaps & Technical Debt

1. **Question Difficulty Enum Mismatch:** `backend-node/src/validators/questions.validator.js` validates `difficulty` as `['easy', 'medium', 'hard']`, whereas `backend-node/src/models/Question.js` defines `['beginner', 'intermediate', 'advanced']`.
2. **In-Memory Rate Limiter:** `rateLimit.middleware.js` uses a process-local `Map`; multi-instance production deployments will need Redis-backed rate limiting.
3. **Pytest Working Directory:** Running `pytest` from the repository root fails with `ModuleNotFoundError: No module named 'app'` unless executed from `backend-python/` or with `PYTHONPATH=backend-python`.

---

## 5. Immediate Next Priorities

1. Align `questions.validator.js` difficulty enum with `Question.js` (`beginner | intermediate | advanced`).
2. Provision live `JUDGE0_API_KEY`, `R2_*`, and `RAZORPAY_*` credentials when moving to staging/production.
3. Add GitHub Actions CI workflow and Playwright E2E smoke tests.
