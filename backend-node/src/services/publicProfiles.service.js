import PublicProfile from '../models/PublicProfile.js';
import { User } from '../models/User.js';
import { AssessmentAttempt } from '../models/AssessmentAttempt.js';
import { AppError } from '../utils/response.js';

export async function getPublicProfile(username) {
  const profile = await PublicProfile.findOne({ username, isPublic: true });
  if (!profile) throw new AppError('Profile not found or not public', 404, 'NOT_FOUND');
  const user = await User.findById(profile.userId).select('name');
  return { profile, user };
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
