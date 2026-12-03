import { z } from 'zod';

export const updateProfileSchema = z
  .object({
    name: z.string().min(2).max(100).optional(),
    college: z.string().optional(),
    course: z.string().optional(),
    currentYear: z.number().int().min(1).max(5).optional(),
    graduationYear: z.number().int().min(2024).max(2035).optional(),
  })
  .partial();

export const onboardingSchema = z.object({
  college: z.string().min(2),
  course: z.string().min(2),
  currentYear: z.number().int().min(1).max(5),
  graduationYear: z.number().int().min(2024).max(2035),
});
