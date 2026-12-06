import { AssessmentAttempt } from '../models/AssessmentAttempt.js';
import { AppError } from '../utils/response.js';

export async function getResult(attemptId, userId) {
  const attempt = await AssessmentAttempt.findOne({ _id: attemptId, userId })
    .populate('assessmentId', 'title durationMinutes passingPercentage')
    .populate('topicBreakdown.topicId', 'name slug');
  if (!attempt) throw new AppError('Result not found', 404, 'NOT_FOUND');
  return attempt;
}

export async function getDetailedReport(attemptId, userId) {
  const attempt = await AssessmentAttempt.findOne({ _id: attemptId, userId })
    .populate('assessmentId')
    .populate('answers.questionId')
    .populate('topicBreakdown.topicId', 'name slug');
  if (!attempt) throw new AppError('Report not found', 404, 'NOT_FOUND');
  return attempt;
}
