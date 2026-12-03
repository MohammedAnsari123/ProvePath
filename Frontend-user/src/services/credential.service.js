import apiClient from './apiClient.js';

export async function getMyCredentials() {
  const res = await apiClient.get('/profiles/credentials/my');
  return res.data;
}

export async function issueCredential(attemptId) {
  const res = await apiClient.post(`/profiles/credentials/issue/${attemptId}`);
  return res.data;
}

export async function verifyCredential(credentialId) {
  const res = await apiClient.get(`/profiles/verification/${credentialId}`);
  return res.data;
}

export async function getPublicProfile(username) {
  const res = await apiClient.get(`/profiles/${username}`);
  return res.data;
}

export async function getPublicAttemptReport(attemptId) {
  const res = await apiClient.get(`/profiles/report/${attemptId}`);
  return res.data;
}

export async function updatePublicProfile(data) {
  const res = await apiClient.put('/profiles/me', data);
  return res.data;
}

export async function getEvidences() {
  const res = await apiClient.get('/evidence');
  return res.data;
}

export async function addEvidence(data) {
  const res = await apiClient.post('/evidence', data);
  return res.data;
}

export async function deleteEvidence(id) {
  const res = await apiClient.delete(`/evidence/${id}`);
  return res.data;
}
