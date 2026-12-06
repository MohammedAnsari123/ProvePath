# ProvePath — Project Overview

- **Product:** AI-Powered Student Skill Assessment & Career Readiness SaaS Platform
- **Tagline:** *Don't Just Claim Skills. Prove Them.*
- **Target Audience:** College students (CS, IT, ECS, AI/DS) and software development learners, plus platform administrators, institutions, and recruiters.
- **Core Product Loop:** `Assess → Understand → Improve → Reassess → Demonstrate`
- **Initial Assessment Focus:** JavaScript (Fundamentals, Intermediate, and Advanced) spanning 20 topics, 100 MCQ/output-prediction/debugging questions, and 25 coding challenges, with 14 skill categories prepared for multi-domain expansion.
- **Technology Stack:**
  - **Monorepo:** `pnpm` workspaces + Turborepo (`packages/contracts`, `packages/theme`, `packages/utils`, `packages/validation`)
  - **Student Frontend (`Frontend-user`):** React + Vite + JavaScript + Tailwind CSS (26+ routes, light/dark themes)
  - **Admin Console (`Frontend-admin`):** React + Vite + JavaScript + Tailwind CSS (10 `/admin/*` routes)
  - **Core API (`backend-node`):** Node.js + Express.js + JavaScript + MongoDB (Mongoose, 29 models, 14 route modules)
  - **AI Microservice (`backend-python`):** Python + FastAPI with `ProviderRouter` fallback across Gemini, Groq, and Hugging Face
  - **Integrations:** Judge0 (sandboxed code execution), Cloudflare R2 (evidence storage), Razorpay (subscription verification)
