import { prisma } from "../../config/prisma.js";
import type {
  CreateBudgetItemInput,
  CreateGoalInput,
  CreatePostLayoffPlanInput,
  UpdateBudgetItemInput,
  UpdateGoalInput,
} from "./post-layoff.schema.js";

const planInclude = {
  budgets: true,
  goals: true,
  applications: true,
} as const;

export async function getPostLayoffPlan(userId: string) {
  return prisma.postLayoffPlan.findFirst({
    where: { userId },
    include: planInclude,
    orderBy: { createdAt: "desc" },
  });
}

export async function createPostLayoffPlan(
  userId: string,
  input: CreatePostLayoffPlanInput
) {
  return prisma.postLayoffPlan.create({
    data: {
      userId,
      budgets: { create: input.budgets },
      goals: { create: input.goals },
      applications: { create: input.applications },
    },
    include: planInclude,
  });
}

export async function addBudgetItem(userId: string, input: CreateBudgetItemInput) {
  const plan = await getPostLayoffPlan(userId);
  if (!plan) return null;
  return prisma.budgetItem.create({ data: { planId: plan.id, ...input } });
}

export async function addJobSearchGoal(userId: string, input: CreateGoalInput) {
  const plan = await getPostLayoffPlan(userId);
  if (!plan) return null;
  return prisma.jobSearchGoal.create({ data: { planId: plan.id, ...input } });
}
export async function updateBudgetItem(
  userId: string,
  budgetId: string,
  input: UpdateBudgetItemInput
) {
  const budget = await prisma.budgetItem.findFirst({
    where: { id: budgetId, plan: { userId } },
    select: { id: true },
  });
  if (!budget) return null;

  return prisma.budgetItem.update({ where: { id: budgetId }, data: input });
}

export async function updateJobSearchGoal(
  userId: string,
  goalId: string,
  input: UpdateGoalInput
) {
  const goal = await prisma.jobSearchGoal.findFirst({
    where: { id: goalId, plan: { userId } },
    select: { id: true },
  });
  if (!goal) return null;

  return prisma.jobSearchGoal.update({ where: { id: goalId }, data: input });
}

export async function addApplication(
  userId: string,
  input: { role: string; company: string; salary: string; status: string }
) {
  const plan = await getPostLayoffPlan(userId);
  if (!plan) return null;

  return prisma.jobApplication.create({
    data: { planId: plan.id, ...input },
  });
}

export async function updateApplication(
  userId: string,
  applicationId: string,
  input: { role?: string; company?: string; salary?: string; status?: string }
) {
  const application = await prisma.jobApplication.findFirst({
    where: { id: applicationId, plan: { userId } },
    select: { id: true },
  });
  if (!application) return null;

  return prisma.jobApplication.update({
    where: { id: applicationId },
    data: input,
  });
}

export async function deleteApplication(userId: string, applicationId: string) {
  const application = await prisma.jobApplication.findFirst({
    where: { id: applicationId, plan: { userId } },
    select: { id: true },
  });
  if (!application) return false;

  await prisma.jobApplication.delete({ where: { id: applicationId } });
  return true;
}