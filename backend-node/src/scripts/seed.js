import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/database.js';
import { Admin } from '../models/Admin.js';
import { Assessment } from '../models/Assessment.js';
import { AssessmentAttempt } from '../models/AssessmentAttempt.js';
import { Credential } from '../models/Credential.js';
import Evidence from '../models/Evidence.js';
import PublicProfile from '../models/PublicProfile.js';
import { Question } from '../models/Question.js';
import { Skill } from '../models/Skill.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { Topic } from '../models/Topic.js';
import { User } from '../models/User.js';
import { UserSkillProgress } from '../models/UserSkillProgress.js';

export async function runSeed() {
  await connectDatabase();

  const adminPasswordHash = await bcrypt.hash('Admin@1234', 12);
  await Admin.findOneAndUpdate(
    { email: 'admin@provepath.dev' },
    {
      $setOnInsert: {
        name: 'ProvePath Admin',
        email: 'admin@provepath.dev',
        passwordHash: adminPasswordHash,
        role: 'admin',
        isActive: true,
      },
    },
    { upsert: true, new: true }
  );

  const superAdminHash = await bcrypt.hash('SuperAdmin@1234', 12);
  await Admin.findOneAndUpdate(
    { email: 'superadmin@provepath.dev' },
    {
      $setOnInsert: {
        name: 'ProvePath Super Admin',
        email: 'superadmin@provepath.dev',
        passwordHash: superAdminHash,
        role: 'super_admin',
        isActive: true,
      },
    },
    { upsert: true, new: true }
  );

  const studentPasswordHash = await bcrypt.hash('Student@1234', 12);
  const demoStudent = await User.findOneAndUpdate(
    { email: 'student@provepath.dev' },
    {
      $setOnInsert: {
        name: 'Demo Student',
        email: 'student@provepath.dev',
        passwordHash: studentPasswordHash,
        role: 'student',
        status: 'active',
        emailVerified: true,
      },
    },
    { upsert: true, new: true }
  );

  await StudentProfile.findOneAndUpdate(
    { userId: demoStudent._id },
    {
      $setOnInsert: {
        userId: demoStudent._id,
        college: 'Demo Engineering College',
        course: 'Computer Science',
        degree: 'B.Tech',
        semester: 6,
        currentYear: 3,
        graduationYear: 2027,
        technicalInterests: ['JavaScript', 'React', 'Node.js'],
        existingSkills: ['JavaScript', 'HTML/CSS'],
        careerGoals: 'Full-Stack Software Engineer',
        onboardingCompleted: true,
      },
    },
    { upsert: true, new: true }
  );

  const jsSkill = await Skill.findOneAndUpdate(
    { slug: 'javascript' },
    {
      $setOnInsert: {
        slug: 'javascript',
        name: 'JavaScript',
        description:
          'Core JavaScript fundamentals, async programming, closures, DOM logic, and practical problem solving.',
        status: 'active',
        displayOrder: 1,
      },
    },
    { upsert: true, new: true }
  );

  await Skill.findOneAndUpdate(
    { slug: 'react' },
    {
      $setOnInsert: {
        slug: 'react',
        name: 'React',
        description: 'Component architecture, hooks, state management, and rendering patterns.',
        status: 'active',
        displayOrder: 2,
      },
    },
    { upsert: true, new: true }
  );

  const topicDefs = [
    {
      slug: 'variables-and-types',
      name: 'Variables & Types',
      description: 'Primitives, coercion, typeof, let/const',
      displayOrder: 1,
    },
    {
      slug: 'closures-and-scope',
      name: 'Closures & Scope',
      description: 'Lexical scope, closures, hoisting',
      displayOrder: 2,
    },
    {
      slug: 'async-and-promises',
      name: 'Async & Promises',
      description: 'Event loop, Promises, async/await',
      displayOrder: 3,
    },
    {
      slug: 'array-methods',
      name: 'Array Methods',
      description: 'map, filter, reduce, immutability',
      displayOrder: 4,
    },
  ];

  const topics = {};
  for (const t of topicDefs) {
    topics[t.slug] = await Topic.findOneAndUpdate(
      { skillId: jsSkill._id, slug: t.slug },
      { $setOnInsert: { ...t, skillId: jsSkill._id } },
      { upsert: true, new: true }
    );
  }

  const existingQuestions = await Question.find({
    topicId: { $in: Object.values(topics).map((t) => t._id) },
  });
  let questionIds = existingQuestions.map((q) => q._id);

  if (questionIds.length === 0) {
    const created = await Question.insertMany([
      {
        topicId: topics['variables-and-types']._id,
        type: 'mcq',
        difficulty: 'beginner',
        marks: 1,
        prompt: 'What does `typeof null` evaluate to in JavaScript?',
        options: [
          { label: 'A', text: '"null"', isCorrect: false },
          { label: 'B', text: '"object"', isCorrect: true },
          { label: 'C', text: '"undefined"', isCorrect: false },
          { label: 'D', text: '"number"', isCorrect: false },
        ],
        referenceExplanation:
          'In JavaScript, typeof null returns "object" due to a historic language quirk.',
      },
      {
        topicId: topics['closures-and-scope']._id,
        type: 'output_prediction',
        difficulty: 'beginner',
        marks: 2,
        prompt: 'What is printed to the console?',
        codeSnippet:
          'function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = makeCounter();\nconsole.log(next(), next());',
        expectedOutput: '1 2',
        referenceExplanation:
          'The returned arrow function closes over `count`, incrementing it across calls.',
      },
      {
        topicId: topics['async-and-promises']._id,
        type: 'output_prediction',
        difficulty: 'intermediate',
        marks: 2,
        prompt: 'What order of numbers is logged?',
        codeSnippet:
          'console.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);',
        expectedOutput: '1 4 3 2',
        referenceExplanation:
          'Synchronous logs run first (1, 4), then microtasks (3), then macrotasks (2).',
      },
      {
        topicId: topics['array-methods']._id,
        type: 'mcq',
        difficulty: 'beginner',
        marks: 1,
        prompt:
          'Which Array method returns a new array containing only elements that pass a predicate?',
        options: [
          { label: 'A', text: 'forEach', isCorrect: false },
          { label: 'B', text: 'reduce', isCorrect: false },
          { label: 'C', text: 'filter', isCorrect: true },
          { label: 'D', text: 'findIndex', isCorrect: false },
        ],
        referenceExplanation:
          'Array.prototype.filter creates a shallow copy containing elements where the callback returns truthy.',
      },
      {
        topicId: topics['array-methods']._id,
        type: 'coding',
        difficulty: 'beginner',
        marks: 3,
        prompt: 'Write a function `sumEven(nums)` that returns the sum of all even numbers in an array.',
        starterCode: 'function sumEven(nums) {\n  // your code here\n}\nconsole.log(sumEven([1, 2, 3, 4]));',
        testCases: [
          { input: '[1, 2, 3, 4]', expectedOutput: '6', isHidden: false },
          { input: '[5, 7]', expectedOutput: '0', isHidden: true },
        ],
        referenceExplanation: 'Filter for `n % 2 === 0` and sum with `reduce`.',
      },
    ]);
    questionIds = created.map((q) => q._id);
  }

  const coreAssessment = await Assessment.findOneAndUpdate(
    { skillId: jsSkill._id, title: 'JavaScript Core Assessment' },
    {
      $setOnInsert: {
        skillId: jsSkill._id,
        title: 'JavaScript Core Assessment',
        description:
          'Evaluate practical JavaScript fundamentals across types, closures, async execution, and arrays.',
        difficulty: 'beginner',
        durationMinutes: 25,
        passingPercentage: 60,
        questionIds,
        isPublished: true,
      },
    },
    { upsert: true, new: true }
  );

  let sampleAttempt = await AssessmentAttempt.findOne({
    userId: demoStudent._id,
    assessmentId: coreAssessment._id,
    status: 'evaluated',
  });

  if (!sampleAttempt) {
    sampleAttempt = await AssessmentAttempt.create({
      userId: demoStudent._id,
      assessmentId: coreAssessment._id,
      status: 'evaluated',
      answers: [],
      totalScore: 5,
      maxScore: 6,
      percentage: 83,
      passed: true,
      expiresAt: new Date(Date.now() + 25 * 60 * 1000),
      topicBreakdown: [
        { topicId: topics['variables-and-types']._id, score: 1, maxScore: 1, percentage: 100 },
        { topicId: topics['closures-and-scope']._id, score: 2, maxScore: 2, percentage: 100 },
        { topicId: topics['async-and-promises']._id, score: 0, maxScore: 2, percentage: 0 },
        { topicId: topics['array-methods']._id, score: 1, maxScore: 1, percentage: 100 },
      ],
      submittedAt: new Date(),
    });
  }

  await UserSkillProgress.findOneAndUpdate(
    { userId: demoStudent._id, skillId: jsSkill._id },
    {
      $setOnInsert: {
        userId: demoStudent._id,
        skillId: jsSkill._id,
        latestScore: 83,
        bestScore: 83,
        attemptsCount: 1,
        lastAttemptAt: new Date(),
      },
    },
    { upsert: true, new: true }
  );

  await Credential.findOneAndUpdate(
    { verificationCode: 'PP-JS-DEMO-2026' },
    {
      $setOnInsert: {
        userId: demoStudent._id,
        skillId: jsSkill._id,
        attemptId: sampleAttempt._id,
        verificationCode: 'PP-JS-DEMO-2026',
        title: 'JavaScript Core Assessment Verified',
        scorePercentage: 83,
      },
    },
    { upsert: true, new: true }
  );

  await PublicProfile.findOneAndUpdate(
    { userId: demoStudent._id },
    {
      $setOnInsert: {
        userId: demoStudent._id,
        username: 'demo-student',
        isPublic: true,
        headline: 'CS Student | JavaScript & Full-Stack Developer',
        bio: 'Building practical web applications and proving skills on ProvePath.',
      },
    },
    { upsert: true, new: true }
  );

  await Evidence.findOneAndUpdate(
    { userId: demoStudent._id, title: 'ProvePath Portfolio API' },
    {
      $setOnInsert: {
        userId: demoStudent._id,
        type: 'project',
        title: 'ProvePath Portfolio API',
        description: 'REST API built with Node.js, Express, and MongoDB.',
        url: 'https://github.com/demo-student/portfolio-api',
        verificationStatus: 'verified',
      },
    },
    { upsert: true, new: true }
  );

  console.info('ProvePath development seed complete.');
}

if (process.argv[1]?.endsWith('seed.js')) {
  runSeed()
    .then(() => mongoose.disconnect())
    .catch((err) => {
      console.error('Seed failed:', err);
      process.exit(1);
    });
}
