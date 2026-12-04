import { CAREER_CATALOG } from "../career-transition/career-transition.catalog.js";

type SkillPlan = { resource: string; months: number; cost: number };
type Priority = "High" | "Medium" | "Low";

const SKILL_PLANS: Record<string, SkillPlan> = {
  typescript: { resource: "Official TypeScript handbook + convert a small JS project", months: 1.5, cost: 1_500_000 },
  react: { resource: "Official React docs + build a small CRUD app", months: 2, cost: 2_000_000 },
  javascript: { resource: "MDN JavaScript guide + 30 small exercises", months: 2, cost: 1_500_000 },
  sql: { resource: "Interactive SQL course + practice on a sample database", months: 1.5, cost: 1_000_000 },
  python: { resource: "Beginner Python course + 3 small scripts", months: 2, cost: 1_500_000 },
  docker: { resource: "Official Docker getting-started + containerize one app", months: 1, cost: 1_000_000 },
  git: { resource: "Pro Git book (first chapters) + contribute to a practice repo", months: 0.5, cost: 0 },
  figma: { resource: "Figma beginner course + redesign one existing screen", months: 1.5, cost: 1_500_000 },
};

const DEFAULT_PLAN: SkillPlan = {
  resource: "Self-study with official documentation and one small practice project",
  months: 1.5,
  cost: 1_500_000,
};

const PRIORITY_RANK: Record<Priority, number> = { High: 0, Medium: 1, Low: 2 };

function demandCount(skill: string) {
  return CAREER_CATALOG.filter((career) =>
    career.requiredSkills.some((required) => required.toLowerCase() === skill.toLowerCase()),
  ).length;
}

function priorityFor(count: number): Priority {
  if (count >= 2) return "High";
  if (count === 1) return "Medium";
  return "Low";
}

function formatRupiah(amount: number) {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function formatMonths(months: number) {
  return `${months} ${months === 1 ? "month" : "months"}`;
}

export function generateRoadmap(targetCareer: string, skillGaps: string[]) {
  const skills = [...new Map(skillGaps.map((s) => [s.toLowerCase(), s])).values()];

  const items = skills
    .map((skill) => {
      const plan = SKILL_PLANS[skill.toLowerCase()] ?? DEFAULT_PLAN;
      return { skill, plan, priority: priorityFor(demandCount(skill)) };
    })
    .sort(
      (a, b) =>
        PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] || a.plan.months - b.plan.months,
    );

  const totalMonths = items.reduce((sum, item) => sum + item.plan.months, 0);
  const totalCost = items.reduce((sum, item) => sum + item.plan.cost, 0);

  return {
    targetCareer,
    estimatedDuration: formatMonths(Math.ceil(totalMonths)),
    estimatedCost: totalCost,
    milestones: items.map(({ skill, plan, priority }) => ({
      skill,
      objective: `Reach working proficiency in ${skill} for the ${targetCareer} role`,
      resource: plan.resource,
      duration: formatMonths(plan.months),
      cost: formatRupiah(plan.cost),
      priority,
      completed: false,
    })),
  };
}