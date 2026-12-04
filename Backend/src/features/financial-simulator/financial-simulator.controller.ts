import type { Request, Response } from "express";
import {
  createFinancialSimulation,
  getFinancialSimulations,
} from "./financial-simulator.service.js";
import { createFinancialSimulationSchema } from "./financial-simulator.schema.js";

export async function createSimulation(req: Request, res: Response) {
  const input = createFinancialSimulationSchema.parse(req.body);
  const userId = res.locals.userId as string;

  const simulation = await createFinancialSimulation(userId, input);

  res.status(201).json({
    status: "success",
    data: { simulation },
  });
}

export async function listSimulations(req: Request, res: Response) {
  const userId = res.locals.userId as string;
  const simulations = await getFinancialSimulations(userId);

  res.status(200).json({
    status: "success",
    data: { simulations },
  });
}