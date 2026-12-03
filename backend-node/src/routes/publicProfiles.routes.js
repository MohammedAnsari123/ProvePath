import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/publicProfiles.controller.js';

const router = Router();
router.get('/:username', ctrl.getPublicProfile);
router.get('/report/:attemptId', ctrl.getPublicAttemptReport);
router.put('/me', authenticate, ctrl.upsertPublicProfile);
export default router;
