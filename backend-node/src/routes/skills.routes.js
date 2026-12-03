import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import * as ctrl from '../controllers/skills.controller.js';

const router = Router();
router.get('/', ctrl.getAllSkills);
router.get('/:slug', ctrl.getSkillBySlug);
router.post('/', authenticate, authorize('admin'), ctrl.createSkill);
router.patch('/:id', authenticate, authorize('admin'), ctrl.updateSkill);
export default router;
