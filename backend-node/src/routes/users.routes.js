import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { validateBody } from '../middleware/validate.middleware.js';
import { updateProfileSchema, onboardingSchema } from '../validators/users.validator.js';
import * as ctrl from '../controllers/users.controller.js';

const router = Router();
router.use(authenticate);
router.get('/profile', ctrl.getProfile);
router.patch('/profile', validateBody(updateProfileSchema), ctrl.updateProfile);
router.put('/onboarding', validateBody(onboardingSchema), ctrl.updateOnboarding);
export default router;
