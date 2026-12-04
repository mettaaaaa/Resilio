import { z } from "zod";

export const createCareerAssessmentSchema = z.object({
  overallScore: z.number().int().min(0).max(100),
  summary: z.string().trim().min(1).max(2000),
});

export type CreateCareerAssessmentInput = z.infer<
  typeof createCareerAssessmentSchema
>;