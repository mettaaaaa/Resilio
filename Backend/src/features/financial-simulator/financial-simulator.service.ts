import { prisma } from "../../config/prisma.js";
import { calculateRunway } from "./financial-simulator.calculator.js";
import type { CreateFinancialSimulationInput } from "./financial-simulator.schema.js";

export async function createFinancialSimulation(
  userId: string,
  input: CreateFinancialSimulationInput
) {
  // Hasil dihitung di server, bukan diterima dari client.
  const breakdown = calculateRunway(input);

  const simulation = await prisma.financialSimulation.create({
    data: {
      userId,
      ...input,
      runwayMonths: breakdown.runwayMonths, // satu-satunya hasil hitungan yang disimpan
    },
  });

  // Rincian hitungan ikut dikirim di respons supaya frontend bisa menampilkannya,
  // tanpa mengubah schema database.
  return { ...simulation, breakdown };
}

export async function getFinancialSimulations(userId: string) {
  return prisma.financialSimulation.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}