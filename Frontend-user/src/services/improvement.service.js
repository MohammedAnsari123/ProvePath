import apiClient from './apiClient.js';

export async function getSkillGaps() {
  const res = await apiClient.get('/improvement/gaps');
  return res.data;
}

export async function getLearningRoadmap() {
  const res = await apiClient.get('/improvement/roadmap');
  return res.data;
}

export async function getPracticeQuestions(topicId) {
  const res = await apiClient.get(`/improvement/practice/${topicId}`);
  return res.data;
}

export async function submitPracticeAnswer(questionId, answer) {
  const res = await apiClient.post('/improvement/practice/submit', { questionId, answer });
  return res.data;
}

export async function getProgress() {
  const res = await apiClient.get('/analytics/progress');
  return res.data;
}
