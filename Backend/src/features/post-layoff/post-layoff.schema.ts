import { z } from "zod";

export const budgetItemSchema = z.object({
  category: z.string().trim().min(1).max(100),
  planned: z.number().nonnegative(),
  actual: z.number().nonnegative(),
});

export const goalSchema = z.object({
  title: z.string().trim().min(1).max(150),
  target: z.number().int().nonnegative(),
  unit: z.string().trim().min(1).max(50),
  value: z.number().int().nonnegative().optional(),
});

const applicationSchema = z.object({
  role: z.string().trim().min(1).max(150),
  company: z.string().trim().min(1).max(150),
  salary: z.string().trim().min(1).max(100),
  status: z.enum(["Saved", "Applied", "In Review", "Interview", "Offer", "Rejected"]),
});

export const createPostLayoffPlanSchema = z.object({
  budgets: z.array(budgetItemSchema).default([]),
  goals: z.array(goalSchema).default([]),
  applications: z.array(applicationSchema).default([]),
});

export const createApplicationSchema = applicationSchema;
export const createBudgetItemSchema = budgetItemSchema;
export const createGoalSchema = goalSchema;

export const updateApplicationSchema = applicationSchema.partial();

export const updateBudgetItemSchema = z.object({
  actual: z.number().nonnegative(),
});

export const updateGoalSchema = z
  .object({
    value: z.number().int().nonnegative().optional(),
    target: z.number().int().positive().optional(),
  })
  .refine((data) => data.value !== undefined || data.target !== undefined, {
    message: "Provide at least one of value or target",
  });

export type CreatePostLayoffPlanInput = z.infer<
  typeof createPostLayoffPlanSchema
>;

export type CreateBudgetItemInput = z.infer<typeof createBudgetItemSchema>;
export type CreateGoalInput = z.infer<typeof createGoalSchema>;
export type UpdateBudgetItemInput = z.infer<typeof updateBudgetItemSchema>;

export type UpdateGoalInput = z.infer<typeof updateGoalSchema>;