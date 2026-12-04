import { z } from "zod";

export const createFinancialSimulationSchema = z
  .object({
    scenario: z.enum(["job-loss", "salary-cut", "delayed"]),
    savings: z.number().nonnegative(),
    emergencyFund: z.number().nonnegative(),
    monthlyIncome: z.number().nonnegative(),
    severance: z.number().nonnegative(),
    essentialExpenses: z.number().nonnegative(),
    nonessentialExpenses: z.number().nonnegative(),
    debtPayments: z.number().nonnegative(),
    cutPercentage: z.number().min(0).max(100).optional(),
    delayMonths: z.number().int().nonnegative().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.scenario === "salary-cut" && data.cutPercentage === undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["cutPercentage"],
        message: "cutPercentage is required for the salary-cut scenario",
      });
    }

    if (data.scenario === "delayed" && data.delayMonths === undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["delayMonths"],
        message: "delayMonths is required for the delayed scenario",
      });
    }
  });

export type CreateFinancialSimulationInput = z.infer<
  typeof createFinancialSimulationSchema
>;