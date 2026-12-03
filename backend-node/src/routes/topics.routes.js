import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/topics.controller.js';

const router = Router();
router.get('/skill/:skillId', ctrl.getTopicsBySkill);
router.get('/:id', ctrl.getTopicById);
router.post('/', authenticate, authorize('admin'), ctrl.createTopic);
router.patch('/:id', authenticate, authorize('admin'), ctrl.updateTopic);
export default router;
