import { prisma } from "../../config/prisma.js";
import type { CreateCareerAssessmentInput } from "./career-assessment.schema.js";
import { calculateCareerResilience } from "./career-assessment.calculator.js"; // BARU


export async function createCareerAssessment(
  userId: string,
  input: CreateCareerAssessmentInput
) {
  const result = calculateCareerResilience(input);

  const assessment = await prisma.careerAssessment.create({
    data: {
      userId,
      overallScore: result.overallScore,
      summary: result.summary,
    },
  });

  return { ...assessment, level: result.level, vulnerabilities: result.vulnerabilities };
}

export async function getCareerAssessments(userId: string) {
  return prisma.careerAssessment.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}