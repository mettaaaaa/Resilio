import { prisma } from "../../config/prisma.js";
import type { CreateCareerTransitionInput } from "./career-transition.schema.js";

export async function createCareerTransition(
  userId: string,
  input: CreateCareerTransitionInput
) {
  return prisma.careerTransition.create({
    data: {
      userId,
      ...input,
    },
  });
}

export async function getCareerTransitions(userId: string) {
  return prisma.careerTransition.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}