import * as publicProfilesService from '../services/publicProfiles.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getPublicProfile(req, res, next) {
  try {
    const data = await publicProfilesService.getPublicProfile(req.params.username);
    sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
}

export async function getPublicAttemptReport(req, res, next) {
  try {
    const report = await publicProfilesService.getPublicAttemptReport(req.params.attemptId);
    sendSuccess(res, report);
  } catch (err) {
    next(err);
  }
}

export async function upsertPublicProfile(req, res, next) {
  try {
    const profile = await publicProfilesService.upsertPublicProfile(req.user.id, req.body);
    sendSuccess(res, profile);
  } catch (err) {
    next(err);
  }
}
