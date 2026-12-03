import { Question } from '../models/Question.js';
import { AppError } from '../utils/response.js';

export async function getQuestionsByTopic(topicId) {
  return Question.find({ topicId }).select('-options.isCorrect');
}

export async function getQuestionById(id, includeAnswer = false) {
  const q = includeAnswer
    ? await Question.findById(id)
    : await Question.findById(id).select('-options.isCorrect');
  if (!q) throw new AppError('Question not found', 404, 'NOT_FOUND');
  return q;
}

export async function createQuestion(data) {
  return Question.create(data);
}

export async function updateQuestion(id, data) {
  const q = await Question.findByIdAndUpdate(id, { $set: data }, { new: true });
  if (!q) throw new AppError('Question not found', 404, 'NOT_FOUND');
  return q;
}

export async function deleteQuestion(id) {
  const q = await Question.findByIdAndDelete(id);
  if (!q) throw new AppError('Question not found', 404, 'NOT_FOUND');
  return true;
}
