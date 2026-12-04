import { z } from "zod";

export const createCareerAssessmentSchema = z.object({
  skillRelevance: z.number().int().min(1).max(5),
  industryOutlook: z.enum(["growing", "stable", "declining"]),
  automationExposure: z.enum(["low", "medium", "high"]),
  learningHabit: z.enum(["regular", "occasional", "rare"]),
  professionalNetwork: z.number().int().min(1).max(5),
});

export type CreateCareerAssessmentInput = z.infer<
  typeof createCareerAssessmentSchema
>;