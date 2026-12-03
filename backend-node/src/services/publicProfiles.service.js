import crypto from 'node:crypto';
import PublicProfile from '../models/PublicProfile.js';
import { User } from '../models/User.js';
import { AssessmentAttempt } from '../models/AssessmentAttempt.js';
import { Credential } from '../models/Credential.js';
import { AppError } from '../utils/response.js';

export async function getPublicProfile(username) {
  const profile = await PublicProfile.findOne({ username, isPublic: true });
  if (!profile) throw new AppError('Profile not found or not public', 404, 'NOT_FOUND');
  const user = await User.findById(profile.userId).select('name');
  const credentials = await Credential.find({ userId: profile.userId, revokedAt: null }).populate(
    'skillId',
    'name slug'
  );
  return { profile, user, credentials };
}

export async function getPublicAttemptReport(attemptId) {
  const attempt = await AssessmentAttempt.findById(attemptId)
    .populate('assessmentId', 'title')
    .select('totalScore maxScore percentage passed topicBreakdown submittedAt assessmentId');
  if (!attempt) throw new AppError('Attempt not found', 404, 'NOT_FOUND');
  return attempt;
}

export async function upsertPublicProfile(userId, data) {
  return PublicProfile.findOneAndUpdate({ userId }, { $set: data }, { new: true, upsert: true });
}

export async function getMyCredentials(userId) {
  return Credential.find({ userId }).populate('skillId', 'name slug').sort({ issuedAt: -1 });
}

export async function issueCredential(userId, attemptId) {
  const attempt = await AssessmentAttempt.findOne({ _id: attemptId, userId, status: 'evaluated' }).populate(
    'assessmentId'
  );
  if (!attempt) throw new AppError('Evaluated attempt not found', 404, 'NOT_FOUND');
  if (!attempt.passed) throw new AppError('Credential requires a passing score', 400, 'BAD_REQUEST');

  const existing = await Credential.findOne({ userId, attemptId });
  if (existing) return existing;

  const verificationCode = `PP-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  return Credential.create({
    userId,
    skillId: attempt.assessmentId.skillId,
    attemptId,
    verificationCode,
    title: `${attempt.assessmentId.title} Verified`,
    scorePercentage: attempt.percentage,
  });
}

export async function verifyCredential(verificationCode) {
  const credential = await Credential.findOne({ verificationCode })
    .populate('userId', 'name')
    .populate('skillId', 'name slug');
  if (!credential) throw new AppError('Credential not found', 404, 'NOT_FOUND');
  return credential;
}
