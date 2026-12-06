import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { Admin } from '../models/Admin.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { AuditLog } from '../models/AuditLog.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/response.js';

function signAccessToken(account) {
  return jwt.sign(
    { id: account._id, role: account.role, email: account.email },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN || '15m' }
  );
}

function hashToken(rawToken) {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

async function issueRefreshToken(userId, accountType) {
  const rawToken = crypto.randomBytes(40).toString('hex');
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  await RefreshToken.create({ userId, accountType, tokenHash, expiresAt });
  return rawToken;
}

async function writeAudit(actorId, actorRole, action, targetType = '', targetId = '', metadata = {}) {
  try {
    await AuditLog.create({ actorId, actorRole, action, targetType, targetId, metadata });
  } catch {
    // Audit logging must not break primary auth flow if unavailable
  }
}

export async function register({ name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) throw new AppError('Email already registered', 409, 'CONFLICT');

  const passwordHash = await bcrypt.hash(password, 12);
  const emailVerificationToken = crypto.randomBytes(24).toString('hex');
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    role: 'student',
    emailVerificationToken,
  });
  await StudentProfile.create({ userId: user._id });

  const token = signAccessToken(user);
  const refreshToken = await issueRefreshToken(user._id, 'user');
  await writeAudit(user._id, 'student', 'USER_REGISTERED', 'User', String(user._id));

  return {
    token,
    refreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      emailVerified: Boolean(user.emailVerified),
    },
  };
}

export async function login({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select('+passwordHash');
  if (!user) throw new AppError('Invalid email or password', 401, 'UNAUTHORIZED');
  if (user.status === 'suspended' || user.isActive === false) {
    throw new AppError('Account is suspended', 403, 'FORBIDDEN');
  }
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new AppError('Invalid email or password', 401, 'UNAUTHORIZED');

  const token = signAccessToken(user);
  const refreshToken = await issueRefreshToken(user._id, 'user');
  await writeAudit(user._id, 'student', 'USER_LOGIN', 'User', String(user._id));

  return {
    token,
    refreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      emailVerified: Boolean(user.emailVerified),
    },
  };
}

export async function adminRegister({ name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await Admin.findOne({ email: normalizedEmail });
  if (existing) throw new AppError('Admin email already registered', 409, 'CONFLICT');

  const passwordHash = await bcrypt.hash(password, 12);
  const admin = await Admin.create({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    role: 'admin',
  });

  const token = signAccessToken(admin);
  const refreshToken = await issueRefreshToken(admin._id, 'admin');
  await writeAudit(admin._id, admin.role, 'ADMIN_REGISTERED', 'Admin', String(admin._id));

  return {
    token,
    refreshToken,
    user: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
  };
}

export async function adminLogin({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const admin = await Admin.findOne({ email: normalizedEmail }).select('+passwordHash');
  if (!admin) throw new AppError('Invalid email or password', 401, 'UNAUTHORIZED');
  if (!admin.isActive) throw new AppError('Admin account is disabled', 403, 'FORBIDDEN');

  const valid = await bcrypt.compare(password, admin.passwordHash);
  if (!valid) throw new AppError('Invalid email or password', 401, 'UNAUTHORIZED');

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signAccessToken(admin);
  const refreshToken = await issueRefreshToken(admin._id, 'admin');
  await writeAudit(admin._id, admin.role, 'ADMIN_LOGIN', 'Admin', String(admin._id));

  return {
    token,
    refreshToken,
    user: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
  };
}

export async function refreshAccessToken(rawRefreshToken) {
  if (!rawRefreshToken) throw new AppError('Refresh token required', 401, 'UNAUTHORIZED');
  const tokenHash = hashToken(rawRefreshToken);
  const existing = await RefreshToken.findOne({ tokenHash });
  if (!existing || existing.revokedAt || existing.expiresAt < new Date()) {
    throw new AppError('Invalid or expired refresh token', 401, 'UNAUTHORIZED');
  }

  existing.revokedAt = new Date();
  await existing.save();

  const Model = existing.accountType === 'admin' ? Admin : User;
  const account = await Model.findById(existing.userId).select('-passwordHash');
  if (!account) throw new AppError('Account not found', 404, 'NOT_FOUND');

  const token = signAccessToken(account);
  const refreshToken = await issueRefreshToken(account._id, existing.accountType);
  return {
    token,
    refreshToken,
    user: {
      id: account._id,
      name: account.name,
      email: account.email,
      role: account.role,
    },
  };
}

export async function logout(rawRefreshToken) {
  if (!rawRefreshToken) return true;
  const tokenHash = hashToken(rawRefreshToken);
  await RefreshToken.findOneAndUpdate({ tokenHash }, { $set: { revokedAt: new Date() } });
  return true;
}

export async function verifyEmail(token) {
  const user = await User.findOne({ emailVerificationToken: token });
  if (!user) throw new AppError('Invalid or expired verification token', 400, 'BAD_REQUEST');
  user.emailVerified = true;
  user.emailVerificationToken = undefined;
  await user.save();
  await writeAudit(user._id, 'student', 'EMAIL_VERIFIED', 'User', String(user._id));
  return true;
}

export async function getMe(userId, role = 'student') {
  const Model = role === 'admin' || role === 'super_admin' ? Admin : User;
  const account = await Model.findById(userId).select('-passwordHash');
  if (!account) throw new AppError('Account not found', 404, 'NOT_FOUND');
  return account;
}

export async function forgotPassword(email) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });
  if (!user) return true;
  user.passwordResetToken = crypto.randomBytes(24).toString('hex');
  user.passwordResetExpiresAt = new Date(Date.now() + 60 * 60 * 1000);
  await user.save();
  return true;
}

export async function resetPassword({ token, newPassword }) {
  const user = await User.findOne({
    passwordResetToken: token,
    passwordResetExpiresAt: { $gt: new Date() },
  });
  if (!user) throw new AppError('Invalid or expired reset token', 400, 'BAD_REQUEST');
  user.passwordHash = await bcrypt.hash(newPassword, 12);
  user.passwordResetToken = undefined;
  user.passwordResetExpiresAt = undefined;
  await user.save();
  await writeAudit(user._id, 'student', 'PASSWORD_RESET', 'User', String(user._id));
  return true;
}

export async function changePassword(userId, { currentPassword, newPassword }, role = 'student') {
  const Model = role === 'admin' || role === 'super_admin' ? Admin : User;
  const account = await Model.findById(userId).select('+passwordHash');
  if (!account) throw new AppError('Account not found', 404, 'NOT_FOUND');
  const valid = await bcrypt.compare(currentPassword, account.passwordHash);
  if (!valid) throw new AppError('Current password is incorrect', 400, 'BAD_REQUEST');
  account.passwordHash = await bcrypt.hash(newPassword, 12);
  await account.save();
  await writeAudit(account._id, role, 'PASSWORD_CHANGED', Model.modelName, String(account._id));
  return true;
}
