import { Router } from 'express';
import { healthRouter } from './health.routes.js';
import authRouter from './auth.routes.js';
import usersRouter from './users.routes.js';
import skillsRouter from './skills.routes.js';
import topicsRouter from './topics.routes.js';
import questionsRouter from './questions.routes.js';
import assessmentsRouter from './assessments.routes.js';
import attemptsRouter from './attempts.routes.js';
import submissionsRouter from './submissions.routes.js';
import resultsRouter from './results.routes.js';
import improvementRouter from './improvement.routes.js';
import analyticsRouter from './analytics.routes.js';
import evidenceRouter from './evidence.routes.js';
import publicProfilesRouter from './publicProfiles.routes.js';
import adminRouter from './admin.routes.js';

export const apiRouter = Router();

apiRouter.use('/health', healthRouter);
apiRouter.use('/auth', authRouter);
apiRouter.use('/users', usersRouter);
apiRouter.use('/skills', skillsRouter);
apiRouter.use('/topics', topicsRouter);
apiRouter.use('/questions', questionsRouter);
apiRouter.use('/assessments', assessmentsRouter);
apiRouter.use('/attempts', attemptsRouter);
apiRouter.use('/submissions', submissionsRouter);
apiRouter.use('/results', resultsRouter);
apiRouter.use('/improvement', improvementRouter);
apiRouter.use('/analytics', analyticsRouter);
apiRouter.use('/evidence', evidenceRouter);
apiRouter.use('/profiles', publicProfilesRouter);
apiRouter.use('/admin', adminRouter);

export default apiRouter;
