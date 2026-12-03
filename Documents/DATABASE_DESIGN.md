# Database Design (MongoDB + Mongoose)

ProvePath uses **MongoDB** via **Mongoose** in `backend-node/src/models/`.

## Core Collections

- **`users`**: `name`, `email`, `passwordHash`, `role` (`student` | `admin`), timestamps
- **`studentprofiles`**: `userId` (ref `User`, unique), `college`, `course`, `currentYear`, `graduationYear`, `onboardingCompleted`
- **`skills`**: `slug`, `name`, `description`, `status` (`active` | `upcoming` | `archived`), `displayOrder`
- **`topics`**: `skillId` (ref `Skill`), `slug`, `name`, `description`, `displayOrder`
- **`questions`**: `topicId` (ref `Topic`), `type` (`mcq` | `output_prediction` | `debugging` | `coding`), `difficulty`, `marks`, `prompt`, `codeSnippet`, `starterCode`, `options` (embedded with `isCorrect`), `expectedOutput`, `expectedFixCode`, `testCases` (embedded with `isHidden`), `referenceExplanation`
- **`assessments`**: `skillId` (ref `Skill`), `title`, `description`, `difficulty`, `durationMinutes`, `passingPercentage`, `questionIds` (ordered refs), `isPublished`
- **`assessmentattempts`**: `userId`, `assessmentId`, `status` (`in_progress` | `submitted` | `evaluated` | `timed_out`), `startedAt`, `expiresAt`, `submittedAt`, `answers`, `totalScore`, `maxScore`, `percentage`, `passed`, `topicBreakdown`
- **`airecommendations`**: `userId`, `attemptId`, `topicId`, `recommendation`, `priority` (MVP 2)
- **`publicprofiles`** & **`evidences`**: shareable student skill profiles and verified assessment proof (MVP 3)
