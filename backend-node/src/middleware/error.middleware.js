import { ZodError } from 'zod';
import { AppError, sendError } from '../utils/response.js';

export function errorHandler(err, _req, res, _next) {
  if (err instanceof AppError) {
    return sendError(res, err.statusCode, err.code, err.message, err.details);
  }

  if (err instanceof ZodError) {
    return sendError(res, 400, 'VALIDATION_ERROR', 'Request validation failed', err.flatten());
  }

  const message = err instanceof Error ? err.message : 'Unexpected server error';
  console.error('[backend-node error]', err);
  return sendError(res, 500, 'INTERNAL_ERROR', message);
}

export function notFoundHandler(req, res) {
  return sendError(res, 404, 'NOT_FOUND', `Route ${req.method} ${req.originalUrl} not found`);
}
