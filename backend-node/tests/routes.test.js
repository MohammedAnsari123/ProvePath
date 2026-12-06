import assert from 'node:assert/strict';
import http from 'node:http';
import { Duplex } from 'node:stream';
import test from 'node:test';
import jwt from 'jsonwebtoken';
import { createApp } from '../src/server.js';
import { env } from '../src/config/env.js';
import * as authController from '../src/controllers/auth.controller.js';
import * as usersController from '../src/controllers/users.controller.js';
import * as skillsController from '../src/controllers/skills.controller.js';
import * as topicsController from '../src/controllers/topics.controller.js';
import * as questionsController from '../src/controllers/questions.controller.js';
import * as assessmentsController from '../src/controllers/assessments.controller.js';
import * as attemptsController from '../src/controllers/attempts.controller.js';
import * as submissionsController from '../src/controllers/submissions.controller.js';
import * as resultsController from '../src/controllers/results.controller.js';
import * as improvementController from '../src/controllers/improvement.controller.js';
import * as analyticsController from '../src/controllers/analytics.controller.js';
import * as evidenceController from '../src/controllers/evidence.controller.js';
import * as publicProfilesController from '../src/controllers/publicProfiles.controller.js';
import * as adminController from '../src/controllers/admin.controller.js';
import { User } from '../src/models/User.js';
import { Admin } from '../src/models/Admin.js';
import { StudentProfile } from '../src/models/StudentProfile.js';
import { RefreshToken } from '../src/models/RefreshToken.js';
import { AuditLog } from '../src/models/AuditLog.js';
import { Credential } from '../src/models/Credential.js';
import { Skill } from '../src/models/Skill.js';
import { Topic } from '../src/models/Topic.js';
import { Question } from '../src/models/Question.js';
import { Assessment } from '../src/models/Assessment.js';
import { AssessmentAttempt } from '../src/models/AssessmentAttempt.js';
import Evidence from '../src/models/Evidence.js';
import PublicProfile from '../src/models/PublicProfile.js';
import Submission from '../src/models/Submission.js';

const app = createApp();
const studentToken = jwt.sign(
  { id: '507f1f77bcf86cd799439011', role: 'student', email: 'student@provepath.dev' },
  env.JWT_SECRET,
  { expiresIn: '1h' }
);

function inject(method, url, { headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const payload = body !== undefined ? JSON.stringify(body) : null;
    const socket = new Duplex({
      read() {},
      write(chunk, encoding, cb) {
        cb();
      },
    });
    const req = new http.IncomingMessage(socket);
    req.method = method;
    req.url = url;
    req.headers = {
      host: 'localhost',
      ...Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])),
    };
    if (payload !== null) {
      req.headers['content-type'] = 'application/json';
      req.headers['content-length'] = Buffer.byteLength(payload).toString();
    }

    const res = new http.ServerResponse(req);
    const chunks = [];
    const origWrite = res.write.bind(res);
    const origEnd = res.end.bind(res);
    res.write = (chunk, encoding, cb) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding));
      return origWrite(chunk, encoding, cb);
    };
    res.end = (chunk, encoding, cb) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding));
      const raw = Buffer.concat(chunks).toString('utf8');
      let json = null;
      try {
        json = JSON.parse(raw);
      } catch {
        // non-json response
      }
      resolve({ status: res.statusCode, body: json, raw });
      return origEnd(chunk, encoding, cb);
    };

    app(req, res, (err) => {
      if (err) reject(err);
    });

    if (payload !== null) {
      req.push(payload);
    }
    req.push(null);
  });
}

function createMockRes() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

test('Health and 404 routes respond with expected status codes', async () => {
  const healthRes = await inject('GET', '/health');
  assert.equal(healthRes.status, 200);
  assert.equal(healthRes.body.success, true);
  assert.equal(healthRes.body.data.status, 'ok');

  const apiHealthRes = await inject('GET', '/api/v1/health');
  assert.equal(apiHealthRes.status, 200);

  const notFoundRes = await inject('GET', '/api/v1/does-not-exist');
  assert.equal(notFoundRes.status, 404);
});

test('Auth validation middleware rejects invalid register and login payloads', async () => {
  const regRes = await inject('POST', '/api/v1/auth/register', {
    body: { name: 'A', email: 'bad-email', password: '123' },
  });
  assert.equal(regRes.status, 400);

  const loginRes = await inject('POST', '/api/v1/auth/login', {
    body: { email: 'not-an-email' },
  });
  assert.equal(loginRes.status, 400);
});

