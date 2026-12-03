import { Assessment } from '../models/Assessment.js';
import * as assessmentRepo from '../repositories/assessment.repository.js';
import { AppError } from '../utils/response.js';

export async function getAssessmentsBySkill(skillIdOrSlug) {
  return assessmentRepo.findPublishedBySkillSlugOrId(skillIdOrSlug);
}

export async function getAssessmentById(id) {
  const a = await assessmentRepo.findAssessmentById(id);
  if (!a) throw new AppError('Assessment not found', 404, 'NOT_FOUND');
  return a;
}

export async function getAssessmentQuestions(id) {
  const a = await Assessment.findById(id).select('questionIds title durationMinutes');
  if (!a) throw new AppError('Assessment not found', 404, 'NOT_FOUND');
  return assessmentRepo.findSanitizedQuestions(a.questionIds || []);
}

export async function createAssessment(data) {
  return Assessment.create(data);
}

export async function updateAssessment(id, data) {
  const a = await Assessment.findByIdAndUpdate(id, { $set: data }, { new: true });
  if (!a) throw new AppError('Assessment not found', 404, 'NOT_FOUND');
  return a;
}
