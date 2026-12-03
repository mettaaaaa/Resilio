
import OverviewPanels from "./OverviewPanels";

const statistics = [
  {
    title: "Resilience Score",
    value: "76/100",
    badge: "Good",
    description:
      "Strong adaptability and digital literacy; moderate task automation exposure.",
    button: "View Assessment",
  },
  {
    title: "Financial Runway",
    value: "5.5",
    unit: "months",
    badge: "Baseline",
    description:
      "Based on Rp 44.000.000 savings and Rp 8.000.000 monthly expenses.",
    button: "Simulate Scenarios",
  },
  {
    title: "Skill Development",
    value: "4 of 7",
    unit: "skills completed",
    badge: "57%",
    description:
      "Target role: Business Analyst (3 modules left).",
    button: "View Roadmap",
    progress: true,
  },
  {
    title: "Job Applications",
    value: "12",
    unit: "applications",
    badge: "Active",
    description:
      "3 interviews in progress; 2 saved matches above Rp 10M.",
    button: "Track Applications",
  },
];

function DashboardContent() {
  return (
    <div className="w-full min-w-0 p-4 sm:p-5 lg:p-7 space-y-5 lg:space-y-6">

      {/* Preparation Mode Banner */}
      <section className="bg-blue-50 border border-blue-100 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-5">

        <div className="flex items-start gap-3 min-w-0">
          <div className="shrink-0 bg-white rounded-lg p-2 text-blue-600">
            ♢
          </div>

          <div className="min-w-0">
            <h2 className="font-semibold text-sm sm:text-base text-deep-navy">
              Preparation Mode: Strengthening Career Security
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed max-w-2xl">
              You are currently employed. Focus on building transferable
              skills and maintaining a 6-month emergency buffer.
            </p>
          </div>
        </div>

        <button className="cursor-pointer w-full lg:w-auto shrink-0 bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-xs font-medium text-deep-navy hover:bg-slate-50 transition">
          Preview Post-Layoff Mode
        </button>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">

        {statistics.map((item) => (
          <div
            key={item.title}
            className="min-w-0 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col min-h-[230px] sm:min-h-[250px]"
          >

            {/* Card Header */}
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs text-slate-500 min-w-0">
                {item.title}
              </h3>

              <span className="shrink-0 text-[10px] rounded-full px-2 py-1 bg-teal-50 text-teal-700">
                {item.badge}
              </span>
            </div>

            {/* Card Value */}
            <div className="flex flex-wrap items-baseline gap-2 mt-3">
              <span className="text-2xl sm:text-3xl font-bold text-deep-navy">
                {item.value}
              </span>

              {item.unit && (
                <span className="text-xs text-slate-500">
                  {item.unit}
                </span>
              )}
            </div>

            {/* Progress Bar */}
            {item.progress && (
              <div
                className="w-full h-2 bg-slate-100 rounded-full mt-3 overflow-hidden"
                role="progressbar"
                aria-valuenow={57}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="w-[57%] h-full bg-primary rounded-full" />
              </div>
            )}

            {/* Description */}
            <p className="text-xs leading-relaxed text-slate-500 mt-3 mb-4">
              {item.description}
            </p>

            {/* Action Button */}
            <button
              className={`cursor-pointer mt-auto w-full rounded-lg py-2.5 px-2 text-xs font-medium transition ${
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

      {/* Overview Panels */}
      <section className="w-full min-w-0">
        <OverviewPanels />
      </section>

    </div>
  );
}

export default DashboardContent;
