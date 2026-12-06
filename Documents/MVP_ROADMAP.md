# ProvePath — Product MVP Roadmap

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Defines product scope, route-to-feature mapping, acceptance criteria, and intentional exclusions across MVP 1, MVP 2, MVP 3, and the Admin Console.
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) | [IMPLEMENTATION_ROADMAP.md](../docs/architecture/IMPLEMENTATION_ROADMAP.md) | [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md)

---

## Table of Contents
1. [MVP Overview & Feature Comparison](#1-mvp-overview--feature-comparison)
2. [MVP 1: Core Skill Assessment (14 Core Student Routes)](#2-mvp-1-core-skill-assessment-14-core-student-routes)
3. [MVP 2: AI-Powered Improvement (7 Student Routes)](#3-mvp-2-ai-powered-improvement-7-student-routes)
4. [MVP 3: Verified Skill Profile (5 Student & Public Routes)](#4-mvp-3-verified-skill-profile-5-student--public-routes)
5. [Admin Console (10 Admin Routes)](#5-admin-console-10-admin-routes)
6. [Intentional Exclusions & Post-MVP Scope](#6-intentional-exclusions--post-mvp-scope)

---

## 1. MVP Overview & Feature Comparison

| Capability | MVP 1 (Core Assessment) | MVP 2 (AI Improvement) | MVP 3 (Verification) |
| :--- | :---: | :---: | :---: |
| **Auth, Onboarding & Dashboard** | Included | Included | Included |
| **JavaScript Skill & Topic Catalog** | Included | Included | Included |
| **4-Type Assessment Engine + Judge0** | Included | Included | Included |
| **Deterministic Scoring & Detailed Reports** | Included | Included | Included |
| **AI Explanations & Skill-Gap Analysis** | — | Included | Included |
| **Learning Roadmap & Practice Center** | — | Included | Included |
| **Longitudinal Progress & Reassessment** | — | Included | Included |
| **Credentials, Evidence & Public `/u/:username`** | — | — | Included |
| **Implementation Status** | **Completed** | **Completed** | **Completed** |

---

## 2. MVP 1: Core Skill Assessment (14 Core Student Routes)

**Objective:** Enable students to register, onboard, take timed JavaScript assessments, run code, and inspect deterministic topic reports.

| Route (`Frontend-user/src/routes/AppRoutes.jsx`) | Page Component | Purpose |
| :--- | :--- | :--- |
| `/` | `LandingPage` | Product introduction & entry CTA |
| `/register`, `/login`, `/forgot-password` | `RegisterPage`, `LoginPage`, `ForgotPasswordPage` | Student authentication |
| `/onboarding` | `OnboardingPage` | Academic profile setup |
| `/dashboard` | `DashboardPage` | Student workspace home & stats |
| `/assessments` | `AssessmentsPage` | Browse skills & available assessments |
| `/skills/:skillSlug` | `SkillDetailsPage` | Skill topics & assessment list |
| `/assessments/:id/instructions` | `AssessmentInstructionsPage` | Rules, duration & start trigger |
| `/assessments/:id/attempt` | `AssessmentAttemptPage` | Timed MCQ, output prediction & debugging UI |
| `/assessments/:id/coding` | `CodingChallengePage` | Code editor & Judge0 submission UI |
| `/assessments/:id/result/:attemptId` | `AssessmentResultPage` | Overall score & pass/fail summary |
| `/reports/:attemptId` | `DetailedReportPage` | Question-by-question & topic breakdown |
| `/history` (alias `/analytics/history`) | `AssessmentHistoryPage` | Past assessment attempts |
| `/profile`, `/settings` | `ProfilePage`, `SettingsPage` | Profile & account settings |

---

## 3. MVP 2: AI-Powered Improvement (7 Student Routes)

**Objective:** Turn assessment results into AI-guided explanations, prioritized weak topics, structured roadmaps, practice, and reassessment.

| Route | Page Component | Purpose |
| :--- | :--- | :--- |
| `/improvement` | `ImprovementPage` | Central improvement hub |
| `/skill-gaps` | `SkillGapsPage` | Prioritized weak topics from attempts |
| `/roadmap` | `RoadmapPage` | Personalized learning roadmap & tasks |
| `/practice` | `PracticeCenterPage` | Practice topic selector |
| `/practice/:topicId` | `PracticeTopicPage` | Interactive topic practice & instant feedback |
| `/progress` | `ProgressAnalyticsPage` | Score progression across attempts |
| `/reassess/:skillSlug` | `ReassessPage` | Retake assessment to prove growth |

---

## 4. MVP 3: Verified Skill Profile (5 Student & Public Routes)

**Objective:** Allow students to prove verified skills to recruiters and institutions with tamper-evident credentials and project evidence.

| Route | Page Component | Purpose |
| :--- | :--- | :--- |
| `/credentials` | `CredentialsPage` | View & issue credentials for passed attempts |
| `/evidence` | `EvidencePage` | Attach project, certification & link evidence |
| `/u/:username` | `PublicProfilePage` | Public shareable student skill profile |
| `/u/:username/assessments/:attemptId` | `PublicAttemptEvidencePage` | Public verified attempt report |
| `/verification/:credentialId` | `CredentialVerificationPage` | Public credential verification lookup |

---

## 5. Admin Console (10 Admin Routes)

Located in `Frontend-admin/src/routes/AppRoutes.jsx`:
- `/admin/login` (`AdminLoginPage`)
- `/admin/dashboard` (`AdminDashboardPage`)
- `/admin/students` (`StudentsPage`) & `/admin/students/:id` (`StudentDetailsPage`)
- `/admin/skills` (`SkillsPage`) & `/admin/topics` (`TopicsPage`)
- `/admin/questions` (`QuestionBankPage`)
- `/admin/assessments` (`AssessmentsManagementPage`)
- `/admin/reports` (`ReportsPage`)
- `/admin/settings` (`AdminSettingsPage`)

---

## 6. Intentional Exclusions & Post-MVP Scope

Excluded from MVPs 1–3 (deferred to post-MVP expansion):
- Dedicated Institution & Recruiter self-service portals (`Institution` and `RecruiterProfile` schemas are seeded/ready, UI/routes are **Planned**).
- Paid subscription checkout UI (Razorpay adapter exists in `razorpay.api.js`, checkout routes are **Planned**).
- Multi-domain assessments beyond JavaScript (13 additional `SkillCategory` records are seeded for future content).
