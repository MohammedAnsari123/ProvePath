import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { authRateLimiter } from '../middleware/rateLimit.middleware.js';
import { validateBody } from '../middleware/validate.middleware.js';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  verifyEmailSchema,
  changePasswordSchema,
} from '../validators/auth.validator.js';
import * as ctrl from '../controllers/auth.controller.js';

const router = Router();
router.use(authRateLimiter);
router.post('/register', validateBody(registerSchema), ctrl.register);
router.post('/login', validateBody(loginSchema), ctrl.login);
router.post('/admin/register', validateBody(registerSchema), ctrl.adminRegister);
router.post('/admin/login', validateBody(loginSchema), ctrl.adminLogin);
router.post('/refresh', ctrl.refresh);
router.post('/logout', ctrl.logout);
router.post('/verify-email', validateBody(verifyEmailSchema), ctrl.verifyEmail);
router.post('/forgot-password', validateBody(forgotPasswordSchema), ctrl.forgotPassword);
router.post('/reset-password', validateBody(resetPasswordSchema), ctrl.resetPassword);
router.get('/me', authenticate, ctrl.getMe);
router.patch(
  '/change-password',
  authenticate,
  validateBody(changePasswordSchema),
  ctrl.changePassword
);
export default router;
