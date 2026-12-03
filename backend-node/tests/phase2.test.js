import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import http from 'node:http';
import { Duplex } from 'node:stream';
import test from 'node:test';
import { createApp } from '../src/server.js';
import { RefreshToken } from '../src/models/RefreshToken.js';
import { AuditLog } from '../src/models/AuditLog.js';
import { Credential } from '../src/models/Credential.js';
import { UserSkillProgress } from '../src/models/UserSkillProgress.js';
import { AIFeedback } from '../src/models/AIFeedback.js';
import { LearningRoadmap } from '../src/models/LearningRoadmap.js';
import { User } from '../src/models/User.js';

const app = createApp();

function inject(method, url, { headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const payload = body !== undefined ? JSON.stringify(body) : null;
    const socket = new Duplex({
      read() {},
      write(_chunk, _enc, cb) {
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
        // ignore non-json
      }
      resolve({ status: res.statusCode, headers: res.getHeaders(), body: json });
      return origEnd(chunk, encoding, cb);
    };

    app(req, res, (err) => {
      if (err) reject(err);
    });
    if (payload !== null) req.push(payload);
    req.push(null);
  });
}

test('Phase 2 models validate required fields', async () => {
  const uid = '507f1f77bcf86cd799439011';
  const sid = '507f1f77bcf86cd799439012';
  const aid = '507f1f77bcf86cd799439013';
  const qid = '507f1f77bcf86cd799439014';

  await new RefreshToken({
    userId: uid,
    accountType: 'user',
    tokenHash: 'abc',
    expiresAt: new Date(Date.now() + 60000),
  }).validate();

  await new AuditLog({ actorId: uid, actorRole: 'student', action: 'USER_LOGIN' }).validate();

  await new Credential({
    userId: uid,
    skillId: sid,
    attemptId: aid,
    verificationCode: 'PP-JS-2026-001',
    title: 'JavaScript Verified',
    scorePercentage: 85,
  }).validate();

  await new UserSkillProgress({ userId: uid, skillId: sid, latestScore: 80, bestScore: 85 }).validate();
  await new AIFeedback({ attemptId: aid, questionId: qid, userId: uid, explanation: 'Good job' }).validate();
  await new LearningRoadmap({
    userId: uid,
    skillId: sid,
    title: 'JS Roadmap',
    tasks: [{ title: 'Study closures' }],
  }).validate();
});

test('Refresh token rotation, logout revocation, email verification, and suspended login', async (t) => {
  const rawRefresh = 'sample-raw-refresh-token';
  const tokenHash = crypto.createHash('sha256').update(rawRefresh).digest('hex');
  t.mock.method(AuditLog, 'create', async (doc) => doc);

  let savedRevokedAt = null;
  t.mock.method(RefreshToken, 'findOne', async (query) => {
    if (query.tokenHash !== tokenHash) return null;
    return {
      userId: '507f1f77bcf86cd799439011',
      accountType: 'user',
      tokenHash,
      expiresAt: new Date(Date.now() + 60000),
      revokedAt: null,
      async save() {
        savedRevokedAt = this.revokedAt;
      },
    };
  });
  t.mock.method(RefreshToken, 'create', async (doc) => doc);
  t.mock.method(User, 'findById', () => ({
    select: async () => ({
      _id: '507f1f77bcf86cd799439011',
      email: 'student@provepath.dev',
      role: 'student',
    }),
  }));

  const refreshRes = await inject('POST', '/api/v1/auth/refresh', {
    headers: { Cookie: `refreshToken=${rawRefresh}` },
  });
  assert.equal(refreshRes.status, 200);
  assert.ok(refreshRes.body.data.token);
  assert.ok(savedRevokedAt instanceof Date);

  t.mock.method(RefreshToken, 'findOneAndUpdate', async () => ({ revokedAt: new Date() }));
  const logoutRes = await inject('POST', '/api/v1/auth/logout', {
    headers: { Cookie: `refreshToken=${rawRefresh}` },
  });
  assert.equal(logoutRes.status, 200);

  // Email verification
  let verifiedUser = false;
  t.mock.method(User, 'findOne', async (query) => {
    if (query.emailVerificationToken === 'verify-123') {
      return {
        _id: '507f1f77bcf86cd799439011',
        emailVerified: false,
        emailVerificationToken: 'verify-123',
        async save() {
          verifiedUser = this.emailVerified;
        },
      };
    }
    return null;
  });
  const verifyRes = await inject('POST', '/api/v1/auth/verify-email', {
    body: { token: 'verify-123' },
  });
  assert.equal(verifyRes.status, 200);
  assert.equal(verifiedUser, true);

  // Suspended account rejected with 403
  t.mock.method(User, 'findOne', () => ({
    select: async () => ({
      _id: '507f1f77bcf86cd799439011',
      email: 'suspended@provepath.dev',
      status: 'suspended',
      isActive: true,
    }),
  }));
  const suspRes = await inject('POST', '/api/v1/auth/login', {
    body: { email: 'suspended@provepath.dev', password: 'password123' },
  });
  assert.equal(suspRes.status, 403);
  assert.equal(suspRes.body.error.code, 'FORBIDDEN');
});
