import apiClient from './apiClient.js';

export async function getResult(attemptId) {
  const res = await apiClient.get(`/results/${attemptId}`);
  return res.data;
}

export async function getDetailedReport(attemptId) {
  const res = await apiClient.get(`/results/${attemptId}/detailed`);
  return res.data;
}

export async function getHistory(page = 1, limit = 10) {
  const res = await apiClient.get(`/analytics/history?page=${page}&limit=${limit}`);
  return res.data;
}

export async function getSkillGaps() {
  const res = await apiClient.get('/improvement/gaps');
  return res.data;
}
