import type { CreateCareerAssessmentInput } from "./career-assessment.schema.js";

const MAX_POINTS = {
  skillRelevance: 25,
  industryOutlook: 20,
  automationExposure: 25,
  learningHabit: 15,
  professionalNetwork: 15,
} as const;

const OUTLOOK_POINTS = { growing: 20, stable: 12, declining: 4 } as const;
const AUTOMATION_POINTS = { low: 25, medium: 14, high: 4 } as const;
const LEARNING_POINTS = { regular: 15, occasional: 8, rare: 2 } as const;

function scaleRating(rating: number, maxPoints: number) {
  return ((rating - 1) / 4) * maxPoints;
}

const VULNERABILITY_MESSAGES = {
  skillRelevance: "Your skills are currently in low demand in the job market",
  industryOutlook: "The industry you work in is currently in decline",
  automationExposure: "A significant portion of your routine tasks could easily be automated by AI",
  learningHabit: "You rarely engage in learning new skills",
  professionalNetwork: "Your professional network is limited",
} as const;

const FACTORS = [
  "skillRelevance",
  "industryOutlook",
  "automationExposure",
  "learningHabit",
  "professionalNetwork",
] as const;

export function calculateCareerResilience(input: CreateCareerAssessmentInput) {
  const points = {
    skillRelevance: scaleRating(input.skillRelevance, MAX_POINTS.skillRelevance),
    industryOutlook: OUTLOOK_POINTS[input.industryOutlook],
    automationExposure: AUTOMATION_POINTS[input.automationExposure],
    learningHabit: LEARNING_POINTS[input.learningHabit],
    professionalNetwork: scaleRating(input.professionalNetwork, MAX_POINTS.professionalNetwork),
  };

  const overallScore = Math.round(
    FACTORS.reduce((total, factor) => total + points[factor], 0),
  );

  const vulnerabilities = FACTORS.filter(
    (factor) => points[factor] < MAX_POINTS[factor] * 0.4,
  ).map((factor) => VULNERABILITY_MESSAGES[factor]);

  const level = overallScore >= 75 ? "high" : overallScore >= 50 ? "medium" : "low";
  const label = { high: "Tough", medium: "Pretty tough", low: "Vulnerable" }[level];

  const summary =
    `Career resilience score ${overallScore}/100 (${label}). ` +
    (vulnerabilities.length > 0
      ? `Areas to strengthen: ${vulnerabilities.join("; ")}.`
      : "Tidak ada kerentanan besar yang terdeteksi.");

  return { overallScore, level, summary, vulnerabilities };
}