import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/analytics.controller.js';

const router = Router();
router.use(authenticate);
router.get('/history', ctrl.getHistory);
router.get('/progress', ctrl.getProgress);
router.get('/progress/:skillId', ctrl.getSkillProgress);
export default router;
