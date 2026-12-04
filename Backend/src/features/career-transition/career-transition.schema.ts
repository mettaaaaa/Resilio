import { z } from "zod";

export const createCareerTransitionSchema = z.object({
  targetRole: z.string().trim().min(1).max(150),
  skillCompatibility: z.number().int().min(0).max(100),
  salaryRange: z.string().trim().min(1).max(100),
  skillGaps: z.string().trim().min(1).max(2000),
  estimatedTrainingCost: z.number().nonnegative(),
  estimatedDuration: z.string().trim().min(1).max(100),
  industryDemand: z.string().trim().min(1).max(50),
});

export type CreateCareerTransitionInput = z.infer<
  typeof createCareerTransitionSchema
>;