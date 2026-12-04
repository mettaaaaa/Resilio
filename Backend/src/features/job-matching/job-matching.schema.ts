import { z } from "zod";

export const createJobSchema = z.object({
  title: z.string().trim().min(1).max(150),
  company: z.string().trim().min(1).max(150),
  location: z.string().trim().min(1).max(150),
  arrangement: z.enum(["Hybrid", "Remote", "On-site"]),
  type: z.string().trim().min(1).max(100),
  level: z.string().trim().min(1).max(100),
  minSalary: z.number().nonnegative(),
  maxSalary: z.number().nonnegative(),
  salaryType: z.string().trim().min(1).max(100),
  description: z.string().trim().min(1).max(5000),
  skills: z.array(z.string().trim().min(1).max(100)).default([]),
});

export const updateJobInteractionSchema = z.object({
  saved: z.boolean().optional(),
  applied: z.boolean().optional(),
});

export type CreateJobInput = z.infer<typeof createJobSchema>;
export type UpdateJobInteractionInput = z.infer<
  typeof updateJobInteractionSchema
>;