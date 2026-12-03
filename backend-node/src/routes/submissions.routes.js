import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/submissions.controller.js';

const router = Router();
router.use(authenticate);
router.post('/', ctrl.submitCode);
router.get('/:id', ctrl.getSubmission);
export default router;
