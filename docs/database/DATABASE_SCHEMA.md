# ProvePath — Database Schema (PostgreSQL / Neon + Drizzle ORM)

All tables use `uuid` primary keys (`defaultRandom()`), explicit foreign keys, indexes on lookup columns, and `created_at` / `updated_at` timestamps.

## Core Tables (27 Normalized Tables)
1. `users` — `id`, `name`, `email` (unique), `password_hash`, `role` (`STUDENT` | `ADMIN` | `SUPER_ADMIN`), `email_verified`, `status` (`ACTIVE` | `SUSPENDED`)
2. `student_profiles` — `id`, `user_id` (FK → `users`, unique), `college`, `degree`, `semester`, `graduation_year`, `technical_interests`, `career_goals`, `onboarding_completed`
3. `user_preferences` — `id`, `user_id` (FK → `users`, unique), `theme`, `email_notifications`, `public_profile_enabled`
4. `refresh_tokens` — `id`, `user_id` (FK → `users`), `token_hash`, `expires_at`, `revoked_at`
5. `skills` — `id`, `slug` (unique), `name`, `category`, `description`, `status`, `display_order`
6. `topics` — `id`, `skill_id` (FK → `skills`), `parent_topic_id` (self-FK), `slug`, `name`, `difficulty`, `display_order`
7. `questions` — `id`, `topic_id` (FK → `topics`), `type` (`MCQ` | `MULTI_MCQ` | `TRUE_FALSE` | `CODE_COMPLETION` | `CODING`), `difficulty`, `marks`, `prompt`, `code_snippet`, `starter_code`, `explanation`
8. `question_options` — `id`, `question_id` (FK → `questions`), `label`, `is_correct`, `display_order`
9. `coding_test_cases` — `id`, `question_id` (FK → `questions`), `input`, `expected_output`, `is_hidden`
10. `assessments` — `id`, `skill_id` (FK → `skills`), `title`, `description`, `difficulty`, `duration_minutes`, `passing_percentage`, `randomize_questions`, `status`
11. `assessment_questions` — `id`, `assessment_id` (FK → `assessments`), `question_id` (FK → `questions`), `question_snapshot` (jsonb), `display_order`, `marks`
12. `assessment_attempts` — `id`, `user_id` (FK → `users`), `assessment_id` (FK → `assessments`), `status`, `started_at`, `expires_at`, `submitted_at`
13. `submissions` — `id`, `attempt_id` (FK → `assessment_attempts`), `question_id` (FK → `questions`), `selected_option_ids`, `answer_text`, `source_code`, `language_id`, `marked_for_review`
14. `execution_results` — `id`, `submission_id` (FK → `submissions`), `judge0_token`, `status`, `stdout`, `stderr`, `execution_time_ms`, `passed_cases`, `total_cases`
15. `assessment_results` — `id`, `attempt_id` (FK → `assessment_attempts`, unique), `total_score`, `max_score`, `percentage`, `passed`, `performance_tier`
16. `topic_performance` — `id`, `result_id` (FK → `assessment_results`), `topic_id` (FK → `topics`), `score`, `max_score`, `percentage`
17. `ai_feedback` — `id`, `attempt_id` (FK → `assessment_attempts`), `question_id` (FK → `questions`), `provider`, `explanation`, `key_takeaway`
18. `skill_gaps` — `id`, `user_id` (FK → `users`), `skill_id` (FK → `skills`), `topic_id` (FK → `topics`), `proficiency_score`, `priority`
19. `learning_roadmaps` — `id`, `user_id` (FK → `users`), `skill_id` (FK → `skills`), `title`, `estimated_hours`
20. `roadmap_tasks` — `id`, `roadmap_id` (FK → `learning_roadmaps`), `topic_id` (FK → `topics`), `title`, `status`, `due_date`
21. `practice_attempts` — `id`, `user_id` (FK → `users`), `question_id` (FK → `questions`), `is_correct`, `submitted_answer`
22. `user_skill_progress` — `id`, `user_id` (FK → `users`), `skill_id` (FK → `skills`), `latest_score`, `best_score`, `attempts_count`
23. `evidence` — `id`, `user_id` (FK → `users`), `skill_id` (FK → `skills`), `title`, `description`, `github_url`, `live_url`, `tech_stack`, `document_key`
24. `credentials` — `id`, `user_id` (FK → `users`), `skill_id` (FK → `skills`), `attempt_id` (FK → `assessment_attempts`), `verification_code` (unique), `issued_at`, `revoked_at`
25. `subscriptions` — `id`, `user_id` (FK → `users`), `plan`, `status`, `current_period_end`
26. `payments` — `id`, `user_id` (FK → `users`), `razorpay_order_id`, `razorpay_payment_id`, `amount_paise`, `status`
27. `audit_logs` — `id`, `actor_id` (FK → `users`), `action`, `target_type`, `target_id`, `metadata` (jsonb), `ip_address`
