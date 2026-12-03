import * as usersService from '../services/users.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getProfile(req, res, next) {
  try {
    const data = await usersService.getProfile(req.user.id);
    sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const data = await usersService.updateProfile(req.user.id, req.body);
    sendSuccess(res, data, 200, { message: 'Profile updated' });
  } catch (err) {
    next(err);
  }
}

export async function updateOnboarding(req, res, next) {
  try {
    const data = await usersService.updateOnboarding(req.user.id, req.body);
    sendSuccess(res, data, 200, { message: 'Onboarding complete' });
  } catch (err) {
    next(err);
  }
}
