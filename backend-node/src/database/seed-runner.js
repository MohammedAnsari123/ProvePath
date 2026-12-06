import mongoose from 'mongoose';
import { connectDatabase } from '../config/database.js';
import { seedAchievements } from './seeds/seed-achievements.js';
import { seedAssessments } from './seeds/seed-assessments.js';
import { seedCodingChallenges } from './seeds/seed-coding-challenges.js';
import { seedDevAccounts } from './seeds/seed-dev-accounts.js';
import { seedJavaScriptQuestions } from './seeds/seed-javascript-questions.js';
import { seedLearningResources } from './seeds/seed-learning-resources.js';
import { seedNotifications } from './seeds/seed-notifications.js';
import { seedRoadmaps } from './seeds/seed-roadmaps.js';
import { seedRoles } from './seeds/seed-roles.js';
import { seedSettings } from './seeds/seed-settings.js';
import { seedSkills } from './seeds/seed-skills.js';
import { seedSubscriptions } from './seeds/seed-subscriptions.js';

export async function runDatabaseSeed() {
  await connectDatabase();

  const rolesReport = await seedRoles();
  const skillsReport = await seedSkills();
  const questionsReport = await seedJavaScriptQuestions(skillsReport.topicMap);
  const challengesReport = await seedCodingChallenges(skillsReport.jsSkill, skillsReport.topicMap);
  const assessmentsReport = await seedAssessments(
    skillsReport.jsSkill,
    questionsReport.questionIdsByDifficulty
  );
  const resourcesReport = await seedLearningResources(skillsReport.jsSkill, skillsReport.topicMap);
  const roadmapReport = await seedRoadmaps(skillsReport.jsSkill);
  const subscriptionsReport = await seedSubscriptions();
  const achievementsReport = await seedAchievements();
  const notificationsReport = await seedNotifications();
  const settingsReport = await seedSettings();
  const devAccountsReport = await seedDevAccounts();

  const report = {
    roles: rolesReport,
    skillCategories: skillsReport.categories,
    topics: skillsReport.topics,
    questions: {
      inserted: questionsReport.inserted,
      skipped: questionsReport.skipped,
      total: questionsReport.total,
    },
    codingChallenges: challengesReport,
    assessments: assessmentsReport,
    learningResources: resourcesReport,
    roadmapTemplates: roadmapReport,
    subscriptionPlans: subscriptionsReport,
    achievements: achievementsReport,
    notificationTemplates: notificationsReport,
    systemSettings: settingsReport,
    devAccounts: devAccountsReport,
  };

  console.info('ProvePath Database Initialization Report:');
  console.info(JSON.stringify(report, null, 2));
  return report;
}

if (process.argv[1]?.endsWith('seed-runner.js')) {
  runDatabaseSeed()
    .then(() => mongoose.disconnect())
    .catch((err) => {
      console.error('Database seed failed:', err);
      process.exit(1);
    });
}
