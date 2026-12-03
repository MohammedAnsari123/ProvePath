import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/admin.controller.js';

const router = Router();
router.use(authenticate, authorize('admin', 'super_admin'));
router.get('/dashboard', ctrl.getDashboard);
router.get('/students', ctrl.getStudents);
router.get('/students/:userId', ctrl.getStudentDetails);
router.get('/attempts', ctrl.getAllAttempts);
export default router;
