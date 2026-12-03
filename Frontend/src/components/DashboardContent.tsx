import OverviewPanels from "./OverviewPanels";
const statistics = [
  {
    title: "Resilience Score",
    value: "76/100",
    badge: "Good",
    description: "Strong adaptability and digital literacy; moderate task automation exposure.",
    button: "View Assessment",
  },
  {
    title: "Financial Runway",
    value: "5.5",
    unit: "months",
    badge: "Baseline",
    description: "Based on Rp 44.000.000 savings and Rp 8.000.000 monthly expenses.",
    button: "Simulate Scenarios",
  },
  {
    title: "Skill Development",
    value: "4 of 7",
    unit: "skills completed",
    badge: "57%",
    description: "Target role: Business Analyst (3 modules left).",
    button: "View Roadmap",
    progress: true,
  },
  {
    title: "Job Applications",
    value: "12",
    unit: "applications",
    badge: "Active",
    description: "3 interviews in progress; 2 saved matches above Rp 10M.",
    button: "Track Applications",
  },
];

function DashboardContent() {
  return (
    <div className="p-7 space-y-6">

      {/* Preparation Mode Banner */}
      <section className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex items-center justify-between gap-5">
        <div className="flex items-start gap-3">
          <div className="bg-white rounded-lg p-2 text-blue-600">
            ♢
          </div>

          <div>
            <h2 className="font-semibold text-deep-navy">
              Preparation Mode: Strengthening Career Security
            </h2>

            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              You are currently employed. Focus on building transferable
              skills and maintaining a 6-month emergency buffer.
            </p>
          </div>
        </div>

        <button className="shrink-0 bg-white border border-slate-200 rounded-lg px-4 py-2 text-xs font-medium text-deep-navy hover:bg-slate-50">
          Preview Post-Layoff Mode
        </button>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statistics.map((item) => (
          <div
            key={item.title}
            className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col min-h-[258px]"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs text-slate-500">
                {item.title}
              </h3>

              <span className="text-[10px] rounded-full px-2 py-1 bg-teal-50 text-teal-700">
                {item.badge}
              </span>
            </div>

            <div className="flex items-baseline gap-2 mt-3">
              <span className="text-3xl font-bold text-deep-navy">
                {item.value}
              </span>

              {item.unit && (
                <span className="text-xs text-slate-500">
                  {item.unit}
                </span>
              )}
            </div>

            {item.progress && (
              <div className="w-full h-2 bg-slate-100 rounded-full mt-3">
                <div className="w-[57%] h-full bg-primary rounded-full" />
              </div>
            )}

            <p className="text-xs leading-relaxed text-slate-500 mt-3">
              {item.description}
            </p>

            <button
              className={`mt-auto w-full rounded-lg py-2 text-xs font-medium ${
                item.title === "Financial Runway"
                  ? "bg-primary text-white hover:bg-teal-800"
                  : "bg-slate-100 text-deep-navy hover:bg-slate-200"
              }`}
            >
              {item.button}
            </button>
          </div>
        ))}
      </section>
            <OverviewPanels />
    </div>
  );
}

export default DashboardContent;
