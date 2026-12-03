import { Topic } from '../models/Topic.js';
import { AppError } from '../utils/response.js';

export async function getTopicsBySkill(skillId) {
  return Topic.find({ skillId }).sort({ displayOrder: 1 });
}

export async function getTopicById(id) {
  const topic = await Topic.findById(id);
  if (!topic) throw new AppError('Topic not found', 404, 'NOT_FOUND');
  return topic;
}

export async function createTopic(data) {
  return Topic.create(data);
}

export async function updateTopic(id, data) {
  const topic = await Topic.findByIdAndUpdate(id, { $set: data }, { new: true });
  if (!topic) throw new AppError('Topic not found', 404, 'NOT_FOUND');
  return topic;
}
