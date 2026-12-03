import apiClient from './apiClient.js';

export async function getAssessmentsBySkill(skillId) {
  const res = await apiClient.get(`/assessments/skill/${skillId}`);
  return res.data;
}

export async function getAssessmentById(id) {
  const res = await apiClient.get(`/assessments/${id}`);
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

export async function saveAnswer(attemptId, questionId, answer) {
  const res = await apiClient.patch(`/attempts/${attemptId}/answer`, { questionId, answer });
  return res.data;
}

export async function submitAttempt(attemptId) {
  const res = await apiClient.post(`/attempts/${attemptId}/submit`);
  return res.data;
}

export async function getQuestionsByAssessment(assessmentId) {
  const a = await getAssessmentById(assessmentId);
  const assessment = a.data;
  const questionPromises = assessment.questionIds.map((id) =>
    apiClient.get(`/questions/${id}`).then((r) => r.data.data)
  );
  return Promise.all(questionPromises);
}
