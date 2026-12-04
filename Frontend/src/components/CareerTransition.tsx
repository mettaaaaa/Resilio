
import { useState } from "react";

type RoleKey = "ba" | "pc" | "da";

const roles: Record<
  RoleKey,
  {
    name: string;
    match: string;
    salary: string;
    gaps: string;
    cost: string;
    time: string;
    demand: string;
  }
> = {
  ba: {
    name: "Business Analyst",
    match: "85%",
    salary: "Rp 9M – Rp 14M",
    gaps: "SQL, BPMN, User Stories",
    cost: "Rp 1.200.000",
    time: "3–4 months",
    demand: "High",
  },
  pc: {
    name: "Project Coordinator",
    match: "78%",
    salary: "Rp 8M – Rp 12M",
    gaps: "Jira, Agile Ceremonies",
    cost: "Rp 650.000",
    time: "1–2 months",
    demand: "Steady",
  },
  da: {
    name: "Data Analyst",
    match: "74%",
    salary: "Rp 10M – Rp 16M",
    gaps: "SQL, Python, BI Tools",
    cost: "Rp 2.100.000",
    time: "4–6 months",
    demand: "Very High",
  },
};

function CareerTransition() {
  const [selectedRoles, setSelectedRoles] = useState<RoleKey[]>([
    "ba",
    "pc",
    "da",
  ]);

  const toggleCompare = (key: RoleKey) => {
    setSelectedRoles((prev) =>
      prev.includes(key)
        ? prev.filter((role) => role !== key)
        : [...prev, key]
    );
  };

  const comparisonMetrics = [
    { label: "Skill Compatibility", key: "match" },
    { label: "Salary Potential (IDR)", key: "salary" },
    { label: "Skill Gaps", key: "gaps" },
    { label: "Est. Training Cost", key: "cost" },
    { label: "Transition Time", key: "time" },
    { label: "Industry Demand", key: "demand" },
  ] as const;

  const selectedRoleData = selectedRoles.map((key) => ({
    key,
    ...roles[key],
  }));

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-7 max-w-[1440px] w-full mx-auto min-w-0">

      {/* Current Career Profile Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="min-w-0">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">
            Current Baseline Profile
          </span>

          <h2 className="text-lg sm:text-xl font-semibold text-deep-navy mt-1">
            Senior Operations Analyst • Manufacturing & Supply Chain (6 yrs)
          </h2>

          <div className="flex flex-wrap gap-2 mt-3">
            {[
              "Data Analysis",
              "Process Optimization",
              "Stakeholder Communication",
              "Problem Solving",
              "Excel Modeling",
            ].map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-full bg-slate-100 text-deep-navy text-xs font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="px-4 py-2 rounded-lg border border-slate-200 text-deep-navy hover:bg-slate-50 text-sm font-medium shrink-0 transition"
        >
          Update Skills
        </button>
      </section>

      {/* Visual Career Transition Map */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col gap-5">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-deep-navy">
            Visual Transition Map & Transferable Skills
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            How your existing core strengths connect directly to high-demand adjacent roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 overflow-x-auto">
            <svg
              viewBox="0 0 620 230"
              className="w-full min-w-[480px]"
              role="img"
              aria-label="Career Transition Skill Mapping Diagram"
            >
              {/* Connectors */}
              <path d="M180,45 C290,45 330,45 430,45" fill="none" stroke="#0F766E" strokeWidth="2.5" />
              <path d="M180,45 C290,45 330,185 430,185" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M180,115 C290,115 330,115 430,115" fill="none" stroke="#0F766E" strokeWidth="2.5" />
              <path d="M180,185 C290,185 330,45 430,45" fill="none" stroke="#0F766E" strokeWidth="2" />
              <path d="M180,185 C290,185 330,185 430,185" fill="none" stroke="#2563EB" strokeWidth="2" />

              {/* Current Skills */}
              <rect x="10" y="20" width="170" height="48" rx="8" fill="#F0FDFA" stroke="#0F766E" />
              <text x="95" y="49" textAnchor="middle" fill="#172B4D" fontSize="12" fontWeight="600">
                Data Analysis
              </text>

              <rect x="10" y="90" width="170" height="48" rx="8" fill="#F0FDFA" stroke="#0F766E" />
              <text x="95" y="119" textAnchor="middle" fill="#172B4D" fontSize="12" fontWeight="600">
                Communication
              </text>

              <rect x="10" y="160" width="170" height="48" rx="8" fill="#F0FDFA" stroke="#0F766E" />
              <text x="95" y="189" textAnchor="middle" fill="#172B4D" fontSize="12" fontWeight="600">
                Problem Solving
              </text>

              {/* Target Roles */}
              <rect x="430" y="20" width="180" height="48" rx="8" fill="#172B4D" />
              <text x="520" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
                Business Analyst
              </text>
              <text x="520" y="58" textAnchor="middle" fill="#CCFBF1" fontSize="10">
                85% Compatibility
              </text>

              <rect x="430" y="90" width="180" height="48" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
              <text x="520" y="112" textAnchor="middle" fill="#172B4D" fontSize="12" fontWeight="600">
                Project Coordinator
              </text>
              <text x="520" y="128" textAnchor="middle" fill="#0F766E" fontSize="10">
                78% Compatibility
              </text>

              <rect x="430" y="160" width="180" height="48" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
              <text x="520" y="182" textAnchor="middle" fill="#172B4D" fontSize="12" fontWeight="600">
                Data Analyst
              </text>
              <text x="520" y="198" textAnchor="middle" fill="#2563EB" fontSize="10">
                74% Compatibility
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            {[
              {
                title: "Data Analysis → Business Analyst",
                description:
                  "KPI modeling and root-cause reporting map directly to business requirements analysis.",
              },
              {
                title: "Communication → Project Coordinator",
                description:
                  "Vendor SLA coordination translates seamlessly to sprint and stakeholder alignment.",
              },
              {
                title: "Problem Solving → Operations Analyst",
                description:
                  "Bottleneck diagnosis scales into tech-enabled operations and BI roles.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-3.5 rounded-lg bg-slate-50 border border-slate-200"
              >
                <span className="font-semibold text-sm text-deep-navy block">
                  {item.title}
                </span>
                <p className="text-sm text-slate-500 mt-1">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternative Career Recommendations */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-deep-navy">
            Alternative Career Recommendations
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Select 2 or 3 roles below to compare them side by side.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {/* Business Analyst */}
          <article className={`bg-white border rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 ${
            selectedRoles.includes("ba") ? "border-primary" : "border-slate-200"
          }`}>
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-deep-navy">
                  Business Analyst
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900 text-xs font-semibold shrink-0">
                  85% Match
                </span>
              </div>

              <p className="text-sm text-deep-navy mt-2">
                Est. Salary: Rp 9.000.000 – Rp 14.000.000
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Transition time: 3–4 months • Demand: High
              </p>

              <div className="mt-3">
                <span className="text-xs text-slate-500 block mb-1.5">
                  Additional skills needed:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {["SQL", "BPMN / User Stories"].map((skill) => (
                    <span key={skill} className="px-2 py-0.5 rounded bg-slate-100 text-deep-navy text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <label className="pt-3 border-t border-slate-200 flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedRoles.includes("ba")}
                onChange={() => toggleCompare("ba")}
                className="rounded border-slate-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-deep-navy font-medium">
                Include in comparison
              </span>
            </label>
          </article>

          {/* Project Coordinator */}
          <article className={`bg-white border rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 ${
            selectedRoles.includes("pc") ? "border-primary" : "border-slate-200"
          }`}>
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-deep-navy">
                  Project Coordinator
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-primary text-xs font-semibold shrink-0">
                  78% Match
                </span>
              </div>

              <p className="text-sm text-deep-navy mt-2">
                Est. Salary: Rp 8.000.000 – Rp 12.000.000
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Transition time: 1–2 months • Demand: Steady
              </p>

              <div className="mt-3">
                <span className="text-xs text-slate-500 block mb-1.5">
                  Additional skills needed:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {["Agile / Jira", "Risk Tracking"].map((skill) => (
                    <span key={skill} className="px-2 py-0.5 rounded bg-slate-100 text-deep-navy text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <label className="pt-3 border-t border-slate-200 flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedRoles.includes("pc")}
                onChange={() => toggleCompare("pc")}
                className="rounded border-slate-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-deep-navy font-medium">
                Include in comparison
              </span>
            </label>
          </article>

          {/* Data Analyst */}
          <article className={`bg-white border rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 ${
            selectedRoles.includes("da") ? "border-primary" : "border-slate-200"
          }`}>
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-deep-navy">
                  Data Analyst
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold shrink-0">
                  74% Match
                </span>
              </div>

              <p className="text-sm text-deep-navy mt-2">
                Est. Salary: Rp 10.000.000 – Rp 16.000.000
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Transition time: 4–6 months • Demand: Very High
              </p>

              <div className="mt-3">
                <span className="text-xs text-slate-500 block mb-1.5">
                  Additional skills needed:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {["SQL & Python", "Tableau / Looker"].map((skill) => (
                    <span key={skill} className="px-2 py-0.5 rounded bg-slate-100 text-deep-navy text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <label className="pt-3 border-t border-slate-200 flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedRoles.includes("da")}
                onChange={() => toggleCompare("da")}
                className="rounded border-slate-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-deep-navy font-medium">
                Include in comparison
              </span>
            </label>
          </article>
        </div>
      </section>

      {/* Side-by-Side Comparison */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-lg text-deep-navy">
              Side-by-Side Career Comparison
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {selectedRoles.length} role{selectedRoles.length !== 1 ? "s" : ""} selected
            </p>
          </div>

          <button
            type="button"
            disabled={selectedRoles.length === 0}
            className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-teal-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-sm font-medium transition"
          >
            Build Roadmap for Business Analyst
          </button>
        </div>

        <div className="overflow-x-auto">
          {selectedRoles.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              Select at least one role above to compare.
            </div>
          ) : (
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead className="bg-slate-100 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-navy">
                    Criteria
                  </th>
                  {selectedRoleData.map((role) => (
                    <th
                      key={role.key}
                      className="px-4 py-3 text-sm font-semibold text-deep-navy"
                    >
                      {role.name}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 text-sm">
                {comparisonMetrics.map((metric) => (
                  <tr key={metric.key} className="hover:bg-slate-50">
                    <td className="px-4 py-3 text-slate-500 font-medium">
                      {metric.label}
                    </td>
                    {selectedRoleData.map((role) => (
                      <td
                        key={role.key}
                        className="px-4 py-3 text-deep-navy"
                      >
                        {role[metric.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </main>
  );
}

export default CareerTransition;
