import apiClient from './apiClient.js';

export async function adminLogin(data) {
  const res = await apiClient.post('/auth/admin/login', data);
  return res.data;
}

export async function adminRegister(data) {
  const res = await apiClient.post('/auth/admin/register', data);
  return res.data;
}

export async function getDashboardStats() {
  const res = await apiClient.get('/admin/dashboard');
  return res.data;
}

export async function getStudents(page = 1, limit = 20, search = '') {
  const res = await apiClient.get('/admin/students', { params: { page, limit, search } });
  return res.data;
}

export async function getStudentDetails(userId) {
  const res = await apiClient.get(`/admin/students/${userId}`);
  return res.data;
}

export async function getAllAttempts(page = 1, limit = 20) {
  const res = await apiClient.get('/admin/attempts', { params: { page, limit } });
  return res.data;
}

export async function getSkills() {
  const res = await apiClient.get('/skills');
  return res.data;
}

export async function createSkill(data) {
  const res = await apiClient.post('/skills', data);
  return res.data;
}

export async function getTopicsBySkill(skillId) {
  const res = await apiClient.get(`/topics/skill/${skillId}`);
  return res.data;
}

export async function createTopic(data) {
  const res = await apiClient.post('/topics', data);
  return res.data;
}

export async function getQuestionsByTopic(topicId) {
  const res = await apiClient.get(`/questions/topic/${topicId}`);
  return res.data;
}

export async function createQuestion(data) {
  const res = await apiClient.post('/questions', data);
  return res.data;
}

export async function deleteQuestion(id) {
  const res = await apiClient.delete(`/questions/${id}`);
  return res.data;
}

export async function getAssessmentsBySkill(skillId) {
  const res = await apiClient.get(`/assessments/skill/${skillId}`);
  return res.data;
}

export async function createAssessment(data) {
  const res = await apiClient.post('/assessments', data);
  return res.data;
}
