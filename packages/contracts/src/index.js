export const API_PREFIX = '/api/v1';

export const ROLES = Object.freeze({
  STUDENT: 'student',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
});

export const ATTEMPT_STATUS = Object.freeze({
  CREATED: 'created',
  IN_PROGRESS: 'in_progress',
  SUBMITTED: 'submitted',
  EVALUATING: 'evaluating',
  EVALUATED: 'evaluated',
  TIMED_OUT: 'timed_out',
});

export const QUESTION_TYPES = Object.freeze({
  MCQ: 'mcq',
  MULTI_MCQ: 'multi_mcq',
  TRUE_FALSE: 'true_false',
  OUTPUT_PREDICTION: 'output_prediction',
  DEBUGGING: 'debugging',
  CODE_COMPLETION: 'code_completion',
  CODING: 'coding',
});
