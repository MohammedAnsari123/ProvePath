import * as submissionsService from '../services/submissions.service.js';
import { sendSuccess } from '../utils/response.js';

export async function submitCode(req, res, next) {
  try {
    const submission = await submissionsService.submitCode({ ...req.body, userId: req.user.id });
    sendSuccess(res, submission, 201, { message: 'Code submitted' });
  } catch (err) {
    next(err);
  }
}

export async function getSubmission(req, res, next) {
  try {
    const submission = await submissionsService.getSubmission(req.params.id, req.user.id);
    sendSuccess(res, submission);
  } catch (err) {
    next(err);
  }
}
