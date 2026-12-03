import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/evidence.controller.js';

const router = Router();
router.use(authenticate);
router.get('/', ctrl.getEvidences);
router.post('/', ctrl.addEvidence);
router.delete('/:id', ctrl.deleteEvidence);
export default router;
