import * as adminService from '../services/admin.service.js';
import { sendSuccess } from '../utils/response.js';

export async function getDashboard(req, res, next) {
  try {
    const stats = await adminService.getDashboardStats();
    sendSuccess(res, stats);
  } catch (err) {
    next(err);
  }
}

export async function getStudents(req, res, next) {
  try {
    const { page, limit, search } = req.query;
    const data = await adminService.getStudents({ page: +page || 1, limit: +limit || 20, search });
    sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
}

export async function getStudentDetails(req, res, next) {
  try {
    const data = await adminService.getStudentDetails(req.params.userId);
    sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
}

export async function getAllAttempts(req, res, next) {
  try {
    const { page, limit } = req.query;
    const data = await adminService.getAllAttempts({ page: +page || 1, limit: +limit || 20 });
    sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
}
