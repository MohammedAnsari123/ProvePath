import { Assessment } from '../../models/Assessment.js';

export async function seedAssessments(jsSkill, questionIdsByDifficulty) {
  const templates = [
    {
      title: 'JavaScript Fundamentals',
      description:
        'Structured beginner assessment covering JavaScript syntax, variables, types, operators, conditionals, loops, functions, and basic arrays.',
      difficulty: 'beginner',
      durationMinutes: 30,
      passingPercentage: 60,
      questionIds: (questionIdsByDifficulty.beginner || []).slice(0, 20),
      isPublished: true,
    },
    {
      title: 'JavaScript Intermediate',
      description:
        'Intermediate evaluation of scope, hoisting, closures, array methods, ES6+ features, Promises, async/await, and debugging.',
      difficulty: 'intermediate',
      durationMinutes: 40,
      passingPercentage: 60,
      questionIds: (questionIdsByDifficulty.intermediate || []).slice(0, 20),
      isPublished: true,
    },
    {
      title: 'JavaScript Advanced',
      description:
        'Advanced assessment covering event loop microtasks, closure memory, prototypes, async concurrency, and algorithmic problem solving.',
      difficulty: 'advanced',
      durationMinutes: 45,
      passingPercentage: 65,
      questionIds: (questionIdsByDifficulty.advanced || []).slice(0, 20),
      isPublished: true,
    },
  ];

  let inserted = 0;
  let skipped = 0;

  for (const tpl of templates) {
    const res = await Assessment.updateOne(
      { skillId: jsSkill._id, title: tpl.title },
      { $setOnInsert: { ...tpl, skillId: jsSkill._id } },
      { upsert: true }
    );
    if (res.upsertedCount > 0) inserted += 1;
    else skipped += 1;
  }

  return { entity: 'assessments', inserted, skipped, total: await Assessment.countDocuments() };
}
