import { Skill } from '../models/Skill.js';
import { AppError } from '../utils/response.js';

export async function getAllSkills() {
  return Skill.find({ status: 'active' }).sort({ displayOrder: 1 });
}

export async function getSkillBySlug(slug) {
  const skill = await Skill.findOne({ slug });
  if (!skill) throw new AppError('Skill not found', 404, 'NOT_FOUND');
  return skill;
}

export async function createSkill(data) {
  return Skill.create(data);
}

export async function updateSkill(id, data) {
  const skill = await Skill.findByIdAndUpdate(id, { $set: data }, { new: true });
  if (!skill) throw new AppError('Skill not found', 404, 'NOT_FOUND');
  return skill;
}
