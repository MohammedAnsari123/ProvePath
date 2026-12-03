import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/attempts.controller.js';

const router = Router();
router.use(authenticate);
router.post('/assessment/:assessmentId/start', ctrl.startAttempt);
router.get('/assessment/:assessmentId/active', ctrl.getActiveAttempt);
router.patch('/:attemptId/answer', ctrl.saveAnswer);
router.post('/:attemptId/submit', ctrl.submitAttempt);
export default router;
