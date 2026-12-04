import type { CreateFinancialSimulationInput } from "./financial-simulator.schema.js";

const MAX_RUNWAY_MONTHS = 120;
const PROJECTION_MONTHS = 12;

function round1(value: number) {
  return Math.round(value * 10) / 10;
}

function incomeForMonth(input: CreateFinancialSimulationInput, month: number) {
  if (input.scenario === "salary-cut") {
    return input.monthlyIncome * (1 - (input.cutPercentage ?? 0) / 100);
  }

  if (input.scenario === "delayed" && month > (input.delayMonths ?? 0)) {
    return input.monthlyIncome;
  }

  return 0;
}

export function calculateRunway(input: CreateFinancialSimulationInput) {
  const monthlyExpenses =
    input.essentialExpenses + input.nonessentialExpenses + input.debtPayments;

  const severance = input.scenario === "salary-cut" ? 0 : input.severance;
  const availableFunds = input.savings + input.emergencyFund + severance;

  let balance = availableFunds;
  let runwayMonths = MAX_RUNWAY_MONTHS;
  let depleted = false;

  const monthlyProjection: {
    month: number;
    income: number;
    expenses: number;
    balance: number;
  }[] = [];

  for (let month = 1; month <= MAX_RUNWAY_MONTHS; month++) {
    const income = incomeForMonth(input, month);
    const net = income - monthlyExpenses;

    if (!depleted && balance + net < 0) {
      runwayMonths = round1(month - 1 + balance / -net);
      depleted = true;
    }

    balance += net;

    if (month <= PROJECTION_MONTHS) {
      monthlyProjection.push({
        month,
        income: round1(income),
        expenses: round1(monthlyExpenses),
        balance: round1(balance),
      });
    }

    if (depleted && month >= PROJECTION_MONTHS) {
      break;
    }
  }

  const balanceAtMonth12 = monthlyProjection[PROJECTION_MONTHS - 1]?.balance ?? 0;
  const delayMonths = input.scenario === "delayed" ? (input.delayMonths ?? 0) : 0;

  return {
    monthlyExpenses: round1(monthlyExpenses),
    availableFunds: round1(availableFunds),
    monthlyBurn: round1(Math.max(0, monthlyExpenses - incomeForMonth(input, 1))),
    runwayMonths,
    shortfallMonths:
      input.scenario === "delayed"
        ? round1(Math.max(0, delayMonths - runwayMonths))
        : 0,
    shortfallAtMonth12: round1(Math.max(0, -balanceAtMonth12)),
    monthlyProjection,
  };
}