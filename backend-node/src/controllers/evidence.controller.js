import * as evidenceService from '../services/evidence.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getEvidences(req, res, next) {
  try {
    const evidences = await evidenceService.getEvidences(req.user.id);
    sendSuccess(res, evidences);
  } catch (err) {
    next(err);
  }
}

export async function addEvidence(req, res, next) {
  try {
    const evidence = await evidenceService.addEvidence(req.user.id, req.body);
    sendSuccess(res, evidence, 201);
  } catch (err) {
    next(err);
  }
}

export async function deleteEvidence(req, res, next) {
  try {
    await evidenceService.deleteEvidence(req.params.id, req.user.id);
    sendSuccess(res, null, 200, { message: 'Evidence deleted' });
  } catch (err) {
    next(err);
  }
}
