import Submission from '../models/Submission.js';

export async function createSubmission(data) {
  return Submission.create(data);
}

export async function findUserSubmission(submissionId, userId) {
  return Submission.findOne({ _id: submissionId, userId });
}
