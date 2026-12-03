import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/improvement.controller.js';

const router = Router();
router.use(authenticate);
router.get('/gaps', ctrl.getSkillGaps);
router.get('/roadmap', ctrl.getLearningRoadmap);
router.get('/practice/:topicId', ctrl.getPracticeQuestions);
router.post('/practice/submit', ctrl.submitPracticeAnswer);
export default router;
