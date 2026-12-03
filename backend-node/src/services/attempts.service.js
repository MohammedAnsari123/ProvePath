import { AssessmentAttempt } from '../models/AssessmentAttempt.js';
import { Assessment } from '../models/Assessment.js';
import { Question } from '../models/Question.js';
import { AppError } from '../utils/response.js';

export async function startAttempt(userId, assessmentId) {
  const existing = await AssessmentAttempt.findOne({ userId, assessmentId, status: 'in_progress' });
  if (existing) return existing;

  const assessment = await Assessment.findById(assessmentId);
  if (!assessment) throw new AppError('Assessment not found', 404, 'NOT_FOUND');

  const expiresAt = new Date(Date.now() + assessment.durationMinutes * 60 * 1000);
  const attempt = await AssessmentAttempt.create({
    userId,
    assessmentId,
    status: 'in_progress',
    answers: [],
    totalScore: 0,
    maxScore: 0,
    percentage: 0,
    passed: false,
    topicBreakdown: [],
    expiresAt,
  });
  return attempt;
}

export async function getActiveAttempt(userId, assessmentId) {
  return AssessmentAttempt.findOne({ userId, assessmentId, status: 'in_progress' });
}

export async function saveAnswer(attemptId, userId, { questionId, answer }) {
  const attempt = await AssessmentAttempt.findOne({ _id: attemptId, userId, status: 'in_progress' });
  if (!attempt) throw new AppError('Active attempt not found', 404, 'NOT_FOUND');

  const idx = attempt.answers.findIndex((a) => a.questionId?.toString() === questionId);
  if (idx >= 0) {
    attempt.answers[idx].answer = answer;
  } else {
    attempt.answers.push({ questionId, answer });
  }
  await attempt.save();
  return attempt;
}

export async function submitAttempt(attemptId, userId) {
  const attempt = await AssessmentAttempt.findOne({ _id: attemptId, userId });
  if (!attempt) throw new AppError('Attempt not found', 404, 'NOT_FOUND');
  if (attempt.status !== 'in_progress') {
    throw new AppError('Attempt already submitted', 400, 'BAD_REQUEST');
  }

  const assessment = await Assessment.findById(attempt.assessmentId);
  if (!assessment) throw new AppError('Assessment not found', 404, 'NOT_FOUND');
  const questions = await Question.find({ _id: { $in: assessment.questionIds } });

  let totalScore = 0;
  let maxScore = 0;
  const topicMap = {};

  for (const question of questions) {
    const marks = question.marks || 1;
    maxScore += marks;
    const topicId = question.topicId?.toString();
    if (!topicMap[topicId]) {
      topicMap[topicId] = { topicId, correct: 0, total: 0, marks: 0, maxMarks: 0 };
    }
    topicMap[topicId].total += 1;
    topicMap[topicId].maxMarks += marks;

    const userAnswer = attempt.answers.find(
      (a) => a.questionId?.toString() === question._id.toString()
    );
    if (!userAnswer) continue;

    let isCorrect = false;
    if (question.type === 'mcq') {
      const correctOption = question.options.find((o) => o.isCorrect);
      isCorrect = Boolean(correctOption && userAnswer.answer === correctOption._id?.toString());
    } else if (question.type === 'output_prediction' || question.type === 'debugging') {
      isCorrect = userAnswer.answer?.trim() === question.expectedOutput?.trim();
    }

    userAnswer.isCorrect = isCorrect;
    if (isCorrect) {
      totalScore += marks;
      topicMap[topicId].correct += 1;
      topicMap[topicId].marks += marks;
    }
  }

  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  const passed = percentage >= (assessment.passingPercentage || 60);

  const topicBreakdown = Object.values(topicMap).map((t) => ({
    ...t,
    percentage: t.maxMarks > 0 ? Math.round((t.marks / t.maxMarks) * 100) : 0,
  }));

  attempt.status = 'evaluated';
  attempt.totalScore = totalScore;
  attempt.maxScore = maxScore;
  attempt.percentage = percentage;
  attempt.passed = passed;
  attempt.topicBreakdown = topicBreakdown;
  attempt.submittedAt = new Date();
  await attempt.save();

  return attempt;
}
