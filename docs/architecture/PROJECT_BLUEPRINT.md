# ProvePath — Project Blueprint

**Tagline:** Don't Just Claim Skills. Prove Them.  
**Category:** AI-Powered Student Skill Assessment & Career Readiness SaaS Platform  
**Core Workflow:** `ASSESS → UNDERSTAND → IMPROVE → REASSESS → DEMONSTRATE`

---

## 1. Active Monorepo Architecture

ProvePath is built as a **pnpm + Turborepo** monorepo keeping the **JavaScript MERN stack** (`Frontend-user`, `Frontend-admin`, `backend-node`) together with an isolated **Python FastAPI** AI microservice (`backend-python`) and shared workspace packages (`packages/*`).

```text
ProvePath/
├── Frontend-user/                     # Student React + Vite + Tailwind app (Port 5173, 26+ routes)
├── Frontend-admin/                    # Admin React + Vite + Tailwind app (Port 5174, 10 /admin/* routes)
├── backend-node/                      # Node.js + Express + Mongoose/MongoDB API (Port 4000, 14 modules, 29 models)
├── backend-python/                    # Python + FastAPI AI service (Port 8000, Gemini / Groq / HF)
├── packages/
│   ├── contracts/                     # Shared API contract constants (@provepath/contracts)
│   ├── theme/                         # Shared ProvePath design tokens (@provepath/theme)
│   ├── utils/                         # Shared pure utilities (@provepath/utils)
│   └── validation/                    # Shared Zod validation schemas (@provepath/validation)
├── docs/                              # Architecture, API, Database, Deployment & Progress docs
├── Documents/                         # High-level project, setup & roadmap docs
├── turbo.json
└── pnpm-workspace.yaml
```

---

## 2. Authority & Security Boundaries

- **Node.js API (`backend-node`):** Single source of truth for authentication (JWT access tokens + HTTP-only rotating refresh tokens), RBAC (`student`, `admin`, `super_admin`, `content_admin`, `assessment_manager`, `support_admin`), MongoDB persistence, deterministic scoring, credential issuance, and external integration orchestration.
- **Python AI Service (`backend-python`):** Isolated behind `X-Internal-Service-Key`. Handles answer explanations, skill-gap recommendations, and learning roadmaps using `ProviderRouter` (Gemini → Groq → Hugging Face fallback). Never modifies official scores.
- **Judge0 (`judge0.api.js`):** Executes untrusted student code in isolation — never `eval()` or local `child_process` on Node/Python servers.
- **Assessment Integrity:** Correct answers and hidden test cases remain server-side in MongoDB until after attempt submission (`GET /api/v1/assessments/:id/questions` returns sanitized questions).

---

## 3. Design System & Navigation Architecture

- **Brand Direction:** Premium SaaS / Career Intelligence with dual **Light + Dark** theme support.
  - Dark palette: `#101713` background, `#18251D` surface, `#B8F36B` accent, `#F3F5EF` text.
- **Two Purpose-Built Shells:**
  - **Student Workspace (`Frontend-user`):** Hybrid top navbar (breadcrumbs, global search, quick Start Assessment CTA, theme toggle, notifications, profile menu) + collapsible left sidebar grouped by `OVERVIEW`, `ASSESS & PROVE`, `UNDERSTAND & IMPROVE`, and `DEMONSTRATE`.
  - **Admin Console (`Frontend-admin`):** Information-dense operational shell under `/admin/*` for managing students, skills, topics, questions, assessments, attempt reports, and system settings.
