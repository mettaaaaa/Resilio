
import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "../api/client";

type Scenario = "job-loss" | "salary-cut" | "delayed";

interface FinancialInputs {
  savings: number;
  emergency: number;
  income: number;
  severance: number;
  essential: number;
  nonessential: number;
  debt: number;
}

const initialInputs: FinancialInputs = {
  savings: 44000000,
  emergency: 18000000,
  income: 11500000,
  severance: 12000000,
  essential: 5500000,
  nonessential: 1500000,
  debt: 1000000,
};

const formatIDR = (value: number) =>
  "Rp " + Math.round(value).toLocaleString("id-ID");

type SavedSimulation = { scenario: Scenario; savings: number; emergencyFund: number; monthlyIncome: number; severance: number; essentialExpenses: number; nonessentialExpenses: number; debtPayments: number; cutPercentage: number | null; delayMonths: number | null; runwayMonths: number; };
type SimulationResponse = { data: { simulation: SavedSimulation & { breakdown: { monthlyBurn: number; runwayMonths: number; shortfallAtMonth12: number; }; }; }; };
type SimulationsResponse = { data: { simulations: SavedSimulation[] }; };

function FinancialSimulator({ token }: { token: string }) {
  const [inputs, setInputs] = useState<FinancialInputs>(initialInputs);
  const [scenario, setScenario] = useState<Scenario>("job-loss");
  const [cutPercentage, setCutPercentage] = useState(25);
  const [delayMonths, setDelayMonths] = useState(6);
  const [serverResult, setServerResult] = useState<SimulationResponse["data"]["simulation"] | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest<SimulationsResponse>("/financial-simulations", { token })
      .then(({ data }) => {
        if (!active || data.simulations.length === 0) return;
        const latest = data.simulations[0];
        setInputs({ savings: latest.savings, emergency: latest.emergencyFund, income: latest.monthlyIncome, severance: latest.severance, essential: latest.essentialExpenses, nonessential: latest.nonessentialExpenses, debt: latest.debtPayments });
        setScenario(latest.scenario);
        setCutPercentage(latest.cutPercentage ?? 25);
        setDelayMonths(latest.delayMonths ?? 6);
        setNotice("Loaded your latest saved simulation.");
      })
      .catch((error: unknown) => {
        if (active) setNotice(error instanceof Error ? `Could not load saved simulations: ${error.message}` : "Could not load saved simulations.");
      });
    return () => { active = false; };
  }, [token]);

  async function saveSimulation() {
    setBusy(true);
    setNotice("");
    try {
      const response = await apiRequest<SimulationResponse>("/financial-simulations", {
        method: "POST", token,
        body: { scenario, savings: inputs.savings, emergencyFund: inputs.emergency, monthlyIncome: inputs.income, severance: inputs.severance, essentialExpenses: inputs.essential, nonessentialExpenses: inputs.nonessential, debtPayments: inputs.debt, ...(scenario === "salary-cut" ? { cutPercentage } : {}), ...(scenario === "delayed" ? { delayMonths } : {}) },
      });
      setServerResult(response.data.simulation);
      setNotice("Simulation calculated and saved by the backend.");
    } catch (error) {
      setNotice(error instanceof Error ? `Could not save simulation: ${error.message}` : "Could not save simulation.");
    } finally { setBusy(false); }
  }

  const updateInput = (field: keyof FinancialInputs, value: string) => {
    setServerResult(null);
    setInputs((prev) => ({
      ...prev,
      [field]: Math.max(0, Number(value) || 0),
    }));
  };

  const result = useMemo(() => {
    const {
      savings,
      emergency,
      income,
      severance,
      essential,
      nonessential,
      debt,
    } = inputs;

    const expenses = essential + nonessential + debt;

    const startPool =
      savings +
      emergency +
      (scenario === "salary-cut" ? 0 : severance);

    const baselinePool = savings + emergency + severance;

    const points = [startPool];
    const baselinePoints = [baselinePool];

    let balance = startPool;
    let baselineBalance = baselinePool;

    const rows: {
      month: number;
      income: number;
      expenses: number;
      balance: number;
    }[] = [];

    for (let month = 1; month <= 12; month++) {
      let monthlyIncome = 0;

      if (scenario === "salary-cut") {
        monthlyIncome = income * (1 - cutPercentage / 100);
      }

      if (scenario === "delayed" && month > delayMonths) {
        monthlyIncome = income;
      }

      balance += monthlyIncome - expenses;
      baselineBalance -= expenses;

      points.push(balance);
      baselinePoints.push(baselineBalance);

      if (month <= 6) {
        rows.push({
          month,
          income: monthlyIncome,
          expenses,
          balance,
        });
      }
    }

    const netBurn =
      scenario === "salary-cut"
        ? Math.max(0, expenses - income * (1 - cutPercentage / 100))
        : expenses;

    const runway =
      netBurn > 0 ? (startPool / netBurn).toFixed(1) + " mos" : "24+ mos";

    const shortfall =
      points[12] < 0 ? formatIDR(Math.abs(points[12])) : "Rp 0";

    return {
      expenses,
      startPool,
      points,
      baselinePoints,
      rows,
      netBurn,
      runway,
      shortfall,
    };
  }, [inputs, scenario, cutPercentage, delayMonths]);

  const displayedRunway = serverResult ? `${serverResult.breakdown.runwayMonths.toFixed(1)} mos` : result.runway;
  const displayedBurn = serverResult?.breakdown.monthlyBurn ?? result.netBurn;
  const displayedShortfall = serverResult ? formatIDR(serverResult.breakdown.shortfallAtMonth12) : result.shortfall;

  const maxValue = Math.max(
    10000000,
    ...result.points,
    ...result.baselinePoints
  );

  const minValue = Math.min(0, ...result.points, ...result.baselinePoints);
  const chartRange = maxValue - minValue || 1;

  const mapX = (index: number) => 60 + (index / 12) * 510;
  const mapY = (value: number) =>
    180 - ((value - minValue) / chartRange) * 150;

  const activeLine = result.points
    .map((value, index) => `${mapX(index)},${mapY(value)}`)
    .join(" ");

  const baselineLine = result.baselinePoints
    .map((value, index) => `${mapX(index)},${mapY(value)}`)
    .join(" ");

  const zeroY = mapY(0);

  const inputFields: {
    label: string;
    field: keyof FinancialInputs;
    step: number;
  }[] = [
    { label: "Current savings (Rp)", field: "savings", step: 500000 },
    { label: "Emergency fund (Rp)", field: "emergency", step: 500000 },
    { label: "Monthly income (Rp)", field: "income", step: 500000 },
    { label: "Expected severance (Rp)", field: "severance", step: 500000 },
    { label: "Essential expenses / mo", field: "essential", step: 250000 },
    { label: "Non-essential / mo", field: "nonessential", step: 250000 },
    {
      label: "Debt & installment obligations / mo",
      field: "debt",
      step: 250000,
    },
  ];

  const scenarios: { value: Scenario; label: string }[] = [
    { value: "job-loss", label: "Job Loss (0%)" },
    { value: "salary-cut", label: "Salary Cut" },
    { value: "delayed", label: "Delayed Hire" },
  ];

  return (
    <main className="w-full min-w-0 p-4 sm:p-6 lg:p-8 flex flex-col gap-6 max-w-[1440px] mx-auto">

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">

        {/* Financial Inputs */}
        <section className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 flex flex-col gap-5">

          <div>
            <h2 className="text-xl font-bold text-[#172B4D]">
              Financial Inputs (IDR)
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Modify any figure to recalculate your runway instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {inputFields.map((item) => (
              <label
                key={item.field}
                className={`flex flex-col gap-1 ${
                  item.field === "debt" ? "sm:col-span-2" : ""
                }`}
              >
                <span className="text-sm font-semibold text-[#172B4D]">
                  {item.label}
                </span>

                <input
                  type="number"
                  min="0"
                  step={item.step}
                  value={inputs[item.field]}
                  onChange={(e) =>
                    updateInput(item.field, e.target.value)
                  }
                  className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-800 tabular-nums outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
                />
              </label>
            ))}
          </div>

          {/* Scenario Selection */}
          <div className="pt-4 border-t border-slate-200 flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-[#172B4D]">
              Scenario Selection
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {scenarios.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => { setScenario(item.value); setServerResult(null); }}
                  className={`px-3 py-2.5 rounded-lg border text-sm font-medium transition cursor-pointer ${
                    scenario === item.value
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-slate-200 text-[#172B4D] hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {scenario === "salary-cut" && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                <label
                  htmlFor="cut-percentage"
                  className="text-sm font-medium text-[#172B4D]"
                >
                  Salary reduction %
                </label>

                <select
                  id="cut-percentage"
                  value={cutPercentage}
                  onChange={(e) => { setCutPercentage(Number(e.target.value)); setServerResult(null); }}
                  className="w-full sm:w-auto rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white"
                >
                  <option value={25}>25% reduction</option>
                  <option value={50}>50% reduction</option>
                  <option value={75}>75% reduction</option>
                </select>
              </div>
            )}

            {scenario === "delayed" && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                <label
                  htmlFor="delay-months"
                  className="text-sm font-medium text-[#172B4D]"
                >
                  Unemployed duration
                </label>

                <select
                  id="delay-months"
                  value={delayMonths}
                  onChange={(e) => { setDelayMonths(Number(e.target.value)); setServerResult(null); }}
                  className="w-full sm:w-auto rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white"
                >
                  <option value={1}>1 month</option>
                  <option value={3}>3 months</option>
                  <option value={6}>6 months</option>
                  <option value={12}>12 months</option>
                </select>
              </div>
            )}
          </div>
        </section>

          <button type="button" onClick={saveSimulation} disabled={busy} className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60">{busy ? "Saving simulation…" : "Calculate and save simulation"}</button>
          {notice && <p role="status" className="text-sm text-slate-600">{notice}</p>}        {/* Results */}
        <section className="xl:col-span-7 flex flex-col gap-6 min-w-0">

          {/* Summary Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            <article className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
              <span className="text-xs text-slate-500 block">
                Estimated Runway
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-[#172B4D] tabular-nums mt-2 block">
                {displayedRunway}
              </span>
              <span className="text-xs text-[#0F766E] block mt-2">
                Including severance & emergency fund
              </span>
            </article>

            <article className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
              <span className="text-xs text-slate-500 block">
                Monthly Net Burn
              </span>
              <span className="text-xl sm:text-2xl font-bold text-[#172B4D] tabular-nums mt-2 block break-words">
                {formatIDR(displayedBurn)}
              </span>
              <span className="text-xs text-slate-500 block mt-2">
                Essential + non-essential + debt
              </span>
            </article>

            <article className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
              <span className="text-xs text-slate-500 block">
                12-Month Shortfall
              </span>
              <span className="text-xl sm:text-2xl font-bold text-amber-700 tabular-nums mt-2 block break-words">
                {displayedShortfall}
              </span>
              <span className="text-xs text-slate-500 block mt-2">
                Gap if unemployed 12 months
              </span>
            </article>
          </div>

          {/* Chart */}
          <article className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 flex flex-col gap-4 min-w-0">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#172B4D]">
                Projected Savings Over 12 Months
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Comparing your active scenario (teal) vs. baseline zero-income
                burn (slate dashed).
              </p>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 600 220"
                className="w-full min-w-[420px] h-auto"
                role="img"
                aria-label="Projected savings over 12 months"
              >
                <line
                  x1="60"
                  y1={zeroY}
                  x2="570"
                  y2={zeroY}
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                />

                <polyline
                  points={baselineLine}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />

                <polyline
                  points={activeLine}
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {result.points.map((value, index) => (
                  <circle
                    key={index}
                    cx={mapX(index)}
                    cy={mapY(value)}
                    r="3.5"
                    fill={value < 0 ? "#DC2626" : "#0F766E"}
                  />
                ))}

                {[0, 2, 4, 6, 8, 10, 12].map((month) => (
                  <text
                    key={month}
                    x={mapX(month)}
                    y="205"
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="11"
                  >
                    M{month}
                  </text>
                ))}

                <text
                  x="52"
                  y="34"
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="11"
                >
                  {Math.round(maxValue / 1000000)}M
                </text>

                <text
                  x="52"
                  y={zeroY + 4}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="11"
                >
                  0
                </text>
              </svg>
            </div>

            <div className="flex flex-wrap gap-5 text-xs text-slate-500">
              <span className="flex items-center gap-2">
                <span className="w-5 h-0.5 bg-[#0F766E]" />
                Active scenario
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 border-t-2 border-dashed border-slate-400" />
                Baseline
              </span>
            </div>
          </article>

          {/* Monthly Breakdown */}
          <article className="bg-white border border-slate-200 rounded-xl overflow-hidden min-w-0">
            <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h2 className="text-lg font-semibold text-[#172B4D]">
                Month-by-Month Projection
              </h2>
              <span className="text-xs text-slate-500">
                First 6 months shown
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-xs font-semibold text-[#172B4D]">
                      Month
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#172B4D] text-right">
                      Remaining Income
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#172B4D] text-right">
                      Expenses
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#172B4D] text-right">
                      Ending Balance
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-200 text-sm tabular-nums">
                  {result.rows.map((row) => (
                    <tr key={row.month} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-[#172B4D] font-medium">
                        Month {row.month}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-700">
                        {formatIDR(row.income)}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-700">
                        {formatIDR(row.expenses)}
                      </td>
                      <td
                        className={`px-4 py-3 text-right font-semibold ${
                          row.balance < 0
                            ? "text-red-700"
                            : "text-[#172B4D]"
                        }`}
                      >
                        {formatIDR(row.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Assumptions */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
            <span className="text-blue-600 text-lg shrink-0">ⓘ</span>
            <p className="text-sm text-[#172B4D] leading-relaxed">
              <strong>Calculation Assumptions:</strong> Starting liquid pool
              equals Current Savings + Emergency Fund + Expected One-Time
              Severance. Each month subtracts Essential Expenses,
              Non-Essential Expenses, and Debt Obligations, and adds any
              remaining income under your selected scenario.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default FinancialSimulator;
