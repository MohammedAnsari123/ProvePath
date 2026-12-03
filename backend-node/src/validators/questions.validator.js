import { z } from 'zod';

export const createQuestionSchema = z.object({
  topicId: z.string().min(1),
  type: z.enum(['mcq', 'output_prediction', 'debugging', 'coding']),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  marks: z.number().int().min(1).max(10).default(1),
  prompt: z.string().min(10),
  codeSnippet: z.string().optional(),
  starterCode: z.string().optional(),
  expectedOutput: z.string().optional(),
  options: z
    .array(
      z.object({
        text: z.string(),
        isCorrect: z.boolean(),
      })
    )
    .optional(),
});
