# ProvePath — Database Schema (MongoDB + Mongoose)

ProvePath uses **MongoDB** with **Mongoose** schemas defined in `backend-node/src/models/` (29 models total). Every schema uses MongoDB `ObjectId` primary keys, explicit `ref` associations, lookup indexes, and `timestamps: true` (`createdAt`, `updatedAt`) where applicable.

---

## 1. Identity, RBAC & Accounts (7 Models)
1. **`User`** (`users`) — `name`, `email` (unique), `passwordHash`, `role` (`student` | `admin`), `emailVerified`, `verificationToken`, `resetPasswordToken`, `resetPasswordExpiresAt`, `status` (`active` | `suspended`)
2. **`StudentProfile`** (`studentprofiles`) — `userId` (ref `User`, unique), `college`, `course`, `currentYear`, `graduationYear`, `technicalInterests`, `careerGoals`, `onboardingCompleted`
3. **`Admin`** (`admins`) — `name`, `email` (unique), `passwordHash`, `role` (`admin` | `super_admin` | `content_admin` | `assessment_manager` | `support_admin`), `isActive`, `lastLoginAt`
4. **`Role`** (`roles`) — `name` (unique), `displayName`, `scope` (`student` | `admin` | `partner`), `permissions` (`[String]`), `description`, `isSystem`
5. **`RefreshToken`** (`refreshtokens`) — `userId`, `actorType` (`user` | `admin`), `tokenHash`, `expiresAt`, `revokedAt`
6. **`Institution`** (`institutions`) — `name`, `code` (unique), `domain`, `departments`, `courses`, `status` (`pending` | `active` | `suspended`)
7. **`RecruiterProfile`** (`recruiterprofiles`) — `userId` (ref `User`, unique), `companyName`, `companyWebsite`, `roleTitle`, `preferredSkills`, `savedCandidateIds`, `verified`

## 2. Skill Taxonomy & Assessment Content (6 Models)
8. **`SkillCategory`** (`skillcategories`) — `name`, `slug` (unique), `description`, `icon`, `parentCategoryId`, `subcategories`, `displayOrder`, `status` (`active` | `upcoming` | `archived`)
9. **`Skill`** (`skills`) — `slug` (unique), `name`, `description`, `categoryId` (ref `SkillCategory`), `levels`, `assessmentAvailable`, `resourceAvailable`, `status` (`active` | `upcoming` | `archived`), `displayOrder`
10. **`Topic`** (`topics`) — `skillId` (ref `Skill`), `slug`, `name`, `description`, `displayOrder` (unique compound index `{ skillId, slug }`)
11. **`Question`** (`questions`) — `topicId` (ref `Topic`), `type` (`mcq` | `output_prediction` | `debugging` | `coding`), `difficulty` (`beginner` | `intermediate` | `advanced`), `marks`, `prompt`, `codeSnippet`, `starterCode`, `options` (`[{ label, text, isCorrect }]`), `expectedOutput`, `expectedFixCode`, `testCases` (`[{ input, expectedOutput, isHidden }]`), `referenceExplanation`, `isActive`
12. **`CodingChallenge`** (`codingchallenges`) — `slug` (unique), `title`, `description`, `problemStatement`, `inputFormat`, `outputFormat`, `constraints`, `examples`, `difficulty`, `skillId`, `topicId`, `starterCode`, `functionSignature`, `testCases` (`[{ input, expectedOutput, isHidden }]`), `timeComplexity`, `spaceComplexity`, `points`, `timeLimitMs`, `memoryLimitMb`, `supportedLanguages`, `status`
13. **`Assessment`** (`assessments`) — `skillId` (ref `Skill`), `title`, `description`, `difficulty` (`beginner` | `intermediate` | `advanced`), `durationMinutes`, `passingPercentage`, `questionIds` (ordered refs to `Question`), `isPublished`

