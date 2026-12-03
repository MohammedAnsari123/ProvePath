import { env } from '../config/env.js';
import { sendError } from '../utils/response.js';

const buckets = new Map();

export function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 50 } = {}) {
  return (req, res, next) => {
    if (env.NODE_ENV === 'test') return next();
    const key = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    const now = Date.now();
    const entry = buckets.get(key);
    if (!entry || now > entry.resetAt) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count > max) {
      return sendError(res, 429, 'RATE_LIMITED', 'Too many requests, please try again later');
    }
    next();
  };
}

export const authRateLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 60 });
