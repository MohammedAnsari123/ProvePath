import * as resultsService from '../services/results.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getResult(req, res, next) {
  try {
    const result = await resultsService.getResult(req.params.attemptId, req.user.id);
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}

export async function getDetailedReport(req, res, next) {
  try {
    const report = await resultsService.getDetailedReport(req.params.attemptId, req.user.id);
    sendSuccess(res, report);
  } catch (err) {
    next(err);
  }
}
