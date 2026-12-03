import * as assessmentsService from '../services/assessments.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getAssessmentsBySkill(req, res, next) {
  try {
    const assessments = await assessmentsService.getAssessmentsBySkill(req.params.skillId);
    sendSuccess(res, assessments);
  } catch (err) {
    next(err);
  }
}

export async function getAssessmentById(req, res, next) {
  try {
    const assessment = await assessmentsService.getAssessmentById(req.params.id);
    sendSuccess(res, assessment);
  } catch (err) {
    next(err);
  }
}

export async function getAssessmentQuestions(req, res, next) {
  try {
    const questions = await assessmentsService.getAssessmentQuestions(req.params.id);
    sendSuccess(res, questions);
  } catch (err) {
    next(err);
  }
}

export async function createAssessment(req, res, next) {
  try {
    const assessment = await assessmentsService.createAssessment(req.body);
    sendSuccess(res, assessment, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateAssessment(req, res, next) {
  try {
    const assessment = await assessmentsService.updateAssessment(req.params.id, req.body);
    sendSuccess(res, assessment);
  } catch (err) {
    next(err);
  }
}
