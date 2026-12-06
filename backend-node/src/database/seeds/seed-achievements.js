import { Achievement } from '../../models/Achievement.js';

const ACHIEVEMENTS = [
  { slug: 'first-assessment', title: 'First Proof', description: 'Complete your first skill assessment.', icon: 'award', category: 'assessment', points: 50, criteria: { attemptsCompleted: 1 } },
  { slug: 'passing-score', title: 'Verified Baseline', description: 'Pass any skill assessment with 60% or higher.', icon: 'check-circle', category: 'assessment', points: 100, criteria: { minPercentage: 60 } },
  { slug: 'high-achiever', title: 'Distinction Score', description: 'Score 85% or higher on an assessment.', icon: 'star', category: 'assessment', points: 200, criteria: { minPercentage: 85 } },
  { slug: 'first-coding-pass', title: 'Code Runner', description: 'Pass all test cases in a coding challenge.', icon: 'code', category: 'coding', points: 100, criteria: { codingSolved: 1 } },
  { slug: 'five-coding-challenges', title: 'Problem Solver', description: 'Solve 5 JavaScript coding challenges.', icon: 'terminal', category: 'coding', points: 250, criteria: { codingSolved: 5 } },
  { slug: 'gap-closer', title: 'Gap Closer', description: 'Improve a weak topic score above 70% on reassessment.', icon: 'trending-up', category: 'improvement', points: 150, criteria: { topicImprovedTo: 70 } },
  { slug: 'streak-7', title: '7-Day Momentum', description: 'Practice or assess on 7 consecutive days.', icon: 'flame', category: 'streak', points: 150, criteria: { streakDays: 7 } },
  { slug: 'roadmap-starter', title: 'Roadmap Explorer', description: 'Complete your first learning roadmap stage.', icon: 'map', category: 'improvement', points: 75, criteria: { stagesCompleted: 1 } },
  { slug: 'evidence-builder', title: 'Portfolio Backed', description: 'Add at least 2 verified project evidence links.', icon: 'folder-git', category: 'evidence', points: 100, criteria: { evidenceCount: 2 } },
  { slug: 'public-profile', title: 'Ready to Demonstrate', description: 'Publish your verifiable ProvePath skill profile.', icon: 'share-2', category: 'evidence', points: 50, criteria: { publicProfile: true } },
];

export async function seedAchievements() {
  let inserted = 0;
  let skipped = 0;
  for (const ach of ACHIEVEMENTS) {
    const res = await Achievement.updateOne({ slug: ach.slug }, { $setOnInsert: ach }, { upsert: true });
    if (res.upsertedCount > 0) inserted += 1;
    else skipped += 1;
  }
  return { entity: 'achievements', inserted, skipped, total: await Achievement.countDocuments() };
}