test('Protected routes reject unauthenticated requests with 401', async () => {
  const protectedEndpoints = [
    ['GET', '/api/v1/auth/me'],
    ['GET', '/api/v1/users/profile'],
    ['GET', '/api/v1/assessments/skill/javascript'],
    ['POST', '/api/v1/attempts/assessment/507f1f77bcf86cd799439011/start'],
    ['POST', '/api/v1/submissions'],
    ['GET', '/api/v1/results/507f1f77bcf86cd799439011'],
    ['GET', '/api/v1/improvement/gaps'],
    ['GET', '/api/v1/analytics/history'],
    ['GET', '/api/v1/evidence'],
    ['PUT', '/api/v1/profiles/me'],
    ['GET', '/api/v1/admin/dashboard'],
  ];

  for (const [method, path] of protectedEndpoints) {
    const res = await inject(method, path);
    assert.equal(res.status, 401, `Expected 401 for ${method} ${path}, got ${res.status}`);
  }
});

test('Admin-only routes reject student role with 403', async () => {
  const adminEndpoints = [
    ['GET', '/api/v1/admin/dashboard'],
    ['GET', '/api/v1/admin/students'],
    ['GET', '/api/v1/admin/attempts'],
    ['POST', '/api/v1/skills'],
    ['POST', '/api/v1/topics'],
    ['POST', '/api/v1/questions'],
    ['POST', '/api/v1/assessments'],
  ];

  for (const [method, path] of adminEndpoints) {
    const res = await inject(method, path, {
      headers: { Authorization: `Bearer ${studentToken}` },
      body: method === 'POST' ? {} : undefined,
    });
    assert.equal(res.status, 403, `Expected 403 for ${method} ${path}, got ${res.status}`);
  }
});

