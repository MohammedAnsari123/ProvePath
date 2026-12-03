import { z } from 'zod';

export const createAssessmentSchema = z.object({
  skillId: z.string().min(1),
  title: z.string().min(3).max(200),
  description: z.string().optional(),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  durationMinutes: z.number().int().min(5).max(180),
  passingPercentage: z.number().int().min(0).max(100).default(60),
  questionIds: z.array(z.string()),
  isPublished: z.boolean().default(false),
});
