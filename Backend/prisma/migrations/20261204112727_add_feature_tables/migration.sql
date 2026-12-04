-- CreateTable
CREATE TABLE "career_assessments" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "overallScore" INTEGER NOT NULL,
    "summary" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "career_assessments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "financial_simulations" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "scenario" TEXT NOT NULL,
    "savings" DOUBLE PRECISION NOT NULL,
    "emergencyFund" DOUBLE PRECISION NOT NULL,
    "monthlyIncome" DOUBLE PRECISION NOT NULL,
    "severance" DOUBLE PRECISION NOT NULL,
    "essentialExpenses" DOUBLE PRECISION NOT NULL,
    "nonessentialExpenses" DOUBLE PRECISION NOT NULL,
    "debtPayments" DOUBLE PRECISION NOT NULL,
    "cutPercentage" DOUBLE PRECISION,
    "delayMonths" INTEGER,
    "runwayMonths" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "financial_simulations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "career_transitions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "targetRole" TEXT NOT NULL,
    "skillCompatibility" INTEGER NOT NULL,
    "salaryRange" TEXT NOT NULL,
    "skillGaps" TEXT NOT NULL,
    "estimatedTrainingCost" DOUBLE PRECISION NOT NULL,
    "estimatedDuration" TEXT NOT NULL,
    "industryDemand" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "career_transitions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "jobs" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "arrangement" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "minSalary" DOUBLE PRECISION NOT NULL,
    "maxSalary" DOUBLE PRECISION NOT NULL,
    "salaryType" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "jobs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "job_skills" (
    "id" TEXT NOT NULL,
    "jobId" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "job_skills_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "job_interactions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "jobId" TEXT NOT NULL,
    "saved" BOOLEAN NOT NULL DEFAULT false,
    "applied" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "job_interactions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reskilling_roadmaps" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "targetCareer" TEXT NOT NULL,
    "estimatedDuration" TEXT NOT NULL,
    "estimatedCost" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reskilling_roadmaps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reskilling_milestones" (
    "id" TEXT NOT NULL,
    "roadmapId" TEXT NOT NULL,
    "skill" TEXT NOT NULL,
    "objective" TEXT NOT NULL,
    "resource" TEXT NOT NULL,
    "duration" TEXT NOT NULL,
    "cost" TEXT NOT NULL,
    "priority" TEXT NOT NULL,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reskilling_milestones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "post_layoff_plans" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "post_layoff_plans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "budget_items" (
    "id" TEXT NOT NULL,
    "planId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "planned" DOUBLE PRECISION NOT NULL,
    "actual" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "budget_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "job_search_goals" (
    "id" TEXT NOT NULL,
    "planId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "target" INTEGER NOT NULL,
    "unit" TEXT NOT NULL,
    "value" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "job_search_goals_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "job_applications" (
    "id" TEXT NOT NULL,
    "planId" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "salary" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "job_applications_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "career_assessments_userId_idx" ON "career_assessments"("userId");

-- CreateIndex
CREATE INDEX "financial_simulations_userId_idx" ON "financial_simulations"("userId");

-- CreateIndex
CREATE INDEX "career_transitions_userId_idx" ON "career_transitions"("userId");

-- CreateIndex
CREATE INDEX "job_skills_jobId_idx" ON "job_skills"("jobId");

-- CreateIndex
CREATE INDEX "job_interactions_jobId_idx" ON "job_interactions"("jobId");

-- CreateIndex
CREATE UNIQUE INDEX "job_interactions_userId_jobId_key" ON "job_interactions"("userId", "jobId");

-- CreateIndex
CREATE INDEX "reskilling_roadmaps_userId_idx" ON "reskilling_roadmaps"("userId");

-- CreateIndex
CREATE INDEX "reskilling_milestones_roadmapId_idx" ON "reskilling_milestones"("roadmapId");

-- CreateIndex
CREATE INDEX "post_layoff_plans_userId_idx" ON "post_layoff_plans"("userId");

-- CreateIndex
CREATE INDEX "budget_items_planId_idx" ON "budget_items"("planId");

-- CreateIndex
CREATE INDEX "job_search_goals_planId_idx" ON "job_search_goals"("planId");

-- CreateIndex
CREATE INDEX "job_applications_planId_idx" ON "job_applications"("planId");

-- AddForeignKey
ALTER TABLE "career_assessments" ADD CONSTRAINT "career_assessments_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "financial_simulations" ADD CONSTRAINT "financial_simulations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "career_transitions" ADD CONSTRAINT "career_transitions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "job_skills" ADD CONSTRAINT "job_skills_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "jobs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "job_interactions" ADD CONSTRAINT "job_interactions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "job_interactions" ADD CONSTRAINT "job_interactions_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "jobs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reskilling_roadmaps" ADD CONSTRAINT "reskilling_roadmaps_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reskilling_milestones" ADD CONSTRAINT "reskilling_milestones_roadmapId_fkey" FOREIGN KEY ("roadmapId") REFERENCES "reskilling_roadmaps"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_layoff_plans" ADD CONSTRAINT "post_layoff_plans_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "budget_items" ADD CONSTRAINT "budget_items_planId_fkey" FOREIGN KEY ("planId") REFERENCES "post_layoff_plans"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "job_search_goals" ADD CONSTRAINT "job_search_goals_planId_fkey" FOREIGN KEY ("planId") REFERENCES "post_layoff_plans"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "job_applications" ADD CONSTRAINT "job_applications_planId_fkey" FOREIGN KEY ("planId") REFERENCES "post_layoff_plans"("id") ON DELETE CASCADE ON UPDATE CASCADE;