## 3. Assessment Execution, Scoring & AI Feedback (5 Models)
14. **`AssessmentAttempt`** (`assessmentattempts`) — `userId`, `assessmentId`, `status` (`in_progress` | `submitted` | `evaluated` | `timed_out`), `startedAt`, `expiresAt`, `submittedAt`, `answers`, `totalScore`, `maxScore`, `percentage`, `passed`, `topicBreakdown`
15. **`Submission`** (`submissions`) — `attemptId`, `userId`, `questionId`, `language`, `sourceCode`, `judge0Token`, `status`, `passedTestCases`, `totalTestCases`, `stdout`, `stderr`, `executionTimeMs`
16. **`AIFeedback`** (`aifeedbacks`) — `attemptId`, `questionId`, `provider`, `explanation`, `keyTakeaway`
17. **`AIRecommendation`** (`airecommendations`) — `userId`, `attemptId`, `topicId`, `recommendation`, `priority`
18. **`UserSkillProgress`** (`userskillprogresses`) — `userId`, `skillId`, `latestScore`, `bestScore`, `attemptsCount`, `lastAssessedAt`

## 4. Learning, Gamification & Career Verification (6 Models)
19. **`LearningResource`** (`learningresources`) — `title`, `description`, `url` (unique), `resourceType` (`article` | `documentation` | `tutorial` | `video` | `course` | `practice` | `project` | `book`), `skillId`, `topicId`, `difficulty`, `estimatedMinutes`, `isFree`, `provider`, `tags`, `status`, `verified`
20. **`RoadmapTemplate`** (`roadmaptemplates`) — `slug` (unique), `title`, `description`, `skillId`, `stages` (`[{ stageNumber, title, description, topicSlugs, tasks, estimatedHours, completionCriteria }]`), `estimatedHours`, `prerequisites`, `status`
21. **`LearningRoadmap`** (`learningroadmaps`) — `userId`, `skillId`, `title`, `estimatedHours`, `tasks`
22. **`Achievement`** (`achievements`) — `slug` (unique), `title`, `description`, `icon`, `category` (`assessment` | `streak` | `improvement` | `coding` | `evidence`), `points`, `criteria`, `isActive`
23. **`Evidence`** (`evidences`) — `userId`, `skillId`, `title`, `description`, `githubUrl`, `liveUrl`, `techStack`, `documentKey`
24. **`Credential`** (`credentials`) — `userId`, `skillId`, `attemptId`, `verificationCode` (unique), `issuedAt`, `revokedAt`
25. **`PublicProfile`** (`publicprofiles`) — `userId` (unique), `username` (unique), `headline`, `bio`, `isPublic`, `featuredCredentialIds`

## 5. SaaS Operations, Notifications & Governance (4 Models)
26. **`SubscriptionPlan`** (`subscriptionplans`) — `slug` (unique), `name`, `description`, `currency`, `pricePaise` (integer >= 0), `billingCycle` (`free` | `monthly` | `yearly` | `custom`), `features`, `limits`, `status` (`draft` | `published` | `archived`)
27. **`NotificationTemplate`** (`notificationtemplates`) — `key` (unique), `category` (`assessments` | `learning` | `achievements` | `account` | `system`), `titleTemplate`, `bodyTemplate`, `channels`, `isActive`
28. **`SystemSetting`** (`systemsettings`) — `key` (unique), `value`, `category` (`general` | `assessment` | `ai` | `security` | `feature_flag`), `description`, `isPublic`
29. **`AuditLog`** (`auditlogs`) — `actorId`, `actorRole`, `action`, `targetType`, `targetId`, `metadata`, `ipAddress`

---

## Database Seeding (`backend-node/src/database/`)
Run idempotently via:
```powershell
pnpm --filter provepath-backend-node run seed
```
Seeded baseline dataset:
- **7** Roles, **14** Skill Categories, **20** JavaScript Topics
- **100** JavaScript Questions (35 beginner, 40 intermediate, 25 advanced)
- **25** JavaScript Coding Challenges (10 beginner, 10 intermediate, 5 advanced) with visible + hidden test cases
- **3** Assessment Templates (`JavaScript Fundamentals`, `JavaScript Intermediate`, `JavaScript Advanced`)
- **40** Curated Learning Resources, **1** 8-stage JS Roadmap Template
- **3** Subscription Plans (`Free`, `Pro`, `Institution`), **10** Achievements, **10** Notification Templates, **9** System Settings
- **Dev-only Accounts** (`NODE_ENV !== 'production'`): test admin role accounts & student accounts
