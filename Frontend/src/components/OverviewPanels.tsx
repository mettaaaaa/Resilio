
function OverviewPanels() {
  return (
    <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">

      {/* Career Resilience Overview */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold text-deep-navy">
              Career Resilience Overview
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Five-dimension breakdown of your current role readiness.
            </p>
          </div>

          <button className="cursor-pointer text-xs text-primary font-medium">
            Full Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center mt-5">

          {/* Radar Chart */}
          <div className="flex justify-center">
            <svg viewBox="0 0 300 260" className="w-full max-w-[300px]">
              {/* Radar grid */}
              <polygon
                points="150,105 172,121 164,147 136,147 128,121"
                fill="none"
                stroke="#dbe4ea"
              />
              <polygon
                points="150,82 194,114 177,166 123,166 106,114"
                fill="none"
                stroke="#dbe4ea"
              />
              <polygon
                points="150,59 216,107 190,185 110,185 84,107"
                fill="none"
                stroke="#dbe4ea"
              />
              <polygon
                points="150,36 238,100 203,204 97,204 62,100"
                fill="none"
                stroke="#dbe4ea"
              />

              {/* Radar axis */}
              <line x1="150" y1="130" x2="150" y2="36" stroke="#dbe4ea" />
              <line x1="150" y1="130" x2="238" y2="100" stroke="#dbe4ea" />
              <line x1="150" y1="130" x2="203" y2="204" stroke="#dbe4ea" />
              <line x1="150" y1="130" x2="97" y2="204" stroke="#dbe4ea" />
              <line x1="150" y1="130" x2="62" y2="100" stroke="#dbe4ea" />

              {/* Score area */}
              <polygon
                points="150,64 221,106 176,166 104,194 89,109"
                fill="#0d9488"
                fillOpacity="0.15"
                stroke="#0f766e"
                strokeWidth="2"
              />

              {/* Score points */}
              {[
                [150, 64],
                [221, 106],
                [176, 166],
                [104, 194],
                [89, 109],
              ].map(([x, y], index) => (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="3"
                  fill="#0f766e"
                />
              ))}

              {/* Labels */}
              <g fill="#475569" fontSize="9" textAnchor="middle">
                <text x="150" y="20">Technical (72%)</text>
                <text x="260" y="100">Adaptability (84%)</text>
                <text x="220" y="225">Digital (82%)</text>
                <text x="78" y="225">Transferable (78%)</text>
                <text x="35" y="100">Industry (64%)</text>
              </g>
            </svg>
          </div>

          {/* Strengths */}
          <div className="space-y-3">
            <div className="bg-teal-50 border border-teal-100 rounded-lg p-3">
              <p className="text-[11px] text-teal-700">
                Strongest Area
              </p>
              <h3 className="text-xs font-semibold text-deep-navy mt-1">
                Adaptability (84%)
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Cross-functional problem solving transfers well into Business Analysis.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-lg p-3">
              <p className="text-[11px] text-amber-700">
                Area to Strengthen
              </p>
              <h3 className="text-xs font-semibold text-deep-navy mt-1">
                Industry Relevance (64%)
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Legacy manual reporting has higher AI automation exposure.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold text-deep-navy">
              Financial Overview
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              6-month projected savings assuming zero income (job loss stress test).
            </p>
          </div>

          <button className="cursor-pointer text-xs text-primary font-medium">
            Adjust Inputs
          </button>
        </div>

        {/* Financial Summary */}
        <div className="grid grid-cols-3 gap-2 mt-8">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
            <p className="text-[10px] text-slate-500">Total Savings</p>
            <p className="text-xs font-semibold text-deep-navy mt-1">
              Rp 44.000.000
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
            <p className="text-[10px] text-slate-500">Monthly Burn</p>
            <p className="text-xs font-semibold text-deep-navy mt-1">
              Rp 8.000.000
            </p>
          </div>

          <div className="bg-teal-50 border border-teal-100 rounded-lg p-3">
            <p className="text-[10px] text-teal-700">Est. Runway</p>
            <p className="text-xs font-semibold text-deep-navy mt-1">
              5.5 Months
            </p>
          </div>
        </div>

        {/* Financial Line Chart */}
        <div className="mt-6">
          <svg viewBox="0 0 440 200" className="w-full">
            {/* Horizontal grid */}
            {[35, 65, 95, 125].map((y) => (
              <line
                key={y}
                x1="55"
                y1={y}
                x2="410"
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="3 4"
              />
            ))}

            {/* Y-axis labels */}
            <g fill="#94a3b8" fontSize="10">
              <text x="5" y="39">44M</text>
              <text x="5" y="69">30M</text>
              <text x="5" y="99">15M</text>
              <text x="18" y="129">0</text>
            </g>

            {/* Area under line */}
            <path
              d="M55 35 L110 50 L165 65 L220 80 L275 95 L330 110 L385 120 L385 125 L55 125 Z"
              fill="#0f766e"
              fillOpacity="0.10"
            />

            {/* Line */}
            <polyline
              points="55,35 110,50 165,65 220,80 275,95 330,110 385,125"
              fill="none"
              stroke="#0f766e"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points */}
            {[
              [55, 35],
              [110, 50],
              [165, 65],
              [220, 80],
              [275, 95],
              [330, 110],
            ].map(([x, y], index) => (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="3"
                fill="#0f766e"
              />
            ))}

            <circle cx="385" cy="125" r="3.5" fill="#d97706" />

            {/* X-axis labels */}
            <g fill="#94a3b8" fontSize="10" textAnchor="middle">
              <text x="55" y="148">Now</text>
              <text x="110" y="148">M1</text>
              <text x="165" y="148">M2</text>
              <text x="220" y="148">M3</text>
              <text x="275" y="148">M4</text>
              <text x="330" y="148">M5</text>
              <text x="385" y="148" fill="#d97706">M6</text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

export default OverviewPanels;
