import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/results.controller.js';

const router = Router();
router.use(authenticate);
router.get('/:attemptId', ctrl.getResult);
router.get('/:attemptId/detailed', ctrl.getDetailedReport);
export default router;
