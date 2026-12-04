import { z } from "zod";

export const createReskillingRoadmapSchema = z.object({
  targetCareer: z.string().trim().min(1).max(150),
  estimatedDuration: z.string().trim().min(1).max(100),
  estimatedCost: z.number().nonnegative(),
  milestones: z.array(
    z.object({
      skill: z.string().trim().min(1).max(150),
      objective: z.string().trim().min(1).max(1000),
      resource: z.string().trim().min(1).max(300),
      duration: z.string().trim().min(1).max(100),
      cost: z.string().trim().min(1).max(100),
      priority: z.string().trim().min(1).max(50),
      completed: z.boolean().optional(),
    })
  ).min(1),
});

export const updateMilestoneSchema = z.object({
  completed: z.boolean(),
});

export const generateRoadmapSchema = z.object({
  targetCareer: z.string().trim().min(1).max(150),
  skillGaps: z.array(z.string().trim().min(1).max(100)).min(1).max(20),
});

export type CreateReskillingRoadmapInput = z.infer<
  typeof createReskillingRoadmapSchema
>;