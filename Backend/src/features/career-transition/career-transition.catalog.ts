export type CareerOption = {
  role: string;
  requiredSkills: string[];
  salaryMin: number;
  salaryMax: number;
};

export const CAREER_CATALOG: CareerOption[] = [
  { role: "Business Analyst", requiredSkills: ["Data Analysis", "SQL", "BPMN", "User Stories", "Stakeholder Management"], salaryMin: 9_000_000, salaryMax: 14_000_000 },
  { role: "Project Coordinator", requiredSkills: ["Jira", "Agile", "Project Planning", "Risk Management", "Documentation"], salaryMin: 8_000_000, salaryMax: 12_000_000 },
  { role: "Data Analyst", requiredSkills: ["SQL", "Excel", "Python", "Data Visualization", "Statistics"], salaryMin: 10_000_000, salaryMax: 16_000_000 },
  { role: "Business Intelligence Analyst", requiredSkills: ["SQL", "Power BI", "Data Visualization", "Excel", "Data Modeling"], salaryMin: 11_000_000, salaryMax: 15_000_000 },
  { role: "Operations Analyst", requiredSkills: ["Operations Analysis", "Excel", "Process Improvement", "Reporting", "SQL"], salaryMin: 8_000_000, salaryMax: 12_000_000 },
  { role: "Product Operations Associate", requiredSkills: ["Project Coordination", "Process Improvement", "Documentation", "Excel", "Product Analytics"], salaryMin: 8_500_000, salaryMax: 11_000_000 },
  { role: "Risk Management Analyst", requiredSkills: ["Risk Assessment", "Excel", "Data Analysis", "Reporting", "Risk Framework"], salaryMin: 10_000_000, salaryMax: 14_000_000 },
  { role: "Project Management Officer", requiredSkills: ["Project Management", "Communication", "Risk Management", "Documentation", "Agile"], salaryMin: 9_000_000, salaryMax: 13_000_000 },
  { role: "Financial Planning Analyst", requiredSkills: ["Financial Modeling", "Budgeting", "Excel", "Forecasting", "Financial Reporting"], salaryMin: 12_000_000, salaryMax: 16_000_000 },
  { role: "Supply Chain Specialist", requiredSkills: ["Supply Chain Planning", "Inventory Management", "Excel", "Vendor Management", "Data Analysis"], salaryMin: 9_500_000, salaryMax: 11_500_000 },
];