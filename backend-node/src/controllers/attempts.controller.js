import * as attemptsService from '../services/attempts.service.js';
import { sendSuccess } from '../utils/response.js';

export async function startAttempt(req, res, next) {
  try {
    const attempt = await attemptsService.startAttempt(req.user.id, req.params.assessmentId);
    sendSuccess(res, attempt, 201, { message: 'Attempt started' });
  } catch (err) {
    next(err);
  }
}

export async function getActiveAttempt(req, res, next) {
  try {
    const attempt = await attemptsService.getActiveAttempt(req.user.id, req.params.assessmentId);
    sendSuccess(res, attempt);
  } catch (err) {
    next(err);
  }
}

export async function saveAnswer(req, res, next) {
  try {
    const attempt = await attemptsService.saveAnswer(req.params.attemptId, req.user.id, req.body);
    sendSuccess(res, attempt, 200, { message: 'Answer saved' });
  } catch (err) {
    next(err);
  }
}

export async function submitAttempt(req, res, next) {
  try {
    const attempt = await attemptsService.submitAttempt(req.params.attemptId, req.user.id);
    sendSuccess(res, attempt, 200, { message: 'Attempt submitted' });
  } catch (err) {
    next(err);
  }
}
