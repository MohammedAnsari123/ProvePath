import * as analyticsService from '../services/analytics.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getHistory(req, res, next) {
  try {
    const { page, limit } = req.query;
    const data = await analyticsService.getHistory(req.user.id, {
      page: +page || 1,
      limit: +limit || 10,
    });
    sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
}

export async function getProgress(req, res, next) {
  try {
    const data = await analyticsService.getProgress(req.user.id);
    sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
}

export async function getSkillProgress(req, res, next) {
  try {
    const data = await analyticsService.getSkillProgress(req.user.id, req.params.skillId);
    sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
}
