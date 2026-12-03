import * as questionsService from '../services/questions.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getQuestionsByTopic(req, res, next) {
  try {
    const questions = await questionsService.getQuestionsByTopic(req.params.topicId);
    sendSuccess(res, questions);
  } catch (err) {
    next(err);
  }
}

export async function getQuestionById(req, res, next) {
  try {
    const question = await questionsService.getQuestionById(req.params.id);
    sendSuccess(res, question);
  } catch (err) {
    next(err);
  }
}

export async function createQuestion(req, res, next) {
  try {
    const question = await questionsService.createQuestion(req.body);
    sendSuccess(res, question, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateQuestion(req, res, next) {
  try {
    const question = await questionsService.updateQuestion(req.params.id, req.body);
    sendSuccess(res, question);
  } catch (err) {
    next(err);
  }
}

export async function deleteQuestion(req, res, next) {
  try {
    await questionsService.deleteQuestion(req.params.id);
    sendSuccess(res, null, 200, { message: 'Question deleted' });
  } catch (err) {
    next(err);
  }
}
