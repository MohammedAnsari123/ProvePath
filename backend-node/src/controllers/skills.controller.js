import * as skillsService from '../services/skills.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getAllSkills(req, res, next) {
  try {
    const skills = await skillsService.getAllSkills();
    sendSuccess(res, skills);
  } catch (err) {
    next(err);
  }
}

export async function getSkillBySlug(req, res, next) {
  try {
    const skill = await skillsService.getSkillBySlug(req.params.slug);
    sendSuccess(res, skill);
  } catch (err) {
    next(err);
  }
}

export async function createSkill(req, res, next) {
  try {
    const skill = await skillsService.createSkill(req.body);
    sendSuccess(res, skill, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateSkill(req, res, next) {
  try {
    const skill = await skillsService.updateSkill(req.params.id, req.body);
    sendSuccess(res, skill);
  } catch (err) {
    next(err);
  }
}
