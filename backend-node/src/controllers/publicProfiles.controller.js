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

export async function getMyCredentials(req, res, next) {
  try {
    const credentials = await publicProfilesService.getMyCredentials(req.user.id);
    sendSuccess(res, credentials);
  } catch (err) {
    next(err);
  }
}

export async function issueCredential(req, res, next) {
  try {
    const credential = await publicProfilesService.issueCredential(req.user.id, req.params.attemptId);
    sendSuccess(res, credential, 201);
  } catch (err) {
    next(err);
  }
}

export async function verifyCredential(req, res, next) {
  try {
    const credential = await publicProfilesService.verifyCredential(req.params.credentialId);
    sendSuccess(res, credential);
  } catch (err) {
    next(err);
  }
}
