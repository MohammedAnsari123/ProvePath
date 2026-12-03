import { Assessment } from '../models/Assessment.js';
import { Skill } from '../models/Skill.js';
import { AppError } from '../utils/response.js';

export async function getAssessmentsBySkill(skillIdOrSlug) {
  let skillId = skillIdOrSlug;
  if (!/^[0-9a-fA-F]{24}$/.test(skillIdOrSlug)) {
    const skill = await Skill.findOne({ slug: skillIdOrSlug });
    if (!skill) return [];
    skillId = skill._id;
  }
  return Assessment.find({ skillId, isPublished: true }).sort({ createdAt: -1 });
}

export async function getAssessmentById(id) {
  const a = await Assessment.findById(id).populate('skillId', 'name slug');
  if (!a) throw new AppError('Assessment not found', 404, 'NOT_FOUND');
  return a;
}

export async function createAssessment(data) {
  return Assessment.create(data);
}

export async function updateAssessment(id, data) {
  const a = await Assessment.findByIdAndUpdate(id, { $set: data }, { new: true });
  if (!a) throw new AppError('Assessment not found', 404, 'NOT_FOUND');
  return a;
}
