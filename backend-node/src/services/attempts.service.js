import { Assessment } from '../models/Assessment.js';
import { AssessmentAttempt } from '../models/AssessmentAttempt.js';
import { Question } from '../models/Question.js';
import { UserSkillProgress } from '../models/UserSkillProgress.js';
import * as attemptRepo from '../repositories/attempt.repository.js';
import { AppError } from '../utils/response.js';

export async function startAttempt(userId, assessmentId) {
  const existing = await attemptRepo.findActiveAttempt(userId, assessmentId);
  if (existing) {
    if (existing.expiresAt && new Date() > existing.expiresAt) {
      existing.status = 'timed_out';
      await existing.save();
    } else {
      return existing;
    }
  }

  const assessment = await Assessment.findById(assessmentId);
  if (!assessment) throw new AppError('Assessment not found', 404, 'NOT_FOUND');

  const expiresAt = new Date(Date.now() + assessment.durationMinutes * 60 * 1000);
  return attemptRepo.createAttempt({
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
}

export async function getActiveAttempt(userId, assessmentId) {
  return attemptRepo.findActiveAttempt(userId, assessmentId);
}

export async function saveAnswer(attemptId, userId, { questionId, answer, markedForReview }) {
  const attempt = await AssessmentAttempt.findOne({
    _id: attemptId,
    userId,
    status: 'in_progress',
  });
  if (!attempt) throw new AppError('Active attempt not found', 404, 'NOT_FOUND');

  if (attempt.expiresAt && new Date() > attempt.expiresAt) {
    attempt.status = 'timed_out';
    await attempt.save();
    throw new AppError('Assessment time limit expired', 400, 'ATTEMPT_EXPIRED');
  }

  const question = await Question.findById(questionId).select('type');
  const idx = attempt.answers.findIndex((a) => a.questionId?.toString() === questionId);
  const entry = idx >= 0 ? attempt.answers[idx] : { questionId };

  if (answer !== undefined) {
    if (question?.type === 'mcq') {
      entry.selectedOptionId = answer || undefined;
    } else if (question?.type === 'coding') {
      entry.codeResponse = answer;
    } else {
      entry.textResponse = answer;
    }
  }
  if (markedForReview !== undefined) {
    entry.isMarkedForReview = Boolean(markedForReview);
  }

  if (idx < 0) {
    attempt.answers.push(entry);
  }
  attempt.markModified('answers');
  await attempt.save();
  return attempt;
}

export async function submitAttempt(attemptId, userId) {
  const attempt = await attemptRepo.findUserAttempt(attemptId, userId);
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
      topicMap[topicId] = { topicId, score: 0, maxScore: 0 };
    }
    topicMap[topicId].maxScore += marks;

    const userAnswer = attempt.answers.find(
      (a) => a.questionId?.toString() === question._id.toString()
    );
    if (!userAnswer) continue;

    let isCorrect = false;
    if (question.type === 'mcq') {
      const correctOption = question.options.find((o) => o.isCorrect);
      const chosenId = userAnswer.selectedOptionId?.toString();
      isCorrect = Boolean(correctOption && chosenId === correctOption._id?.toString());
    } else if (question.type === 'output_prediction' || question.type === 'debugging') {
      isCorrect = userAnswer.textResponse?.trim() === question.expectedOutput?.trim();
    }

    userAnswer.isCorrect = isCorrect;
    userAnswer.awardedMarks = isCorrect ? marks : 0;
    if (isCorrect) {
      totalScore += marks;
      topicMap[topicId].score += marks;
    }
  }

  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  const passed = percentage >= (assessment.passingPercentage || 60);

  const topicBreakdown = Object.values(topicMap).map((t) => ({
    ...t,
    percentage: t.maxScore > 0 ? Math.round((t.score / t.maxScore) * 100) : 0,
  }));

  attempt.status = 'evaluated';
  attempt.totalScore = totalScore;
  attempt.maxScore = maxScore;
  attempt.percentage = percentage;
  attempt.passed = passed;
  attempt.topicBreakdown = topicBreakdown;
  attempt.submittedAt = new Date();
  await attempt.save();

  if (assessment.skillId) {
    const existingProgress = await UserSkillProgress.findOne({
      userId,
      skillId: assessment.skillId,
    });
    const bestScore = Math.max(existingProgress?.bestScore || 0, percentage);
    await UserSkillProgress.findOneAndUpdate(
      { userId, skillId: assessment.skillId },
      {
        $set: {
          latestScore: percentage,
          bestScore,
          lastAttemptAt: new Date(),
        },
        $inc: { attemptsCount: 1 },
      },
      { upsert: true }
    );
  }

  return attempt;
}
