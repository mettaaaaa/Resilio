import { CAREER_CATALOG } from "./career-transition.catalog.js";

const COST_PER_MISSING_SKILL = 1_500_000;
const MONTHS_PER_MISSING_SKILL = 1.5;

function formatRupiah(amount: number) {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function formatDuration(months: number) {
  if (months === 0) return "No additional training needed";
  return `${months} ${months === 1 ? "month" : "months"}`;
}

export function recommendCareers(userSkills: string[], limit = 5) {
  const owned = new Set(userSkills.map((skill) => skill.toLowerCase()));

  return CAREER_CATALOG.map((career) => {
    const matchedSkills = career.requiredSkills.filter((skill) =>
      owned.has(skill.toLowerCase()),
    );
    const skillGaps = career.requiredSkills.filter(
      (skill) => !owned.has(skill.toLowerCase()),
    );

    const skillCompatibility = Math.round(
      (matchedSkills.length / career.requiredSkills.length) * 100,
    );

    const gapRatio = skillGaps.length / career.requiredSkills.length;
    const difficulty =
      gapRatio <= 0.25 ? "Easy" : gapRatio <= 0.6 ? "Moderate" : "Hard";

    const months = Math.ceil(skillGaps.length * MONTHS_PER_MISSING_SKILL);

    return {
      targetRole: career.role,
      skillCompatibility,
      matchedSkills,
      skillGaps,
      difficulty,
      salaryRange: `${formatRupiah(career.salaryMin)} - ${formatRupiah(career.salaryMax)} / month`,
      estimatedTrainingCost: skillGaps.length * COST_PER_MISSING_SKILL,
      estimatedDuration: formatDuration(months),
    };
  })
    .sort((a, b) => b.skillCompatibility - a.skillCompatibility)
    .slice(0, limit);
}