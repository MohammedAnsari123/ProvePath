import { AssessmentAttempt } from '../models/AssessmentAttempt.js';

export async function getHistory(userId, { page = 1, limit = 10 } = {}) {
  const skip = (page - 1) * limit;
  const [attempts, total] = await Promise.all([
    AssessmentAttempt.find({ userId, status: { $in: ['evaluated', 'submitted'] } })
      .populate('assessmentId', 'title')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    AssessmentAttempt.countDocuments({ userId, status: { $in: ['evaluated', 'submitted'] } }),
  ]);
  return { attempts, total, page, limit, pages: Math.ceil(total / limit) };
}

export async function getProgress(userId) {
  return AssessmentAttempt.find({ userId, status: 'evaluated' })
    .populate('assessmentId', 'title skillId')
    .sort({ createdAt: -1 });
}

export async function getSkillProgress(userId, skillId) {
  const attempts = await AssessmentAttempt.find({ userId, status: 'evaluated' })
    .populate({ path: 'assessmentId', match: { skillId }, select: 'title skillId' })
    .sort({ createdAt: 1 });
  return attempts.filter((a) => a.assessmentId);
}
