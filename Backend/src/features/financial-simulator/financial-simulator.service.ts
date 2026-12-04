import { prisma } from "../../config/prisma.js";
import type { CreateFinancialSimulationInput } from "./financial-simulator.schema.js";

export async function createFinancialSimulation(
  userId: string,
  input: CreateFinancialSimulationInput
) {
  return prisma.financialSimulation.create({
    data: {
      userId,
      ...input,
    },
  });
}

export async function getFinancialSimulations(userId: string) {
  return prisma.financialSimulation.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}