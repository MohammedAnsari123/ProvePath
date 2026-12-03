import { AssessmentAttempt } from '../models/AssessmentAttempt.js';

export async function findActiveAttempt(userId, assessmentId) {
  return AssessmentAttempt.findOne({ userId, assessmentId, status: 'in_progress' });
}

export async function createAttempt(data) {
  return AssessmentAttempt.create(data);
}

export async function findUserAttempt(attemptId, userId) {
  return AssessmentAttempt.findOne({ _id: attemptId, userId });
}
