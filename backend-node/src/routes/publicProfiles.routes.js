import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/publicProfiles.controller.js';

const router = Router();
router.get('/credentials/my', authenticate, ctrl.getMyCredentials);
router.post('/credentials/issue/:attemptId', authenticate, ctrl.issueCredential);
router.get('/verification/:credentialId', ctrl.verifyCredential);
router.get('/report/:attemptId', ctrl.getPublicAttemptReport);
router.put('/me', authenticate, ctrl.upsertPublicProfile);
router.get('/:username', ctrl.getPublicProfile);
export default router;