test('All 14 controllers execute successfully with mocked Mongoose queries', async (t) => {
  // 1. authController.getMe
  t.mock.method(User, 'findById', () => ({
    select: async () => ({ _id: 'u1', name: 'Test User', email: 'test@provepath.dev' }),
  }));
  const authRes = createMockRes();
  await authController.getMe({ user: { id: 'u1' } }, authRes, (e) => {
    throw e;
  });
  assert.equal(authRes.statusCode, 200);
  assert.equal(authRes.body.data.email, 'test@provepath.dev');

  // 2. usersController.getProfile
  t.mock.method(StudentProfile, 'findOne', async () => ({
    college: 'MIT',
    onboardingCompleted: true,
  }));
  const userRes = createMockRes();
  await usersController.getProfile({ user: { id: 'u1' } }, userRes, (e) => {
    throw e;
  });
  assert.equal(userRes.statusCode, 200);
  assert.equal(userRes.body.data.profile.college, 'MIT');

  // 3. skillsController.getAllSkills
  t.mock.method(Skill, 'find', () => ({
    sort: async () => [{ _id: 's1', name: 'JavaScript', slug: 'javascript' }],
  }));
  const skillRes = createMockRes();
  await skillsController.getAllSkills({}, skillRes, (e) => {
    throw e;
  });
  assert.equal(skillRes.statusCode, 200);
  assert.equal(skillRes.body.data.length, 1);

  // 4. topicsController.getTopicsBySkill
  t.mock.method(Topic, 'find', () => ({
    sort: async () => [{ _id: 't1', name: 'Closures', slug: 'closures' }],
  }));
  const topicRes = createMockRes();
  await topicsController.getTopicsBySkill({ params: { skillId: 's1' } }, topicRes, (e) => {
    throw e;
  });
  assert.equal(topicRes.statusCode, 200);
  assert.equal(topicRes.body.data[0].name, 'Closures');

  // 5. questionsController.getQuestionsByTopic
  t.mock.method(Question, 'find', () => ({
    select: async () => [{ _id: 'q1', type: 'mcq', prompt: 'What is typeof null?' }],
  }));
  const qRes = createMockRes();
  await questionsController.getQuestionsByTopic({ params: { topicId: 't1' } }, qRes, (e) => {
    throw e;
  });
  assert.equal(qRes.statusCode, 200);
  assert.equal(qRes.body.data[0].type, 'mcq');

  // 6. assessmentsController.getAssessmentsBySkill
  t.mock.method(Assessment, 'find', () => ({
    sort: async () => [{ _id: 'a1', title: 'JS Core', difficulty: 'beginner' }],
  }));
  const assessRes = createMockRes();
  await assessmentsController.getAssessmentsBySkill(
    { params: { skillId: '507f1f77bcf86cd799439011' } },
    assessRes,
    (e) => {
      throw e;
    }
  );
  assert.equal(assessRes.statusCode, 200);
  assert.equal(assessRes.body.data[0].title, 'JS Core');

  // 7. attemptsController.getActiveAttempt
  t.mock.method(AssessmentAttempt, 'findOne', async () => ({
    _id: 'att1',
    status: 'in_progress',
  }));
  const attRes = createMockRes();
  await attemptsController.getActiveAttempt(
    { user: { id: 'u1' }, params: { assessmentId: 'a1' } },
    attRes,
    (e) => {
      throw e;
    }
  );
  assert.equal(attRes.statusCode, 200);
  assert.equal(attRes.body.data._id, 'att1');

  // 8. submissionsController.getSubmission
  t.mock.method(Submission, 'findOne', async () => ({ _id: 'sub1', status: 'Accepted' }));
  const subRes = createMockRes();
  await submissionsController.getSubmission(
    { user: { id: 'u1' }, params: { id: 'sub1' } },
    subRes,
    (e) => {
      throw e;
    }
  );
  assert.equal(subRes.statusCode, 200);
  assert.equal(subRes.body.data.status, 'Accepted');

  // 9. resultsController.getResult
  t.mock.method(AssessmentAttempt, 'findOne', () => ({
    populate: () => ({
      populate: async () => ({ _id: 'att1', percentage: 85, passed: true }),
    }),
  }));
  const resResult = createMockRes();
  await resultsController.getResult(
    { user: { id: 'u1' }, params: { attemptId: 'att1' } },
    resResult,
    (e) => {
      throw e;
    }
  );
  assert.equal(resResult.statusCode, 200);
  assert.equal(resResult.body.data.percentage, 85);

  // 10. improvementController.getSkillGaps
  t.mock.method(AssessmentAttempt, 'find', () => ({
    sort: () => ({
      limit: async () => [],
    }),
  }));
  const impRes = createMockRes();
  await improvementController.getSkillGaps({ user: { id: 'u1' } }, impRes, (e) => {
    throw e;
  });
  assert.equal(impRes.statusCode, 200);
  assert.deepEqual(impRes.body.data, []);

  // 11. analyticsController.getHistory
  t.mock.method(AssessmentAttempt, 'find', () => ({
    populate: () => ({
      sort: () => ({
        skip: () => ({
          limit: async () => [{ _id: 'att1', percentage: 80 }],
        }),
      }),
    }),
  }));
  t.mock.method(AssessmentAttempt, 'countDocuments', async () => 1);
  const anaRes = createMockRes();
  await analyticsController.getHistory({ user: { id: 'u1' }, query: {} }, anaRes, (e) => {
    throw e;
  });
  assert.equal(anaRes.statusCode, 200);
  assert.equal(anaRes.body.data.total, 1);

  // 12. evidenceController.getEvidences
  t.mock.method(Evidence, 'find', () => ({
    sort: async () => [{ _id: 'ev1', title: 'Portfolio' }],
  }));
  const evRes = createMockRes();
  await evidenceController.getEvidences({ user: { id: 'u1' } }, evRes, (e) => {
    throw e;
  });
  assert.equal(evRes.statusCode, 200);
  assert.equal(evRes.body.data[0].title, 'Portfolio');

  // 13. publicProfilesController.getPublicProfile
  t.mock.method(PublicProfile, 'findOne', async () => ({
    userId: '507f1f77bcf86cd799439011',
    username: 'rahul',
    isPublic: true,
  }));
  t.mock.method(Credential, 'find', () => ({
    populate: async () => [],
  }));
  const pubRes = createMockRes();
  await publicProfilesController.getPublicProfile({ params: { username: 'rahul' } }, pubRes, (e) => {
    throw e;
  });
  assert.equal(pubRes.statusCode, 200);
  assert.equal(pubRes.body.data.profile.username, 'rahul');

  // 14. adminController.getDashboard
  t.mock.method(User, 'countDocuments', async () => 10);
  t.mock.method(AssessmentAttempt, 'countDocuments', async () => 25);
  t.mock.method(Assessment, 'countDocuments', async () => 3);
  t.mock.method(Skill, 'countDocuments', async () => 2);
  const admRes = createMockRes();
  await adminController.getDashboard({}, admRes, (e) => {
    throw e;
  });
  assert.equal(admRes.statusCode, 200);
  assert.deepEqual(admRes.body.data, {
    totalStudents: 10,
    totalAttempts: 25,
    totalAssessments: 3,
    totalSkills: 2,
  });
});

