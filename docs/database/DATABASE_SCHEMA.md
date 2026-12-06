# ProvePath — Authoritative Database Schema (MongoDB + Mongoose)

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Complete technical schema reference for all **29 Mongoose models** in `backend-node/src/models/`, including fields, types, enums, defaults, indexes, relationships, and seeding.
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [DATABASE_DESIGN.md](../../Documents/DATABASE_DESIGN.md) | [API_SPECIFICATION.md](../api/API_SPECIFICATION.md) | [SYSTEM_ARCHITECTURE.md](../../Documents/SYSTEM_ARCHITECTURE.md)

> [!NOTE]
> ProvePath uses MongoDB + Mongoose. Relationships use `mongoose.Schema.Types.ObjectId` with `ref` metadata for population and application-level integrity; MongoDB does not enforce SQL-style foreign key constraints at the database engine level.

---

## Table of Contents
1. [Model & Collection Inventory (29 Models)](#1-model--collection-inventory-29-models)
2. [Entity Relationship Diagram](#2-entity-relationship-diagram)
3. [Domain 1: Identity, RBAC & Accounts (7 Models)](#3-domain-1-identity-rbac--accounts-7-models)
4. [Domain 2: Skill Taxonomy & Assessment Content (6 Models)](#4-domain-2-skill-taxonomy--assessment-content-6-models)
5. [Domain 3: Assessment Execution, Scoring & AI Feedback (5 Models)](#5-domain-3-assessment-execution-scoring--ai-feedback-5-models)
6. [Domain 4: Learning, Gamification & Verification (7 Models)](#6-domain-4-learning-gamification--verification-7-models)
7. [Domain 5: SaaS Operations, Notifications & Governance (4 Models)](#7-domain-5-saas-operations-notifications--governance-4-models)
8. [Database Seeding & Initialization](#8-database-seeding--initialization)

---

## 1. Model & Collection Inventory (29 Models)

| # | Model | Collection | Domain | Timestamps |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `User` | `users` | Identity & Auth | Yes |
| 2 | `StudentProfile` | `studentprofiles` | Identity & Auth | Yes |
| 3 | `Admin` | `admins` | Identity & Auth | Yes |
| 4 | `Role` | `roles` | Identity & RBAC | Yes |
| 5 | `RefreshToken` | `refreshtokens` | Identity & Auth | Yes |
| 6 | `Institution` | `institutions` | Accounts (Schema-ready) | Yes |
| 7 | `RecruiterProfile` | `recruiterprofiles` | Accounts (Schema-ready) | Yes |
| 8 | `SkillCategory` | `skillcategories` | Taxonomy | Yes |
| 9 | `Skill` | `skills` | Taxonomy | Yes |
| 10 | `Topic` | `topics` | Taxonomy | Yes |
| 11 | `Question` | `questions` | Assessment Content | Yes |
| 12 | `CodingChallenge` | `codingchallenges` | Assessment Content | Yes |
| 13 | `Assessment` | `assessments` | Assessment Content | Yes |
| 14 | `AssessmentAttempt` | `assessmentattempts` | Execution & Scoring | Yes |
| 15 | `Submission` | `submissions` | Execution & Scoring | Yes |
| 16 | `AIFeedback` | `aifeedbacks` | AI Feedback | Yes |
| 17 | `AIRecommendation` | `airecommendations` | AI Feedback | Yes |
| 18 | `UserSkillProgress` | `userskillprogresses` | Analytics | Yes |
| 19 | `LearningResource` | `learningresources` | Learning | Yes |
| 20 | `RoadmapTemplate` | `roadmaptemplates` | Learning | Yes |
| 21 | `LearningRoadmap` | `learningroadmaps` | Learning | Yes |
| 22 | `Achievement` | `achievements` | Gamification | Yes |
| 23 | `Evidence` | `evidences` | Verification | Yes |
| 24 | `Credential` | `credentials` | Verification | Yes |
| 25 | `PublicProfile` | `publicprofiles` | Verification | Yes |
| 26 | `SubscriptionPlan` | `subscriptionplans` | SaaS Operations | Yes |
| 27 | `NotificationTemplate` | `notificationtemplates` | SaaS Operations | Yes |
| 28 | `SystemSetting` | `systemsettings` | SaaS Operations | Yes |
| 29 | `AuditLog` | `auditlogs` | Governance | Yes |

---

## 2. Entity Relationship Diagram

```mermaid
erDiagram
  User ||--o| StudentProfile : "userId (unique)"
  User ||--o| PublicProfile : "userId (unique)"
  User ||--o| RecruiterProfile : "userId (unique)"
  User ||--o{ AssessmentAttempt : "userId"
  User ||--o{ UserSkillProgress : "userId"
  User ||--o{ Credential : "userId"
  User ||--o{ Evidence : "userId"
  User ||--o{ LearningRoadmap : "userId"

  SkillCategory ||--o{ Skill : "categoryId"
  Skill ||--o{ Topic : "skillId"
  Skill ||--o{ Assessment : "skillId"
  Skill ||--o{ CodingChallenge : "skillId"
  Skill ||--o{ LearningResource : "skillId"
  Skill ||--o| RoadmapTemplate : "skillId"

  Topic ||--o{ Question : "topicId"
  Topic ||--o{ CodingChallenge : "topicId"
  Topic ||--o{ LearningResource : "topicId"

  Assessment ||--o{ AssessmentAttempt : "assessmentId"
  AssessmentAttempt ||--o{ Submission : "attemptId"
  AssessmentAttempt ||--o{ AIFeedback : "attemptId"
  AssessmentAttempt ||--o{ Credential : "attemptId"
```

---

## 3. Domain 1: Identity, RBAC & Accounts (7 Models)

### 3.1 `User` (`users`)
| Field | Type | Required | Default | Constraints / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `name` | String | Yes | — | `trim` |
| `email` | String | Yes | — | `unique`, `lowercase`, `trim` |
| `passwordHash` | String | Yes | — | bcrypt hash |
| `role` | String | No | `'student'` | enum: `['student']` |
| `status` | String | No | `'active'` | enum: `['active', 'suspended']` |
| `isActive` | Boolean | No | `true` | — |
| `emailVerified` | Boolean | No | `false` | — |
| `emailVerificationToken` | String | No | — | — |
| `passwordResetToken` | String | No | — | — |
| `passwordResetExpiresAt` | Date | No | — | — |

### 3.2 `StudentProfile` (`studentprofiles`)
| Field | Type | Required | Default | Constraints / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `userId` | ObjectId (`User`) | Yes | — | `unique` (1:1 with `User`) |
| `college` | String | No | `''` | `trim` |
| `course` | String | No | `''` | `trim` |
| `degree` | String | No | `''` | `trim` |
| `semester` | Number | No | — | `min: 1`, `max: 12` |
| `currentYear` | Number | No | — | `min: 1`, `max: 6` |
| `graduationYear` | Number | No | — | — |
| `technicalInterests` | `[String]` | No | `[]` | — |
| `existingSkills` | `[String]` | No | `[]` | — |
| `careerGoals` | String | No | `''` | `trim` |
| `onboardingCompleted` | Boolean | No | `false` | — |

### 3.3 `Admin` (`admins`)
- `name` (String, req), `email` (String, req, unique, lowercase), `passwordHash` (String, req), `role` (enum: `['admin', 'super_admin', 'content_admin', 'assessment_manager', 'support_admin']`, default `'admin'`), `isActive` (Boolean, default `true`), `lastLoginAt` (Date).

### 3.4 `Role` (`roles`)
- `name` (String, req, unique, lowercase), `displayName` (String, req), `scope` (enum: `['student', 'admin', 'partner']`, default `'admin'`), `permissions` (`[String]`), `description` (String, `''`), `isSystem` (Boolean, `true`).

### 3.5 `RefreshToken` (`refreshtokens`)
- `userId` (ObjectId, req, indexed), `accountType` (enum: `['user', 'admin']`, default `'user'`), `tokenHash` (String, req, unique), `expiresAt` (Date, req), `revokedAt` (Date, `null`).

### 3.6 `Institution` (`institutions`)
- `name` (String, req), `code` (String, req, unique, uppercase), `domain` (String, lowercase), `departments` (`[String]`), `courses` (`[String]`), `status` (enum: `['pending', 'active', 'suspended']`, default `'pending'`).

### 3.7 `RecruiterProfile` (`recruiterprofiles`)
- `userId` (ObjectId `User`, req, unique), `companyName` (String, req), `companyWebsite` (String), `roleTitle` (String), `preferredSkills` (`[String]`), `savedCandidateIds` (`[ObjectId User]`), `verified` (Boolean, `false`).

---

## 4. Domain 2: Skill Taxonomy & Assessment Content (6 Models)

### 4.1 `SkillCategory` (`skillcategories`)
- `name` (String, req), `slug` (String, req, unique, lowercase), `description` (String, req), `icon` (String, `'code'`), `parentCategoryId` (ObjectId `SkillCategory`, `null`), `subcategories` (`[String]`), `displayOrder` (Number, `0`), `status` (enum: `['active', 'upcoming', 'archived']`, `'active'`).

### 4.2 `Skill` (`skills`)
- `slug` (String, req, unique, lowercase), `name` (String, req), `description` (String, req), `categoryId` (ObjectId `SkillCategory`, `null`), `levels` (`[String]`, `['beginner', 'intermediate', 'advanced']`), `assessmentAvailable` (Boolean, `false`), `resourceAvailable` (Boolean, `false`), `status` (enum: `['active', 'upcoming', 'archived']`, `'upcoming'`), `displayOrder` (Number, `0`).

### 4.3 `Topic` (`topics`)
- `skillId` (ObjectId `Skill`, req), `slug` (String, req, lowercase), `name` (String, req), `description` (String, `''`), `displayOrder` (Number, `0`).
- **Index:** Unique compound `{ skillId: 1, slug: 1 }`.

### 4.4 `Question` (`questions`)
- `topicId` (ObjectId `Topic`, req), `type` (enum: `['mcq', 'output_prediction', 'debugging', 'coding']`, req), `difficulty` (enum: `['beginner', 'intermediate', 'advanced']`, `'beginner'`), `marks` (Number, `1`), `prompt` (String, req), `codeSnippet` (String), `starterCode` (String), `options` (`[{ label, text, isCorrect }]`), `expectedOutput` (String), `expectedFixCode` (String), `testCases` (`[{ input, expectedOutput, isHidden }]`), `referenceExplanation` (String), `isActive` (Boolean, `true`).

### 4.5 `CodingChallenge` (`codingchallenges`)
- `slug` (String, req, unique, lowercase), `title` (String, req), `description` (String, req), `problemStatement` (String, req), `inputFormat` (String), `outputFormat` (String), `constraints` (`[String]`), `examples` (`[{ input, output, explanation }]`), `difficulty` (enum: `['beginner', 'intermediate', 'advanced']`, req), `skillId` (ObjectId `Skill`, req), `topicId` (ObjectId `Topic`, req), `starterCode` (String, req), `functionSignature` (String, req), `testCases` (`[{ input, expectedOutput (req), isHidden }]`), `timeComplexity` (`'O(n)'`), `spaceComplexity` (`'O(1)'`), `points` (`10`), `timeLimitMs` (`2000`), `memoryLimitMb` (`128`), `supportedLanguages` (`['javascript']`), `status` (enum: `['active', 'draft', 'archived']`, `'active'`).
- **Index:** `{ skillId: 1, difficulty: 1 }`.

### 4.6 `Assessment` (`assessments`)
- `skillId` (ObjectId `Skill`, req), `title` (String, req), `description` (String, req), `difficulty` (enum: `['beginner', 'intermediate', 'advanced']`, `'beginner'`), `durationMinutes` (Number, `30`), `passingPercentage` (Number, `60`), `questionIds` (`[ObjectId Question]`), `isPublished` (Boolean, `false`).

---

## 5. Domain 3: Assessment Execution, Scoring & AI Feedback (5 Models)

### 5.1 `AssessmentAttempt` (`assessmentattempts`)
- `userId` (ObjectId `User`, req), `assessmentId` (ObjectId `Assessment`, req), `status` (enum: `['in_progress', 'submitted', 'evaluated', 'timed_out']`, `'in_progress'`), `startedAt` (Date, `Date.now`), `expiresAt` (Date, req), `submittedAt` (Date), `answers` (`[{ questionId, selectedOptionId, textResponse, codeResponse, isMarkedForReview, isCorrect, awardedMarks, executionResult }]`), `totalScore` (Number, `0`), `maxScore` (Number, `0`), `percentage` (Number, `0`), `passed` (Boolean, `false`), `topicBreakdown` (`[{ topicId, score, maxScore, percentage }]`).

### 5.2 `Submission` (`submissions`)
- `attemptId` (ObjectId `AssessmentAttempt`, req), `userId` (ObjectId `User`, req), `questionId` (ObjectId `Question`, req), `code` (String, req), `languageId` (Number, `63` for JavaScript Node), `status` (String, `'pending'`), `stdout` (String), `stderr` (String), `executionTimeMs` (Number), `testCaseResults` (`[{ input, expectedOutput, actualOutput, passed }]`).

### 5.3 `AIFeedback` (`aifeedbacks`)
- `attemptId` (ObjectId `AssessmentAttempt`, req, indexed), `questionId` (ObjectId `Question`, req), `userId` (ObjectId `User`, req), `provider` (String, `'gemini'`), `explanation` (String, req), `keyTakeaway` (String, `''`), `recommendedFocus` (String, `''`).

### 5.4 `AIRecommendation` (`airecommendations`)
- `userId` (ObjectId `User`, req), `attemptId` (ObjectId `AssessmentAttempt`), `topicId` (ObjectId `Topic`), `recommendation` (String, req), `priority` (Number, `1`).

### 5.5 `UserSkillProgress` (`userskillprogresses`)
- `userId` (ObjectId `User`, req), `skillId` (ObjectId `Skill`, req), `latestScore` (Number, `0`), `bestScore` (Number, `0`), `attemptsCount` (Number, `0`), `lastAttemptAt` (Date).
- **Index:** Unique compound `{ userId: 1, skillId: 1 }`.

---

## 6. Domain 4: Learning, Gamification & Verification (7 Models)

### 6.1 `LearningResource` (`learningresources`)
- `title` (String, req), `description` (String, req), `url` (String, req, unique), `resourceType` (enum: `['article', 'documentation', 'tutorial', 'video', 'course', 'practice', 'project', 'book']`, req), `skillId` (ObjectId `Skill`, req), `topicId` (ObjectId `Topic`, req), `difficulty` (enum: `['beginner', 'intermediate', 'advanced']`, `'beginner'`), `estimatedMinutes` (`20`), `isFree` (`true`), `provider` (String, req), `tags` (`[String]`), `status` (enum: `['published', 'draft', 'archived']`, `'published'`), `verified` (`true`).
- **Index:** `{ skillId: 1, topicId: 1 }`.

### 6.2 `RoadmapTemplate` (`roadmaptemplates`)
- `slug` (String, req, unique, lowercase), `title` (String, req), `description` (String, req), `skillId` (ObjectId `Skill`, req), `stages` (`[{ stageNumber, title, description, topicSlugs, tasks, estimatedHours, completionCriteria }]`), `estimatedHours` (`40`), `prerequisites` (`[String]`), `status` (enum: `['published', 'draft']`, `'published'`).

### 6.3 `LearningRoadmap` (`learningroadmaps`)
- `userId` (ObjectId `User`, req, indexed), `skillId` (ObjectId `Skill`), `title` (String, req), `estimatedHours` (`10`), `tasks` (`[{ topicId, title, status ('pending'|'in_progress'|'completed'), dueDate }]`).

### 6.4 `Achievement` (`achievements`)
- `slug` (String, req, unique, lowercase), `title` (String, req), `description` (String, req), `icon` (`'award'`), `category` (enum: `['assessment', 'streak', 'improvement', 'coding', 'evidence']`, `'assessment'`), `points` (`50`), `criteria` (`Mixed`), `isActive` (`true`).

### 6.5 `Evidence` (`evidences`)
- `userId` (ObjectId `User`, req), `type` (enum: `['project', 'certification', 'link']`, req), `title` (String, req), `description` (String), `url` (String), `verificationStatus` (enum: `['pending', 'verified', 'rejected']`, `'pending'`).

### 6.6 `Credential` (`credentials`)
- `userId` (ObjectId `User`, req, indexed), `skillId` (ObjectId `Skill`, req), `attemptId` (ObjectId `AssessmentAttempt`, req), `verificationCode` (String, req, unique), `title` (String, req), `scorePercentage` (Number, req), `issuedAt` (Date, `Date.now`), `revokedAt` (Date, `null`).

### 6.7 `PublicProfile` (`publicprofiles`)
- `userId` (ObjectId `User`, req, unique), `username` (String, req, unique, lowercase), `isPublic` (Boolean, `false`), `headline` (String), `bio` (String).

---

## 7. Domain 5: SaaS Operations, Notifications & Governance (4 Models)

### 7.1 `SubscriptionPlan` (`subscriptionplans`)
- `slug` (String, req, unique, lowercase), `name` (String, req), `description` (String), `currency` (`'INR'`), `pricePaise` (Number, req, `min: 0`), `billingCycle` (enum: `['free', 'monthly', 'yearly', 'custom']`, `'monthly'`), `features` (`[String]`), `limits` (`Mixed`), `status` (enum: `['draft', 'published', 'archived']`, `'draft'`).

### 7.2 `NotificationTemplate` (`notificationtemplates`)
- `key` (String, req, unique, lowercase), `category` (enum: `['assessments', 'learning', 'achievements', 'account', 'system']`, req), `titleTemplate` (String, req), `bodyTemplate` (String, req), `channels` (`['in_app']`), `isActive` (`true`).

### 7.3 `SystemSetting` (`systemsettings`)
- `key` (String, req, unique), `value` (`Mixed`, req), `category` (enum: `['general', 'assessment', 'ai', 'security', 'feature_flag']`, `'general'`), `description` (String), `isPublic` (`false`).

### 7.4 `AuditLog` (`auditlogs`)
- `actorId` (ObjectId, indexed), `actorRole` (`'system'`), `action` (String, req, indexed), `targetType` (String), `targetId` (String), `metadata` (`Mixed`), `ipAddress` (String).

---

## 8. Database Seeding & Initialization

- **Runner:** `backend-node/src/database/seed-runner.js` (`pnpm --filter provepath-backend-node run seed`)
- **Seeders (`backend-node/src/database/seeds/`):** `seed-roles.js` (7), `seed-skills.js` (14 categories, skills, 20 JS topics), `seed-javascript-questions.js` (100 questions), `seed-coding-challenges.js` (25 challenges), `seed-assessments.js` (3 assessments), `seed-learning-resources.js` (40 resources), `seed-roadmaps.js` (1 8-stage roadmap), `seed-subscriptions.js` (3 plans), `seed-achievements.js` (10), `seed-notifications.js` (10), `seed-settings.js` (9), `seed-dev-accounts.js` (skipped automatically when `NODE_ENV === 'production'`).
- **Idempotency:** Verified by running `seed-runner.js` twice (`inserted: 0` on second run).
