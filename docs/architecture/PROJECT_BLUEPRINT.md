# ProvePath — Project Blueprint

**Tagline:** Don't Just Claim Skills. Prove Them.  
**Category:** AI-Powered Student Skill Assessment & Career Readiness SaaS Platform  
**Core Workflow:** `ASSESS → UNDERSTAND → IMPROVE → REASSESS → DEMONSTRATE`

---

## 1. Existing Workspace Inspection & Architectural Conflicts

### Existing Implementation Found
- `Frontend-user/` — React + Vite + JavaScript + Tailwind CSS (14 MVP1 pages, Zustand, Axios, passing SSR route tests & Vite build)
- `Frontend-admin/` — React + Vite + JavaScript + Tailwind CSS (10 admin pages, Zustand, Axios, passing SSR route tests & Vite build)
- `backend-node/` — Node.js + Express + JavaScript + Mongoose/MongoDB (14 route/controller/service modules, Zod validation, JWT auth, separate `User` and `Admin` schemas, passing 8/8 tests)
- `backend-python/` — Python + FastAPI (`health.py`, `explanations.py`, `recommendations.py`, Gemini provider, passing 4/4 pytest tests)
- `Documents/` — 7 existing markdown documents
- `UI stitch_provepath_saas_platform_design_system/` — UI design system & HTML screen references

### Confirmed Decision
- **Active Stack:** Keep and expand the existing **JavaScript + MongoDB (MERN)** codebase (`Frontend-user`, `Frontend-admin`, `backend-node`, `backend-python`) with **pnpm workspaces + Turborepo** and shared JS packages (`packages/contracts`, `packages/validation`, `packages/utils`), expanding to all **26 student routes** and **10 admin routes**.
- **Missing Credentials (`.env`):** No live credentials are configured for MongoDB Atlas, Judge0 (`JUDGE0_API_KEY`), Cloudflare R2, Razorpay, Gemini, Groq, or Hugging Face. Local MongoDB + mock/development adapters are used until credentials are provided.

---

## 2. Target Monorepo Architecture (Master Prompt)

```text
provepath/
├── apps/
│   ├── student/          # React + Vite + TypeScript + Tailwind + shadcn/ui (26 routes)
│   ├── admin/            # React + Vite + TypeScript + Tailwind + shadcn/ui (10 routes)
│   ├── api/              # Node.js + Express + TypeScript + Drizzle ORM (14 modules)
│   └── ai-service/       # Python + FastAPI + Gemini/Groq/HF (3 modules, 4 endpoints)
├── packages/
│   ├── types/            # Shared TypeScript interfaces & DTOs
│   ├── contracts/        # Shared API contracts & route constants
│   ├── validation/       # Shared Zod validation schemas
│   └── utils/            # Shared pure utilities
├── docs/                 # Architecture, API, Database & Progress documentation
├── turbo.json
└── pnpm-workspace.yaml
```

### Authority & Security Boundaries
- **Node.js API (`apps/api`)** is the single source of truth for auth, RBAC (`STUDENT`, `ADMIN`, `SUPER_ADMIN`), Drizzle DB writes, deterministic scoring, and Razorpay verification.
- **Python AI Service (`apps/ai-service`)** handles AI explanations, skill-gap recommendations, and learning roadmaps only. It never overwrites official scores.
- **Judge0** executes untrusted student code in isolation — never `eval()` or local `child_process`.
