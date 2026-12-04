import { z } from "zod";

export const createFinancialSimulationSchema = z.object({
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
  runwayMonths: z.number().nonnegative(),
});

export type CreateFinancialSimulationInput = z.infer<
  typeof createFinancialSimulationSchema
>;