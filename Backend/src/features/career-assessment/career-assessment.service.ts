import { prisma } from "../../config/prisma.js";
import type { CreateCareerAssessmentInput } from "./career-assessment.schema.js";

export async function createCareerAssessment(
  userId: string,
  input: CreateCareerAssessmentInput
) {
  return prisma.careerAssessment.create({
    data: {
      userId,
      overallScore: input.overallScore,
      summary: input.summary,
    },
  });
}

export async function getCareerAssessments(userId: string) {
  return prisma.careerAssessment.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}