import { Skill } from '../models/Skill.js';
import { Topic } from '../models/Topic.js';

export async function findActiveSkills() {
  return Skill.find({ status: 'active' }).sort({ displayOrder: 1 });
}

export async function findSkillBySlug(slug) {
  return Skill.findOne({ slug });
}

export async function findTopicsBySkillId(skillId) {
  return Topic.find({ skillId }).sort({ displayOrder: 1 });
}
