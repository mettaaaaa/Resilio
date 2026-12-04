import { prisma } from "../../config/prisma.js";
import { AppError } from "../../utils/app-error.js"; // BARU
import { recommendCareers } from "./career-transition.recommender.js"; // BARU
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

// BARU: rekomendasi dihitung dari skill di profil user (tidak disimpan)
export async function getCareerRecommendations(userId: string) {
  const profile = await prisma.userProfile.findUnique({
    where: { userId },
    select: { skills: true },
  });

  // Tanpa skill, tidak ada yang bisa dibandingkan
  if (!profile || profile.skills.length === 0) {
    throw new AppError(400, "Add skills to your profile first (PUT /api/profile)");
  }

  return recommendCareers(profile.skills);
}