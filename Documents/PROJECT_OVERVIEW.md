# ProvePath — Project Overview & Product Requirements

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Authoritative product vision, problem statement, user personas, functional/non-functional requirements, business logic, and product limitations.
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [README.md](../Readme.md) | [PROJECT_BLUEPRINT.md](../docs/architecture/PROJECT_BLUEPRINT.md) | [MVP_ROADMAP.md](MVP_ROADMAP.md) | [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md)

---

## Table of Contents
1. [Product Introduction](#1-product-introduction)
2. [Problem Statement](#2-problem-statement)
3. [Product Solution & Core Workflow](#3-product-solution--core-workflow)
4. [User Personas](#4-user-personas)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Core Business Logic](#7-core-business-logic)
8. [Product Limitations & Future Opportunities](#8-product-limitations--future-opportunities)

---

## 1. Product Introduction

ProvePath is an AI-powered student skill assessment and career-readiness SaaS platform built for college students (CS, IT, Computer Engineering, ECS, AI/DS) and software development learners. Unlike passive video/course platforms or isolated coding judges, ProvePath connects **objective multi-format skill assessment**, **AI-assisted topic diagnosis**, **structured improvement**, **longitudinal reassessment**, and **verifiable skill proof** in one platform.

The initial production-ready assessment domain is **JavaScript** (Fundamentals, Intermediate, and Advanced across 20 topics, 100 MCQ/output-prediction/debugging questions, and 25 coding challenges), while the taxonomy supports **14 skill categories** for multi-domain expansion.

---

## 2. Problem Statement

### Student-Side Challenges
- **Unverified Resume Claims:** Students list skills like JavaScript or React without objective evidence of depth.
- **No Holistic Measurement:** Multiple-choice quizzes alone miss debugging and practical coding ability; pure coding judges miss conceptual understanding.
- **Blind Spots After Testing:** Standard tests output a single percentage without explaining *why* an answer failed or *what* to study next.
- **Fragmented Improvement:** Students struggle to turn weak areas into a structured, topic-by-topic learning plan.
- **Weak Proof for Hiring:** Screenshots or self-written descriptions carry low trust with recruiters and institutions.

### Employer & Institution Challenges
- High screening overhead due to inflated self-reported skills.
- Lack of standardized, topic-level competency breakdowns and verifiable assessment links.

---

## 3. Product Solution & Core Workflow

ProvePath implements a 5-stage continuous loop:

```text
ASSESS  →  UNDERSTAND  →  IMPROVE  →  REASSESS  →  DEMONSTRATE
```

1. **ASSESS:** Students select a skill (e.g., JavaScript), review instructions, and take a timed assessment combining MCQs, Output Prediction, Debugging, and Coding Challenges with autosave.
2. **UNDERSTAND:** `backend-node` computes a deterministic score and per-topic breakdown (`topicBreakdown`), while `backend-python` generates question-level explanations (`AIFeedback`) and key takeaways.
3. **IMPROVE:** Students inspect prioritized skill gaps (`/skill-gaps`), follow an 8-stage learning roadmap (`/roadmap`), study curated free resources, and practice weak topics (`/practice/:topicId`) with immediate feedback.
4. **REASSESS:** Students retake assessments (`/reassess/:skillSlug`) to measure score improvement over time in `UserSkillProgress`.
5. **DEMONSTRATE:** Students issue tamper-evident credentials (`Credential` with unique `verificationCode`), attach project `Evidence`, and share `/u/:username` and `/verification/:credentialId` links.

---

## 4. User Personas

| Persona | Goals | Pain Points | Permissions | Primary Workflows |
| :--- | :--- | :--- | :--- | :--- |
| **Student** (`role: 'student'`) | Measure real skill level, fix weak topics, earn verifiable credentials | Unclear skill gaps, generic tutorials, unverified resumes | Read catalog, take attempts, submit code, manage own profile/evidence/credentials | Register → Onboard → Assess → Review Report → Practice & Roadmap → Reassess → Share Profile |
| **Administrator** (`Admin` model: `admin`, `super_admin`, `content_admin`, `assessment_manager`, `support_admin`) | Maintain high-quality question banks, publish assessments, monitor student outcomes | Manual content curation, lack of attempt visibility | Manage skills, topics, questions, assessments, view student records & attempt logs | Admin Login → Dashboard KPIs → Curate Skills/Topics/Questions → Publish Assessments → Audit Attempts |
| **Recruiter / Institution** *(Schema-ready)* | Verify candidate skill claims and review topic mastery | Resume inflation, unverified certificates | Public read of `/u/:username`, `/verification/:credentialId`, `/profiles/report/:attemptId`; dedicated portals planned via `RecruiterProfile` / `Institution` | Open verification URL → Inspect verified score, date & evidence |

---

## 5. Functional Requirements

| ID | Module | Name | Role | Preconditions | Main Workflow & Outcome | MVP |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **FR-01** | Auth | Registration, Login & Token Rotation | Student / Admin | Valid email & password (min 8 chars) | Register/login via `/api/v1/auth/*`; receive JWT access token + HTTP-only refresh cookie; rotate via `/refresh` | MVP 1 |
| **FR-02** | Onboarding | Academic Profile Setup | Student | Authenticated student | Submit college, course, currentYear, graduationYear via `PUT /api/v1/users/onboarding`; sets `onboardingCompleted: true` | MVP 1 |
| **FR-03** | Catalog | Skill & Topic Discovery | Student / Public | Seeded skills/topics | Browse active/upcoming skills (`GET /api/v1/skills`) and topics (`GET /api/v1/topics/skill/:skillId`) | MVP 1 |
| **FR-04** | Assessment Engine | Timed Attempt & Autosave | Student | Published assessment | Start/resume attempt (`POST /attempts/assessment/:id/start`), fetch sanitized questions, autosave answers (`PATCH /attempts/:id/answer`), submit (`POST /attempts/:id/submit`) | MVP 1 |
| **FR-05** | Code Execution | Sandboxed Coding Submission | Student | Active attempt + Judge0 key | Submit code (`POST /api/v1/submissions`) to Judge0; returns stdout, stderr, execution time, and test-case pass status | MVP 1 |
| **FR-06** | Scoring & Reports | Deterministic Grading & Breakdown | Student | Submitted attempt | Server grades MCQs, output prediction, debugging, and coding; updates `UserSkillProgress`; serves `/results/:attemptId/detailed` | MVP 1 |
| **FR-07** | AI Improvement | Skill Gaps, Roadmap & Practice | Student | Evaluated attempt | View weak topics (`GET /improvement/gaps`), roadmap (`GET /improvement/roadmap`), and practice questions (`POST /improvement/practice/submit`) | MVP 2 |
| **FR-08** | Verification | Credentials, Evidence & Public Profile | Student / Public | Passed attempt (for credential) | Issue credential (`POST /profiles/credentials/issue/:attemptId`), add evidence (`POST /evidence`), verify publicly (`/profiles/verification/:credentialId`) | MVP 3 |
| **FR-09** | Admin Console | Taxonomy, Content & Monitoring | Admin | Authenticated admin | Manage skills, topics, questions, assessments, students, and attempt logs under `/admin/*` | MVP 1 |

---

## 6. Non-Functional Requirements

| Category | Actual Implemented State | Production Target |
| :--- | :--- | :--- |
| **Security** | `helmet`, strict `corsOriginList`, `bcryptjs` password hashing, JWT + HTTP-only refresh token rotation, Zod input validation, auth rate limiter (60 req / 15 min) | Enable HTTPS termination, rotate `JWT_SECRET` & `AI_SERVICE_INTERNAL_KEY`, add Redis-backed distributed rate limiting |
| **Assessment Integrity** | Sanitized question endpoint strips `isCorrect`, `expectedOutput`, `expectedFixCode`, and hidden test cases; server-enforced `expiresAt` | Add proctoring/tab-switch telemetry if required |
| **Reliability** | `ProviderRouter` falls back across Gemini → Groq → Hugging Face; `backend-node` starts gracefully for health checks even if DB retries | Configure health checks & restart policies on Railway |
| **Performance** | Mongoose indexes on lookup keys (`email`, `slug`, `{ skillId, slug }`, `{ userId, skillId }`, `verificationCode`); Vite code-split bundles | Add pagination across all list endpoints and Redis caching for public catalog |
| **Usability & Accessibility** | Responsive mobile drawer + bottom nav on student app, Light/Dark themes, keyboard-friendly navigation | Run automated WCAG 2.1 AA audit |

---

## 7. Core Business Logic

1. **Separate Student & Admin Identity:** Students authenticate against `User` (`role: 'student'`); admins authenticate against `Admin` (`admin`, `super_admin`, `content_admin`, `assessment_manager`, `support_admin`). Student tokens receive `403 Forbidden` on `/api/v1/admin/*`.
2. **Authoritative Grading:** Only `backend-node` computes `totalScore`, `maxScore`, `percentage`, `passed`, and `topicBreakdown`. `backend-python` never writes scores.
3. **Attempt Lifecycle:** `in_progress` → `submitted` → `evaluated` (or `timed_out` when `expiresAt` passes).
4. **Credential Eligibility:** Credentials are issued against verified assessment attempts with a unique `verificationCode` and remain revocable (`revokedAt`).

---

## 8. Product Limitations & Future Opportunities

- **Current Limitations:**
  - Live Judge0 execution, Cloudflare R2 signed uploads, and Razorpay checkout require external API credentials in `.env` (development returns explicit unconfigured adapter responses).
  - `Institution` and `RecruiterProfile` models exist in MongoDB (`backend-node/src/models/`), but dedicated institution/recruiter UI portals and routes are **Planned** (not yet implemented).
  - Automated E2E browser tests (Playwright/Cypress) are **Not implemented**.
- **Future Opportunities:** Expand assessment banks across the remaining 13 seeded skill categories (Python, DSA, Web Dev, Cloud/DevOps, AI/ML, Cybersecurity, etc.) and activate subscription checkout via `SubscriptionPlan` + Razorpay.
