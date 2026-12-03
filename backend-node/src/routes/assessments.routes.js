import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { validateBody } from '../middleware/validate.middleware.js';
import { createAssessmentSchema } from '../validators/assessments.validator.js';
import * as ctrl from '../controllers/assessments.controller.js';

const router = Router();
router.get('/skill/:skillId', authenticate, ctrl.getAssessmentsBySkill);
router.get('/:id/questions', authenticate, ctrl.getAssessmentQuestions);
router.get('/:id', authenticate, ctrl.getAssessmentById);
router.post(
  '/',
  authenticate,
  authorize('admin', 'super_admin'),
  validateBody(createAssessmentSchema),
  ctrl.createAssessment
);
router.patch('/:id', authenticate, authorize('admin', 'super_admin'), ctrl.updateAssessment);
export default router;
