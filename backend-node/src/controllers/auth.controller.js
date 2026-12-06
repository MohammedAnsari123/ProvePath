import * as authService from '../services/auth.service.js';
import { env } from '../config/env.js';
import { sendSuccess } from '../utils/response.js';

const REFRESH_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  secure: env.NODE_ENV === 'production',
  maxAge: 30 * 24 * 60 * 60 * 1000,
};

function readCookie(req, name) {
  const cookieHeader = req.headers?.cookie || '';
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return '';
}

function readRefreshCookie(req, scope) {
  const preferred = scope === 'admin' ? 'adminRefreshToken' : 'studentRefreshToken';
  return (
    readCookie(req, preferred) ||
    (scope !== 'admin' ? readCookie(req, 'refreshToken') : '') ||
    req.body?.refreshToken ||
    ''
  );
}

export async function register(req, res, next) {
  try {
    const { token, refreshToken, user } = await authService.register(req.body);
    res.cookie('studentRefreshToken', refreshToken, REFRESH_COOKIE_OPTIONS);
    sendSuccess(res, { token, user }, 201, { message: 'Registration successful' });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { token, refreshToken, user } = await authService.login(req.body);
    res.cookie('studentRefreshToken', refreshToken, REFRESH_COOKIE_OPTIONS);
    sendSuccess(res, { token, user }, 200, { message: 'Login successful' });
  } catch (err) {
    next(err);
  }
}

export async function adminRegister(req, res, next) {
  try {
    const { token, refreshToken, user } = await authService.adminRegister(req.body);
    res.cookie('adminRefreshToken', refreshToken, REFRESH_COOKIE_OPTIONS);
    sendSuccess(res, { token, user }, 201, { message: 'Admin registration successful' });
  } catch (err) {
    next(err);
  }
}

export async function adminLogin(req, res, next) {
  try {
    const { token, refreshToken, user } = await authService.adminLogin(req.body);
    res.cookie('adminRefreshToken', refreshToken, REFRESH_COOKIE_OPTIONS);
    sendSuccess(res, { token, user }, 200, { message: 'Admin login successful' });
  } catch (err) {
    next(err);
  }
}

export async function refresh(req, res, next) {
  try {
    const scope = req.query?.scope === 'admin' ? 'admin' : 'student';
    const rawToken = readRefreshCookie(req, scope);
    const { token, refreshToken, user } = await authService.refreshAccessToken(rawToken);
    const cookieName = scope === 'admin' ? 'adminRefreshToken' : 'studentRefreshToken';
    res.cookie(cookieName, refreshToken, REFRESH_COOKIE_OPTIONS);
    sendSuccess(res, { token, user });
  } catch (err) {
    next(err);
  }
}

export async function logout(req, res, next) {
  try {
    const scope = req.query?.scope === 'admin' ? 'admin' : 'student';
    const rawToken = readRefreshCookie(req, scope);
    await authService.logout(rawToken);
    res.clearCookie(scope === 'admin' ? 'adminRefreshToken' : 'studentRefreshToken');
    res.clearCookie('refreshToken');
    sendSuccess(res, null, 200, { message: 'Logged out successfully' });
  } catch (err) {
    next(err);
  }
}

export async function verifyEmail(req, res, next) {
  try {
    await authService.verifyEmail(req.body.token);
    sendSuccess(res, null, 200, { message: 'Email verified successfully' });
  } catch (err) {
    next(err);
  }
}

export async function forgotPassword(req, res, next) {
  try {
    await authService.forgotPassword(req.body.email);
    sendSuccess(res, null, 200, { message: 'If this email exists, a reset link has been sent' });
  } catch (err) {
    next(err);
  }
}

export async function resetPassword(req, res, next) {
  try {
    await authService.resetPassword(req.body);
    sendSuccess(res, null, 200, { message: 'Password reset successful' });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res, next) {
  try {
    const user = await authService.getMe(req.user.id, req.user.role);
    sendSuccess(res, user);
  } catch (err) {
    next(err);
  }
}

export async function changePassword(req, res, next) {
  try {
    await authService.changePassword(req.user.id, req.body, req.user.role);
    sendSuccess(res, null, 200, { message: 'Password changed successfully' });
  } catch (err) {
    next(err);
  }
}
