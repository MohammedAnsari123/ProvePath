# ProvePath — Engineering Implementation Roadmap

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Engineering implementation phases, technical sequence, dependencies, modules involved, acceptance criteria, and roadmap timeline.
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [MVP_ROADMAP.md](../../Documents/MVP_ROADMAP.md) | [DEVELOPMENT_STATUS.md](../../Documents/DEVELOPMENT_STATUS.md) | [PROGRESS_TRACKER.md](../development/PROGRESS_TRACKER.md)

---

## Table of Contents
1. [Engineering Timeline (Mermaid Gantt)](#1-engineering-timeline-mermaid-gantt)
2. [Completed Phases (Phases 1–8)](#2-completed-phases-phases-18)
3. [Future Expansion Phases (Phase 9+)](#3-future-expansion-phases-phase-9)

---

## 1. Engineering Timeline (Mermaid Gantt)

```mermaid
gantt
  title ProvePath Engineering Implementation Roadmap
  dateFormat  YYYY-MM-DD
  section Completed Foundation & MVPs
  Phase 1 - Monorepo & Shared Packages       :done, p1, 2026-11-25, 2d
  Phase 2 - Database & Auth (29 Models)       :done, p2, after p1, 3d
  Phase 3 - MVP 1 Student Frontend            :done, p3, after p2, 3d
  Phase 4 - MVP 1 Backend & Judge0            :done, p4, after p2, 3d
  Phase 5 - MVP 2 AI Improvement & FastAPI    :done, p5, after p4, 3d
  Phase 6 - MVP 3 Verification & Profiles     :done, p6, after p5, 2d
  Phase 7 - Admin Console (10 Routes)         :done, p7, after p4, 2d
  Phase 8 - DB Seed & Production Readiness    :done, p8, after p6, 2d
  section Future Work
  Phase 9 - E2E Tests, R2/Razorpay & CI/CD    :active, p9, after p8, 7d
  Phase 10 - Multi-Domain & Portals           :p10, after p9, 14d
```

---

## 2. Completed Phases (Phases 1–8)

| Phase | Objective | Key Modules / Files | Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 1: Foundation** | Monorepo & shared packages | `pnpm-workspace.yaml`, `turbo.json`, `packages/{contracts,theme,utils,validation}` | Workspace builds and resolves shared packages | **Completed** |
| **Phase 2: Database & Auth** | Mongoose models, JWT + refresh rotation, RBAC | `backend-node/src/models/*` (29 models), `auth.service.js`, `auth.middleware.js` | Student & Admin auth, refresh rotation, and RBAC verified by tests | **Completed** |
| **Phase 3: MVP 1 Frontend** | Core student UI & assessment flow | `Frontend-user/src/pages/{auth,onboarding,dashboard,assessments,reports,skills,profile}/*` | All core student routes render and build via Vite | **Completed** |
| **Phase 4: MVP 1 Backend** | Assessment engine, scoring, Judge0 | `assessments.*`, `attempts.*`, `submissions.*`, `results.*`, `judge0.api.js` | Sanitized questions, autosave, deterministic grading | **Completed** |
| **Phase 5: MVP 2 AI Improvement** | Skill gaps, roadmap, practice, FastAPI | `backend-python/app/*`, `improvement.*`, `analytics.*` | Gemini/Groq/HF fallback router + practice feedback | **Completed** |
| **Phase 6: MVP 3 Verification** | Credentials, evidence, public profiles | `publicProfiles.*`, `evidence.*`, `Credential`, `PublicProfile` | Credential issuance & public `/verification/:credentialId` | **Completed** |
| **Phase 7: Admin Console** | 10-route admin operations UI | `Frontend-admin/src/pages/*`, `admin.*` | Admin dashboard, student directory, taxonomy & attempt logs | **Completed** |
| **Phase 8: DB Init & Readiness** | Full seed data, adapters, test/build verification | `backend-node/src/database/*`, `r2.api.js`, `razorpay.api.js` | Idempotent seed (`inserted: 0` on rerun), 21/21 Node tests, Vite builds | **Completed** |

---

## 3. Future Expansion Phases (Phase 9+)

- **Phase 9 (Hardening & Live Integrations — Planned):**
  - Align `questions.validator.js` difficulty enum (`easy/medium/hard` → `beginner/intermediate/advanced`).
  - Wire full Cloudflare R2 presigned upload routes and Razorpay checkout/webhook routes using `r2.api.js` and `razorpay.api.js`.
  - Add automated E2E browser tests (Playwright) and GitHub Actions CI/CD.
- **Phase 10 (Multi-Domain & Partner Portals — Planned):**
  - Seed assessments and questions for the remaining 13 `SkillCategory` domains.
  - Build Institution and Recruiter portal routes backed by `Institution` and `RecruiterProfile` models.
