
export default function CareerResilienceAssessment() {
  const steps = [
    { number: 1, label: "Career Profile", status: "completed" },
    { number: 2, label: "Skills Assessment", status: "completed" },
    { number: 3, label: "Industry Relevance", status: "completed" },
    { number: 4, label: "Assessment Results", status: "active" },
  ];

  return (
    <main className="w-full min-w-0 min-h-screen bg-background p-4 sm:p-5 lg:p-7 space-y-5 lg:space-y-6 font-sans text-slate-700">

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-deep-navy tracking-tight">
            Career Resilience Assessment
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Evaluate skills, industry demand, and task-level AI automation exposure.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-xs font-medium">
            <svg className="w-4 h-4 text-blue-600 fill-current" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>Prototype Sample Data</span>
          </div>

          <div className="w-8 h-8 rounded-full bg-deep-navy text-white font-semibold text-xs flex items-center justify-center shrink-0">
            AP
          </div>
        </div>
      </div>

      {/* Stepper Bar */}
      <div className="bg-white rounded-xl p-3 sm:p-4 border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {steps.map((step) => {
          const isActive = step.status === "active";

          return (
            <div
              key={step.number}
              className={`flex items-center gap-3 px-3 sm:px-4 py-3 rounded-lg border text-xs sm:text-sm font-semibold transition ${
                isActive
                  ? "border-teal-600 bg-teal-50 text-teal-800"
                  : "border-slate-100 text-slate-600 bg-white"
              }`}
            >
              <span
                className={`w-7 h-7 shrink-0 rounded-lg flex items-center justify-center text-xs font-bold ${
                  isActive
                    ? "bg-primary text-white"
                    : "bg-teal-50 text-teal-700"
                }`}
              >
                {step.number}
              </span>
              <span>{step.label}</span>
            </div>
          );
        })}
      </div>

      {/* Main Results Card */}
      <div className="bg-white rounded-xl p-4 sm:p-6 lg:p-7 border border-slate-200 shadow-sm">

        {/* Status Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold mb-6">
          <svg className="w-3.5 h-3.5 text-teal-600 fill-current" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>Good Career Resilience</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

          {/* Left: Overall Score */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-bold text-deep-navy tracking-tight">
                76/100
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-400">
                Overall Index
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Your analytical problem-solving and adaptability keep your resilience above average, while shifting away from manual reporting will further reduce task automation exposure.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-2">
              <button className="cursor-pointer px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-medium text-deep-navy hover:bg-slate-50 transition">
                Retake Assessment
              </button>

              <button className="cursor-pointer px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-medium text-deep-navy hover:bg-slate-50 transition">
                Download Report
              </button>

              <button className="cursor-pointer w-full sm:w-auto px-5 py-2.5 rounded-lg bg-primary hover:bg-teal-800 text-white text-xs font-medium shadow-sm transition">
                Generate Reskilling Roadmap
              </button>
            </div>
          </div>

          {/* Middle: Radar Chart */}
          <div className="lg:col-span-4 flex justify-center py-4">
            <div className="relative w-64 h-64 max-w-full flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {/* Outer Grid */}
                <polygon points="100,20 176,75 147,165 53,165 24,75" fill="none" stroke="#E2E8F0" strokeWidth="1" />
                <polygon points="100,45 151,82 132,142 68,142 49,82" fill="none" stroke="#F1F5F9" strokeWidth="1" />
                <polygon points="100,70 126,89 116,119 84,119 74,89" fill="none" stroke="#F1F5F9" strokeWidth="1" />

                {/* Axes */}
                <line x1="100" y1="100" x2="100" y2="20" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="100" y1="100" x2="176" y2="75" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="100" y1="100" x2="147" y2="165" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="100" y1="100" x2="53" y2="165" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="100" y1="100" x2="24" y2="75" stroke="#E2E8F0" strokeWidth="1" />

                {/* Data Polygon */}
                <polygon
                  points="100,32 165,85 138,155 60,158 35,80"
                  fill="#0D9488"
                  fillOpacity="0.15"
                  stroke="#0D9488"
                  strokeWidth="2"
                />
              </svg>

              {/* Chart Labels */}
              <span className="absolute top-1 text-[10px] font-bold text-slate-600">
                Technical 72%
              </span>
              <span className="absolute right-0 top-1/3 translate-x-2 text-[10px] font-bold text-slate-600">
                Adaptability 84%
              </span>
              <span className="absolute bottom-1 right-8 text-[10px] font-bold text-slate-600">
                Digital 82%
              </span>
              <span className="absolute bottom-1 left-4 text-[10px] font-bold text-slate-600">
                Transferable 78%
              </span>
              <span className="absolute left-0 top-1/3 -translate-x-2 text-[10px] font-bold text-slate-600">
                Industry 64%
              </span>
            </div>
          </div>

          {/* Right: Stats Boxes */}
          <div className="lg:col-span-3 space-y-4">

            {/* Task Automation Box */}
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-deep-navy">
                  Task Automation Exposure
                </span>
                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-amber-600 block leading-tight">
                    38%
                  </span>
                  <span className="text-[10px] font-medium text-amber-600">
                    Moderate
                  </span>
                </div>
              </div>

              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: "38%" }} />
              </div>

              <p className="text-[11px] text-slate-500 pt-1 leading-normal">
                Routine reporting tasks are exposed to AI tools, not your entire role.
              </p>
            </div>

            {/* Skill Relevance Box */}
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-deep-navy">
                  Skill Relevance Score
                </span>
                <span className="text-xs font-bold text-teal-700 shrink-0">
                  79% Strong
                </span>
              </div>

              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full" style={{ width: "79%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">

        {/* Key Strengths */}
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-sm sm:text-base font-semibold text-deep-navy">
            Key Strengths
          </h2>

          <ul className="space-y-3 text-xs text-slate-500 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-teal-600 mt-0.5">•</span>
              <span><strong className="text-deep-navy">Strong Adaptability (84%)</strong> across cross-functional teams</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 mt-0.5">•</span>
              <span><strong className="text-deep-navy">Solid Digital Literacy (82%)</strong> with analytics spreadsheets</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 mt-0.5">•</span>
              <span><strong className="text-deep-navy">6 years of domain context</strong> in Operations & Supply Chain</span>
            </li>
          </ul>
        </div>

        {/* Improvement Areas */}
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-sm sm:text-base font-semibold text-deep-navy">
            Improvement Areas
          </h2>

          <ul className="space-y-3 text-xs text-slate-500 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">•</span>
              <span>Intermediate SQL & automated BI dashboarding</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">•</span>
              <span>Formal Business Analysis & requirements documentation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">•</span>
              <span>Reducing reliance on manual data consolidation</span>
            </li>
          </ul>
        </div>

        {/* Next Recommendations */}
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-sm sm:text-base font-semibold text-deep-navy">
            Next Recommendations
          </h2>

          <ul className="space-y-3 text-xs text-slate-500 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-teal-600 mt-0.5">•</span>
              <span>Prioritize SQL & Looker/Power BI in your Reskilling Roadmap</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 mt-0.5">•</span>
              <span>Explore Business Analyst (85% compatibility) in Transition Map</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 mt-0.5">•</span>
              <span>Maintain 6 months of liquid emergency runway</span>
            </li>
          </ul>
        </div>
      </div>

    </main>
  );
}
