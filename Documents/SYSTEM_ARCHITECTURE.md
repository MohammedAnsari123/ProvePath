# System Architecture

## Components

1. **`Frontend-user` (React + Vite + JavaScript + Tailwind CSS)**
   - Student landing page, authentication, onboarding, dashboard, skills library, assessment engine (MCQ, output prediction, debugging, code editor), results, and AI improvement pages.
2. **`Frontend-admin` (React + Vite + JavaScript + Tailwind CSS)**
   - Separate administrative console for managing skills, topics, questions, test cases, assessments, and reviewing student attempts.
3. **`backend-node` (Node.js + Express.js + JavaScript + Mongoose)**
   - Owns authentication (JWT + bcrypt), role-based authorization (`student` / `admin`), business logic, deterministic scoring, MongoDB persistence, Judge0 orchestration, and calls to `backend-python`.
4. **`backend-python` (Python + FastAPI)**
   - Isolated AI microservice for prompt templates, configurable LLM providers (Gemini / Groq / Hugging Face), answer explanations, skill-gap analysis, and learning recommendations.

## Engineering & Security Rules

- **Deterministic Scoring:** `backend-node` grades MCQs, output predictions, debugging fixes, and Judge0 coding test cases deterministically. `backend-python` provides explanations and guidance only—never authoritative grades.
- **Sandboxed Code Execution:** Student-submitted code is never executed via `eval` or `child_process` on the Node/Python servers; coding challenges execute via Judge0.
- **Server-Only Secrets & Answers:** Correct answers and hidden test cases remain in MongoDB / `backend-node` until after assessment submission.
