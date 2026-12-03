import * as improvementService from '../services/improvement.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getSkillGaps(req, res, next) {
  try {
    const gaps = await improvementService.getSkillGaps(req.user.id);
    sendSuccess(res, gaps);
  } catch (err) {
    next(err);
  }
}

export async function getLearningRoadmap(req, res, next) {
  try {
    const roadmap = await improvementService.getLearningRoadmap(req.user.id);
    sendSuccess(res, roadmap);
  } catch (err) {
    next(err);
  }
}

export async function getPracticeQuestions(req, res, next) {
  try {
    const questions = await improvementService.getPracticeQuestions(req.user.id, req.params.topicId);
    sendSuccess(res, questions);
  } catch (err) {
    next(err);
  }
}

export async function submitPracticeAnswer(req, res, next) {
  try {
    const result = await improvementService.submitPracticeAnswer(req.body);
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}
