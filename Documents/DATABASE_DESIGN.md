# Database Design (MongoDB + Mongoose)

ProvePath uses **MongoDB** via **Mongoose** in `backend-node/src/models/` with **29 models** organized across 5 domains:

1. **Identity, RBAC & Accounts:** `User`, `StudentProfile`, `Admin`, `Role`, `RefreshToken`, `Institution`, `RecruiterProfile`
2. **Skill Taxonomy & Content:** `SkillCategory`, `Skill`, `Topic`, `Question`, `CodingChallenge`, `Assessment`
3. **Assessment Execution & AI Feedback:** `AssessmentAttempt`, `Submission`, `AIFeedback`, `AIRecommendation`, `UserSkillProgress`
4. **Learning, Gamification & Verification:** `LearningResource`, `RoadmapTemplate`, `LearningRoadmap`, `Achievement`, `Evidence`, `Credential`, `PublicProfile`
5. **SaaS Operations & Governance:** `SubscriptionPlan`, `NotificationTemplate`, `SystemSetting`, `AuditLog`

## Idempotent Initialization
- Entrypoint: `backend-node/src/database/seed-runner.js` (`pnpm --filter provepath-backend-node run seed`)
- Modular seeders in `backend-node/src/database/seeds/` upsert/insert-if-missing without overwriting existing user records.
- Development test accounts (`seed-dev-accounts.js`) are automatically skipped when `NODE_ENV=production`.

For full field-level schema details, see [DATABASE_SCHEMA.md](../docs/database/DATABASE_SCHEMA.md).
