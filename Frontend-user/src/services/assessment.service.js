import apiClient from './apiClient.js';

export async function getSkills() {
  const res = await apiClient.get('/skills');
  return res.data;
}

export async function getSkillBySlug(slug) {
  const res = await apiClient.get(`/skills/${slug}`);
  return res.data;
}

export async function getTopicsBySkill(skillId) {
  const res = await apiClient.get(`/topics/skill/${skillId}`);
  return res.data;
}

export async function getAssessmentsBySkill(skillId) {
  const res = await apiClient.get(`/assessments/skill/${skillId}`);
  return res.data;
}

export async function getAssessmentById(id) {
  const res = await apiClient.get(`/assessments/${id}`);
  return res.data;
}

export async function getAssessmentQuestions(id) {
  const res = await apiClient.get(`/assessments/${id}/questions`);
  return res.data;
}

export async function startAttempt(assessmentId) {
  const res = await apiClient.post(`/attempts/assessment/${assessmentId}/start`);
  return res.data;
}

export async function getActiveAttempt(assessmentId) {
  const res = await apiClient.get(`/attempts/assessment/${assessmentId}/active`);
  return res.data;
}

export async function saveAnswer(attemptId, questionId, answer, markedForReview) {
  const res = await apiClient.patch(`/attempts/${attemptId}/answer`, {
    questionId,
    answer,
    markedForReview,
  });
  return res.data;
}

export async function submitAttempt(attemptId) {
  const res = await apiClient.post(`/attempts/${attemptId}/submit`);
  return res.data;
}

export async function submitCode({ attemptId, questionId, code, languageId, stdin }) {
  const res = await apiClient.post('/submissions', {
    attemptId,
    questionId,
    code,
    languageId,
    stdin,
  });
  return res.data;
}
