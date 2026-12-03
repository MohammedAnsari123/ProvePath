import * as topicsService from '../services/topics.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getTopicsBySkill(req, res, next) {
  try {
    const topics = await topicsService.getTopicsBySkill(req.params.skillId);
    sendSuccess(res, topics);
  } catch (err) {
    next(err);
  }
}

export async function getTopicById(req, res, next) {
  try {
    const topic = await topicsService.getTopicById(req.params.id);
    sendSuccess(res, topic);
  } catch (err) {
    next(err);
  }
}

export async function createTopic(req, res, next) {
  try {
    const topic = await topicsService.createTopic(req.body);
    sendSuccess(res, topic, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateTopic(req, res, next) {
  try {
    const topic = await topicsService.updateTopic(req.params.id, req.body);
    sendSuccess(res, topic);
  } catch (err) {
    next(err);
  }
}
