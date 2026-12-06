# ProvePath — Database Engineering & Design Decisions

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Explains why MongoDB + Mongoose was chosen, embedding vs. referencing trade-offs, indexing, lifecycle, seeding architecture, security, and future scaling. For field-level schemas, see [DATABASE_SCHEMA.md](../docs/database/DATABASE_SCHEMA.md).
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [DATABASE_SCHEMA.md](../docs/database/DATABASE_SCHEMA.md) | [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md) | [DEPLOYMENT_GUIDE.md](../docs/deployment/DEPLOYMENT_GUIDE.md)

---

## Table of Contents
1. [Database Selection Rationale](#1-database-selection-rationale)
2. [Embedding vs. Referencing Decisions](#2-embedding-vs-referencing-decisions)
3. [Indexing & Query Optimization Strategy](#3-indexing--query-optimization-strategy)
4. [Data Consistency & Validation](#4-data-consistency--validation)
5. [Seeding & Initialization Architecture](#5-seeding--initialization-architecture)
6. [Data Security, Privacy & Lifecycle](#6-data-security-privacy--lifecycle)
7. [Future Database Improvements](#7-future-database-improvements)

---

## 1. Database Selection Rationale

ProvePath uses **MongoDB** with **Mongoose 8** (`backend-node/src/models/`) as part of a unified JavaScript MERN stack:
- **Polymorphic Assessment Content:** Questions vary significantly by type (`mcq` has `options`, `output_prediction` has `expectedOutput`, `debugging` has `expectedFixCode`, `coding` has `testCases` and `starterCode`). MongoDB documents represent these variants cleanly in one `questions` collection without sparse nullable columns or multi-table joins.
- **Atomic Attempt Snapshots:** `AssessmentAttempt` stores an array of `answers` and `topicBreakdown` inside a single document, enabling single-document reads for detailed reports (`GET /api/v1/results/:attemptId/detailed`).
- **Flexible Metadata:** `Achievement.criteria`, `SubscriptionPlan.limits`, `SystemSetting.value`, and `AuditLog.metadata` store structured configuration via `mongoose.Schema.Types.Mixed`.

---

## 2. Embedding vs. Referencing Decisions

| Pattern | Used For | Rationale |
| :--- | :--- | :--- |
| **Embedded Subdocuments** | `Question.options`, `Question.testCases`, `CodingChallenge.testCases`, `AssessmentAttempt.answers`, `AssessmentAttempt.topicBreakdown`, `Submission.testCaseResults`, `RoadmapTemplate.stages`, `LearningRoadmap.tasks` | Strictly owned by the parent document, bounded in size, and always read/updated together with the parent. |
| **ObjectId References (`ref`)** | `StudentProfile.userId → User`, `Topic.skillId → Skill`, `Question.topicId → Topic`, `Assessment.questionIds → Question`, `Credential.attemptId → AssessmentAttempt` | Independent lifecycles, shared across many attempts/students, or queried independently. |

---

## 3. Indexing & Query Optimization Strategy

- **Unique Lookup Indexes:** `User.email`, `Admin.email`, `Role.name`, `Skill.slug`, `SkillCategory.slug`, `CodingChallenge.slug`, `LearningResource.url`, `RoadmapTemplate.slug`, `SubscriptionPlan.slug`, `Achievement.slug`, `NotificationTemplate.key`, `SystemSetting.key`, `Institution.code`, `Credential.verificationCode`, `PublicProfile.username`, `RefreshToken.tokenHash`.
- **1:1 Enforcement Indexes:** `StudentProfile.userId`, `PublicProfile.userId`, `RecruiterProfile.userId`.
- **Compound Indexes:**
  - `Topic`: `{ skillId: 1, slug: 1 }` (unique)
  - `UserSkillProgress`: `{ userId: 1, skillId: 1 }` (unique)
  - `CodingChallenge`: `{ skillId: 1, difficulty: 1 }`
  - `LearningResource`: `{ skillId: 1, topicId: 1 }`
- **Pagination:** Admin directory (`GET /api/v1/admin/students`) and attempts (`GET /api/v1/admin/attempts`) use `page` and `limit` query parameters.

---

## 4. Data Consistency & Validation

- **Schema Validation:** Every write passes through Mongoose schema validation (required fields, enums, `min`/`max` bounds, `trim`, `lowercase`/`uppercase`).
- **Pre-Write Request Validation:** Express routes validate payloads with Zod (`validateBody(...)`) before reaching Mongoose.
- **No Unintended Cascades:** Because MongoDB does not enforce foreign-key cascades, services explicitly clean up or preserve historical records (e.g., `Credential` uses `revokedAt` soft-revocation rather than deletion; `User` uses `status: 'suspended'`).

---

## 5. Seeding & Initialization Architecture

- **Orchestrator:** `backend-node/src/database/seed-runner.js` executes 12 modular seeders in dependency order (`roles` → `skills & topics` → `questions` → `codingChallenges` → `assessments` → `learningResources` → `roadmapTemplates` → `subscriptionPlans` → `achievements` → `notificationTemplates` → `systemSettings` → `devAccounts`).
- **Idempotency:** Each seeder checks natural unique keys (`slug`, `key`, `name`, `url`, `prompt + topicId`) and only inserts missing records (`inserted` vs `skipped` counters).
- **Production Safety:** `seed-dev-accounts.js` checks `process.env.NODE_ENV === 'production'` and skips creating test accounts in production.

---

## 6. Data Security, Privacy & Lifecycle

- **Password Storage:** `User.passwordHash` and `Admin.passwordHash` store `bcryptjs` hashes; plaintext passwords are never persisted.
- **Token Hygiene:** `RefreshToken` stores `tokenHash` (SHA-256) and `revokedAt` timestamps for rotation and logout revocation.
- **Server-Only Answers:** `Question.options[].isCorrect`, `expectedOutput`, `expectedFixCode`, and `testCases[isHidden=true]` are stripped in `assessments.service.js` before returning questions to students.
- **Data Retention & Backups:** *Recommendation (not yet automated in repo):* Configure automated daily MongoDB Atlas snapshots and a TTL index on expired/revoked `RefreshToken` documents.

---

## 7. Future Database Improvements

- Add TTL index on `RefreshToken.expiresAt` for automatic cleanup of expired tokens.
- Align `questions.validator.js` difficulty enum (`easy/medium/hard`) with `Question.js` (`beginner/intermediate/advanced`).
- Add compound indexes on `AssessmentAttempt` (`{ userId: 1, assessmentId: 1, createdAt: -1 }`) as attempt volume grows.
