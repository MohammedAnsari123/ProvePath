import { getDatabaseStatus } from '../config/database.js';
import { env } from '../config/env.js';
import { sendSuccess } from '../utils/response.js';

export function getHealth(_req, res) {
  return sendSuccess(res, {
    status: 'ok',
    service: 'provepath-backend-node',
    environment: env.NODE_ENV,
    database: getDatabaseStatus(),
    timestamp: new Date().toISOString(),
  });
}
