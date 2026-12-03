import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { validateBody } from '../middleware/validate.middleware.js';
import { createQuestionSchema } from '../validators/questions.validator.js';
import * as ctrl from '../controllers/questions.controller.js';

const router = Router();
router.get('/topic/:topicId', authenticate, ctrl.getQuestionsByTopic);
router.get('/:id', authenticate, ctrl.getQuestionById);
router.post('/', authenticate, authorize('admin'), validateBody(createQuestionSchema), ctrl.createQuestion);
router.patch('/:id', authenticate, authorize('admin'), ctrl.updateQuestion);
router.delete('/:id', authenticate, authorize('admin'), ctrl.deleteQuestion);
export default router;
