import assert from 'node:assert/strict';
import test from 'node:test';
import mongoose from 'mongoose';

import { Role } from '../src/models/Role.js';
import { SkillCategory } from '../src/models/SkillCategory.js';
import { CodingChallenge } from '../src/models/CodingChallenge.js';
import { LearningResource } from '../src/models/LearningResource.js';
import { RoadmapTemplate } from '../src/models/RoadmapTemplate.js';
import { SubscriptionPlan } from '../src/models/SubscriptionPlan.js';
import { Achievement } from '../src/models/Achievement.js';
import { NotificationTemplate } from '../src/models/NotificationTemplate.js';
import { SystemSetting } from '../src/models/SystemSetting.js';
import { Institution } from '../src/models/Institution.js';
import { RecruiterProfile } from '../src/models/RecruiterProfile.js';
import { Admin } from '../src/models/Admin.js';
import { Skill } from '../src/models/Skill.js';

const oid = () => new mongoose.Types.ObjectId();

test('Role model validates required fields and scope enum', () => {
  const valid = new Role({
    name: 'content_admin',
    displayName: 'Content Administrator',
    scope: 'admin',
    permissions: ['skills:write'],
  });
  assert.equal(valid.validateSync(), undefined);

  const invalid = new Role({ name: 'bad', displayName: 'Bad', scope: 'invalid_scope' });
  assert.ok(invalid.validateSync()?.errors?.scope);
});

test('SkillCategory model validates required fields and status enum', () => {
  const valid = new SkillCategory({
    name: 'Programming & Software Development',
    slug: 'programming-software-development',
    description: 'Core programming skills',
    status: 'active',
  });
  assert.equal(valid.validateSync(), undefined);

  const invalid = new SkillCategory({ name: 'Missing slug' });
  assert.ok(invalid.validateSync()?.errors?.slug);
});

test('CodingChallenge model validates difficulty enum, testCases, and refs', () => {
  const valid = new CodingChallenge({
    slug: 'two-sum-js',
    title: 'Two Sum',
    description: 'Find two numbers that add up to target',
    problemStatement: 'Given an array of integers...',
    difficulty: 'beginner',
    skillId: oid(),
    topicId: oid(),
    starterCode: 'function twoSum(nums, target) {}',
    functionSignature: 'twoSum(nums, target)',
    testCases: [{ input: '[2,7,11,15], 9', expectedOutput: '[0,1]', isHidden: false }],
  });
  assert.equal(valid.validateSync(), undefined);

  const invalid = new CodingChallenge({
    slug: 'bad-diff',
    title: 'Bad',
    description: 'd',
    problemStatement: 'p',
    difficulty: 'easy',
    skillId: oid(),
    topicId: oid(),
    starterCode: 'x',
    functionSignature: 'x()',
  });
  assert.ok(invalid.validateSync()?.errors?.difficulty);
});

test('LearningResource model validates resourceType and required fields', () => {
  const valid = new LearningResource({
    title: 'MDN Closures',
    description: 'Guide to closures in JS',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures',
    resourceType: 'documentation',
    skillId: oid(),
    topicId: oid(),
    provider: 'MDN Web Docs',
  });
  assert.equal(valid.validateSync(), undefined);

  const invalid = new LearningResource({
    title: 'Bad Type',
    description: 'd',
    url: 'https://example.com',
    resourceType: 'podcast',
    skillId: oid(),
    topicId: oid(),
    provider: 'Example',
  });
  assert.ok(invalid.validateSync()?.errors?.resourceType);
});

test('RoadmapTemplate model validates stages and required fields', () => {
  const valid = new RoadmapTemplate({
    slug: 'javascript-mastery',
    title: 'JavaScript Mastery Roadmap',
    description: '8-stage JS roadmap',
    skillId: oid(),
    stages: [{ stageNumber: 1, title: 'Foundations', topicSlugs: ['variables-data-types'] }],
  });
  assert.equal(valid.validateSync(), undefined);

  const invalid = new RoadmapTemplate({ title: 'Missing slug & skillId' });
  assert.ok(invalid.validateSync()?.errors?.slug);
});

test('SubscriptionPlan model validates non-negative integer paise pricing', () => {
  const valid = new SubscriptionPlan({
    slug: 'pro',
    name: 'Pro',
    pricePaise: 49900,
    billingCycle: 'monthly',
    status: 'published',
  });
  assert.equal(valid.validateSync(), undefined);

  const invalid = new SubscriptionPlan({
    slug: 'neg',
    name: 'Negative',
    pricePaise: -100,
  });
  assert.ok(invalid.validateSync()?.errors?.pricePaise);
});

test('Achievement model validates category enum and required fields', () => {
  const valid = new Achievement({
    slug: 'first-assessment',
    title: 'First Proof',
    description: 'Complete your first assessment',
    category: 'assessment',
    points: 50,
  });
  assert.equal(valid.validateSync(), undefined);

  const invalid = new Achievement({
    slug: 'bad-cat',
    title: 'Bad',
    description: 'd',
    category: 'unknown',
  });
  assert.ok(invalid.validateSync()?.errors?.category);
});

test('NotificationTemplate model validates category enum and templates', () => {
  const valid = new NotificationTemplate({
    key: 'assessment_completed',
    category: 'assessments',
    titleTemplate: 'Assessment Completed',
    bodyTemplate: 'You scored {{score}}% on {{title}}.',
  });
  assert.equal(valid.validateSync(), undefined);

  const invalid = new NotificationTemplate({
    key: 'bad',
    category: 'marketing',
    titleTemplate: 't',
    bodyTemplate: 'b',
  });
  assert.ok(invalid.validateSync()?.errors?.category);
});

test('SystemSetting model validates key, value, and category enum', () => {
  const valid = new SystemSetting({
    key: 'assessment.passing_percentage',
    value: 70,
    category: 'assessment',
  });
  assert.equal(valid.validateSync(), undefined);

  const invalid = new SystemSetting({
    key: 'bad.cat',
    value: true,
    category: 'invalid',
  });
  assert.ok(invalid.validateSync()?.errors?.category);
});

test('Institution and RecruiterProfile models validate required fields', () => {
  const inst = new Institution({
    name: 'Demo Institute of Technology',
    code: 'DIT01',
    status: 'active',
  });
  assert.equal(inst.validateSync(), undefined);

  const rec = new RecruiterProfile({
    userId: oid(),
    companyName: 'Acme Corp',
  });
  assert.equal(rec.validateSync(), undefined);

  const badInst = new Institution({ name: 'No Code' });
  assert.ok(badInst.validateSync()?.errors?.code);
});

test('Extended Admin roles and Skill category/availability fields validate cleanly', () => {
  for (const role of ['admin', 'super_admin', 'content_admin', 'assessment_manager', 'support_admin']) {
    const admin = new Admin({
      name: 'Test Admin',
      email: `${role}@provepath.local`,
      passwordHash: 'hashed',
      role,
    });
    assert.equal(admin.validateSync(), undefined);
  }

  const skill = new Skill({
    slug: 'javascript',
    name: 'JavaScript',
    description: 'JS skill',
    categoryId: oid(),
    levels: ['beginner', 'intermediate', 'advanced'],
    assessmentAvailable: true,
    resourceAvailable: true,
  });
  assert.equal(skill.validateSync(), undefined);
});
