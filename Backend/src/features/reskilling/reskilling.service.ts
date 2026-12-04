import { prisma } from "../../config/prisma.js";
import type { CreateReskillingRoadmapInput } from "./reskilling.schema.js";

export async function createRoadmap(
  userId: string,
  input: CreateReskillingRoadmapInput
) {
  const { milestones, ...roadmapData } = input;

  return prisma.reskillingRoadmap.create({
    data: {
      userId,
      ...roadmapData,
      milestones: {
        create: milestones,
      },
    },
    include: { milestones: true },
  });
}

export async function getRoadmaps(userId: string) {
  return prisma.reskillingRoadmap.findMany({
    where: { userId },
    include: { milestones: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function updateMilestoneCompletion(
  userId: string,
  milestoneId: string,
  completed: boolean
) {
  const milestone = await prisma.reskillingMilestone.findFirst({
    where: {
      id: milestoneId,
      roadmap: { userId },
    },
    select: { id: true },
  });

  if (!milestone) {
    return null;
  }

  return prisma.reskillingMilestone.update({
    where: { id: milestoneId },
    data: { completed },
  });
}