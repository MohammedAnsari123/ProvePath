import { NotificationTemplate } from '../../models/NotificationTemplate.js';

const TEMPLATES = [
  { key: 'welcome_student', category: 'account', titleTemplate: 'Welcome to ProvePath, {{name}}', bodyTemplate: 'Complete onboarding and take your first JavaScript skill assessment.' },
  { key: 'email_verification', category: 'account', titleTemplate: 'Verify your email address', bodyTemplate: 'Confirm your email to unlock credential sharing.' },
  { key: 'assessment_started', category: 'assessments', titleTemplate: 'Assessment started: {{title}}', bodyTemplate: 'Your timer is active. Answers autosave as you progress.' },
  { key: 'assessment_evaluated', category: 'assessments', titleTemplate: 'Results ready: {{title}}', bodyTemplate: 'You scored {{percentage}}%. View your topic breakdown and report.' },
  { key: 'assessment_timed_out', category: 'assessments', titleTemplate: 'Assessment time expired', bodyTemplate: 'Your attempt for {{title}} reached its deadline.' },
  { key: 'skill_gap_detected', category: 'learning', titleTemplate: 'Focus area detected: {{topic}}', bodyTemplate: 'Your score in {{topic}} is below 60%. Practice targeted exercises.' },
  { key: 'roadmap_milestone', category: 'learning', titleTemplate: 'Roadmap milestone unlocked', bodyTemplate: 'You completed stage {{stage}} of your JavaScript roadmap.' },
  { key: 'reassessment_ready', category: 'learning', titleTemplate: 'Ready for reassessment', bodyTemplate: 'Retake {{skill}} to measure your improvement.' },
  { key: 'credential_issued', category: 'achievements', titleTemplate: 'Credential issued: {{title}}', bodyTemplate: 'Verification ID {{code}} is now active.' },
  { key: 'system_maintenance', category: 'system', titleTemplate: 'Scheduled maintenance', bodyTemplate: 'Platform maintenance window scheduled at {{time}}.' },
];

export async function seedNotifications() {
  let inserted = 0;
  let skipped = 0;
  for (const tpl of TEMPLATES) {
    const res = await NotificationTemplate.updateOne(
      { key: tpl.key },
      { $setOnInsert: tpl },
      { upsert: true }
    );
    if (res.upsertedCount > 0) inserted += 1;
    else skipped += 1;
  }
  return { entity: 'notification_templates', inserted, skipped, total: await NotificationTemplate.countDocuments() };
}
