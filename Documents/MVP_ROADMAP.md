# MVP Roadmap

## MVP 1: Core Skill Assessment (Completed)
- Student registration, login, forgot/reset password, onboarding, dashboard
- JavaScript skill & topic library, assessment details & instructions
- 4 question types: MCQ, Output Prediction, Debugging, Coding Challenge (Judge0)
- Deterministic backend scoring, overall report, topic breakdown, assessment history
- Admin dashboard & CRUD for skills, topics, questions, test cases, and assessments

## MVP 2: AI-Powered Improvement (Completed)
- AI-generated explanations & personalized feedback via `backend-python` (Gemini / Groq / Hugging Face fallback)
- Weak-topic identification, skill-gap analysis, 8-stage JS improvement roadmap, topic practice center & reassessment

## MVP 3: Verified Skill Profile (Completed)
- Public student skill profile URL (`/u/:username`)
- Verified assessment results, achievement definitions, credential issuance & verification (`/verification/:credentialId`), and project evidence

## Post-MVP Expansion (Ready in Schema & Seed Data)
- Multi-domain skill rollout across 14 seeded skill categories (Python, DSA, Web Dev, Databases, Cloud/DevOps, AI/ML, Cybersecurity, Embedded Systems, Communication, Business)
- Institution & Recruiter workflows (`Institution`, `RecruiterProfile` models)
- Subscription plans & Razorpay billing (`SubscriptionPlan`, `razorpay.api.js`)