test('StudentProfile validates with only userId during registration and Admin uses separate schema', async (t) => {
  const profileDoc = new StudentProfile({ userId: '507f1f77bcf86cd799439011' });
  await profileDoc.validate();
  assert.equal(profileDoc.onboardingCompleted, false);

  const adminDoc = new Admin({
    name: 'Super Admin',
    email: 'admin@provepath.dev',
    passwordHash: 'hashed-pw',
  });
  await adminDoc.validate();
  assert.equal(adminDoc.role, 'admin');
  assert.equal(Admin.collection.collectionName, 'admins');
  assert.equal(User.collection.collectionName, 'users');

  t.mock.method(Admin, 'findById', () => ({
    select: async () => ({ _id: 'adm1', name: 'Super Admin', email: 'admin@provepath.dev', role: 'admin' }),
  }));
  const meRes = createMockRes();
  await authController.getMe({ user: { id: 'adm1', role: 'admin' } }, meRes, (e) => {
    throw e;
  });
  assert.equal(meRes.statusCode, 200);
  assert.equal(meRes.body.data.role, 'admin');
});

test('End-to-end HTTP register and login flows work for both student and admin', async (t) => {
  const bcrypt = (await import('bcryptjs')).default;
  const pwHash = await bcrypt.hash('password123', 4);
  t.mock.method(RefreshToken, 'create', async (doc) => doc);
  t.mock.method(AuditLog, 'create', async (doc) => doc);

  // Student register
  t.mock.method(User, 'findOne', async () => null);
  t.mock.method(User, 'create', async (doc) => ({
    _id: '507f1f77bcf86cd799439022',
    name: doc.name,
    email: doc.email,
    role: 'student',
  }));
  t.mock.method(StudentProfile, 'create', async (doc) => doc);

  const regRes = await inject('POST', '/api/v1/auth/register', {
    body: { name: 'Rahul Sharma', email: 'Rahul@Example.com', password: 'password123' },
  });
  assert.equal(regRes.status, 201);
  assert.equal(regRes.body.success, true);
  assert.equal(regRes.body.data.user.email, 'rahul@example.com');
  assert.ok(regRes.body.data.token);

  // Student login
  t.mock.method(User, 'findOne', () => ({
    select: async () => ({
      _id: '507f1f77bcf86cd799439022',
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      passwordHash: pwHash,
      role: 'student',
    }),
  }));
  const loginRes = await inject('POST', '/api/v1/auth/login', {
    body: { email: 'Rahul@Example.com', password: 'password123' },
  });
  assert.equal(loginRes.status, 200);
  assert.ok(loginRes.body.data.token);

  // Student login wrong password -> 401
  const badLoginRes = await inject('POST', '/api/v1/auth/login', {
    body: { email: 'rahul@example.com', password: 'wrongpassword' },
  });
  assert.equal(badLoginRes.status, 401);
  assert.equal(badLoginRes.body.error.code, 'UNAUTHORIZED');

  // Admin register
  t.mock.method(Admin, 'findOne', async () => null);
  t.mock.method(Admin, 'create', async (doc) => ({
    _id: '507f1f77bcf86cd799439033',
    name: doc.name,
    email: doc.email,
    role: 'admin',
  }));
  const adminRegRes = await inject('POST', '/api/v1/auth/admin/register', {
    body: { name: 'Admin User', email: 'Admin@ProvePath.dev', password: 'password123' },
  });
  assert.equal(adminRegRes.status, 201);
  assert.equal(adminRegRes.body.data.user.role, 'admin');

  // Admin login
  t.mock.method(Admin, 'findOne', () => ({
    select: async () => ({
      _id: '507f1f77bcf86cd799439033',
      name: 'Admin User',
      email: 'admin@provepath.dev',
      passwordHash: pwHash,
      role: 'admin',
      isActive: true,
      save: async () => {},
    }),
  }));
  const adminLoginRes = await inject('POST', '/api/v1/auth/admin/login', {
    body: { email: 'admin@provepath.dev', password: 'password123' },
  });
  assert.equal(adminLoginRes.status, 200);
  assert.equal(adminLoginRes.body.data.user.role, 'admin');
});
