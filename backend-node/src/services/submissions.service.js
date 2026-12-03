import { submitToJudge0 } from '../apis/judge0.api.js';
import * as submissionRepo from '../repositories/submission.repository.js';
import { AppError } from '../utils/response.js';

export async function submitCode({ attemptId, userId, questionId, code, languageId = 63, stdin = '' }) {
  const result = await submitToJudge0({ sourceCode: code, languageId, stdin });
  return submissionRepo.createSubmission({
    attemptId,
    userId,
    questionId,
    code,
    languageId,
    status: result.status?.description || 'Unknown',
    stdout: result.stdout || '',
    stderr: result.stderr || '',
    executionTimeMs: result.time ? Math.round(parseFloat(result.time) * 1000) : null,
  });
}

export async function getSubmission(submissionId, userId) {
  const s = await submissionRepo.findUserSubmission(submissionId, userId);
  if (!s) throw new AppError('Submission not found', 404, 'NOT_FOUND');
  return s;
}
