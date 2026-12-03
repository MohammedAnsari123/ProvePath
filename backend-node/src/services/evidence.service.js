import Evidence from '../models/Evidence.js';
import { AppError } from '../utils/response.js';

export async function getEvidences(userId) {
  return Evidence.find({ userId }).sort({ createdAt: -1 });
}

export async function addEvidence(userId, data) {
  return Evidence.create({ userId, ...data });
}

export async function deleteEvidence(id, userId) {
  const e = await Evidence.findOneAndDelete({ _id: id, userId });
  if (!e) throw new AppError('Evidence not found', 404, 'NOT_FOUND');
  return true;
}
