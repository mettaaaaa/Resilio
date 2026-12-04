
import { useMemo, useState } from "react";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  arrangement: "Hybrid" | "Remote" | "On-site";
  type: string;
  level: "Mid-Senior" | "Mid-level";
  minSal: number;
  maxSal: number;
  salaryType: string;
  skillMatch: number;
  fit: string;
  fitOk: boolean;
  saved: boolean;
  applied: boolean;
  skills: string[];
  missing: string[];
  desc: string;
};

const initialJobs: Job[] = [
  {
    id: 1, title: "Business Analyst", company: "Company A (PT Nusantara Digital)",
    location: "Jakarta", arrangement: "Hybrid", type: "Full-time",
    level: "Mid-Senior", minSal: 9000000, maxSal: 12000000,
    salaryType: "Verified Salary Range", skillMatch: 92,
    fit: "Meets Minimum Requirement", fitOk: true, saved: false,
    applied: false,
    skills: ["Data Analysis", "SQL", "Stakeholder Mapping", "Process Design"],
    missing: ["BPMN Modeling"],
    desc: "Partner with operations and product teams to translate operational bottlenecks into clear functional specifications and KPI dashboards.",
  },
  {
    id: 2, title: "Operations Strategy Analyst", company: "PT Logistik Maju",
    location: "Jakarta", arrangement: "On-site", type: "Full-time",
    level: "Mid-Senior", minSal: 10500000, maxSal: 14000000,
    salaryType: "Estimated Salary Range", skillMatch: 88,
    fit: "Exceeds Requirement (+31%)", fitOk: true, saved: true,
    applied: false,
    skills: ["Operations Analysis", "Excel Modeling", "Vendor SLA"],
    missing: ["Power BI"],
    desc: "Lead warehouse throughput analysis, cost-per-delivery optimization, and monthly executive KPI reviews across regional hubs.",
  },
  {
    id: 3, title: "Project Coordinator", company: "Karya Cloud Indonesia",
    location: "Remote ID", arrangement: "Remote", type: "Full-time",
    level: "Mid-level", minSal: 8000000, maxSal: 10500000,
    salaryType: "Verified Salary Range", skillMatch: 81,
    fit: "Meets Minimum Requirement", fitOk: true, saved: false,
    applied: false,
    skills: ["Communication", "SOP Documentation", "Risk Tracking"],
    missing: ["Jira Administration"],
    desc: "Coordinate cross-functional delivery timelines, client onboarding checklists, and weekly sprint status reporting.",
  },
  {
    id: 4, title: "Junior Data Analyst", company: "Bandung Retail Tech",
    location: "Bandung", arrangement: "Hybrid", type: "Full-time",
    level: "Mid-level", minSal: 6800000, maxSal: 8200000,
    salaryType: "Estimated Salary Range", skillMatch: 76,
    fit: "Below Rp 8M Floor", fitOk: false, saved: false,
    applied: false,
    skills: ["Data Cleaning", "Excel", "SQL"],
    missing: ["Python", "Looker Studio"],
    desc: "Support merchandising teams with weekly sales cohorts, inventory aging reports, and promotional campaign tracking.",
  },
  {
    id: 5, title: "Business Intelligence Analyst", company: "PT Data Kreasi Indonesia",
    location: "Jakarta", arrangement: "Hybrid", type: "Full-time",
    level: "Mid-Senior", minSal: 11000000, maxSal: 15000000,
    salaryType: "Estimated Salary Range", skillMatch: 89,
    fit: "Exceeds Requirement (+25%)", fitOk: true, saved: false,
    applied: false,
    skills: ["SQL", "Power BI", "Data Visualization", "Excel"],
    missing: ["Python"],
    desc: "Develop business intelligence dashboards, analyze business performance, and translate data into actionable insights for management.",
  },
  {
    id: 6, title: "Product Operations Associate", company: "PT Digital Solusi Asia",
    location: "Jakarta", arrangement: "Hybrid", type: "Full-time",
    level: "Mid-level", minSal: 8500000, maxSal: 11000000,
    salaryType: "Estimated Salary Range", skillMatch: 84,
    fit: "Meets Minimum Requirement", fitOk: true, saved: false,
    applied: false,
    skills: ["Project Coordination", "Process Improvement", "Documentation", "Excel"],
    missing: ["Jira", "Product Analytics"],
    desc: "Support product operations, coordinate cross-functional teams, and improve internal workflows through data-driven process improvements.",
  },
  {
    id: 7, title: "Risk Management Analyst", company: "PT Finansial Sejahtera",
    location: "Jakarta", arrangement: "On-site", type: "Full-time",
    level: "Mid-Senior", minSal: 10000000, maxSal: 14000000,
    salaryType: "Verified Salary Range", skillMatch: 82,
    fit: "Meets Minimum Requirement", fitOk: true, saved: false,
    applied: false,
    skills: ["Risk Assessment", "Excel Modeling", "Data Analysis", "Reporting"],
    missing: ["SQL", "Risk Framework"],
    desc: "Identify business risks, prepare risk reports, and support the implementation of risk mitigation strategies.",
  },
  {
    id: 8, title: "Project Management Officer", company: "PT Inovasi Teknologi",
    location: "Tangerang", arrangement: "Hybrid", type: "Full-time",
    level: "Mid-level", minSal: 9000000, maxSal: 12000000,
    salaryType: "Estimated Salary Range", skillMatch: 87,
    fit: "Exceeds Requirement (+18%)", fitOk: true, saved: false,
    applied: false,
    skills: ["Project Management", "Communication", "Risk Tracking", "Documentation"],
    missing: ["Agile", "Jira"],
    desc: "Monitor project progress, manage timelines, coordinate stakeholders, and ensure project deliverables are completed on schedule.",
  },
  {
    id: 9, title: "Financial Planning Analyst", company: "PT Cakrawala Finansial",
    location: "Jakarta", arrangement: "On-site", type: "Full-time",
    level: "Mid-Senior", minSal: 12000000, maxSal: 16000000,
    salaryType: "Verified Salary Range", skillMatch: 79,
    fit: "Meets Minimum Requirement", fitOk: true, saved: false,
    applied: false,
    skills: ["Financial Modeling", "Budgeting", "Excel", "Forecasting"],
    missing: ["Power BI", "Financial Reporting"],
    desc: "Prepare financial forecasts, analyze budget performance, and support strategic financial planning.",
  },
  {
    id: 10, title: "Operations Analyst", company: "PT Mitra Logistik Digital",
    location: "Bekasi", arrangement: "On-site", type: "Full-time",
    level: "Mid-level", minSal: 8000000, maxSal: 10500000,
    salaryType: "Estimated Salary Range", skillMatch: 85,
    fit: "Meets Minimum Requirement", fitOk: true, saved: false,
    applied: false,
    skills: ["Operations Analysis", "Excel", "Process Improvement", "Reporting"],
    missing: ["SQL", "Power BI"],
    desc: "Analyze operational performance, identify process inefficiencies, and recommend improvements to increase productivity.",
  },
  {
    id: 11, title: "Data Quality Analyst", company: "PT Teknologi Nusantara",
    location: "Remote ID", arrangement: "Remote", type: "Full-time",
    level: "Mid-level", minSal: 8500000, maxSal: 11000000,
    salaryType: "Estimated Salary Range", skillMatch: 80,
    fit: "Meets Minimum Requirement", fitOk: true, saved: false,
    applied: false,
    skills: ["Data Cleaning", "SQL", "Excel", "Data Validation"],
    missing: ["Python", "ETL"],
    desc: "Maintain data accuracy, investigate data inconsistencies, and collaborate with teams to improve data quality.",
  },
  {
    id: 12, title: "Business Process Analyst", company: "PT Solusi Bisnis Digital",
    location: "Tangerang", arrangement: "Hybrid", type: "Full-time",
    level: "Mid-Senior", minSal: 9500000, maxSal: 13000000,
    salaryType: "Verified Salary Range", skillMatch: 91,
    fit: "Exceeds Requirement (+22%)", fitOk: true, saved: false,
    applied: false,
    skills: ["Process Mapping", "Business Analysis", "Documentation", "Stakeholder Management"],
    missing: ["BPMN", "SQL"],
    desc: "Evaluate business processes, identify improvement opportunities, and translate business needs into process requirements.",
  },
  {
    id: 13, title: "Junior Product Analyst", company: "PT Aplikasi Digital Indonesia",
    location: "Jakarta", arrangement: "Hybrid", type: "Full-time",
    level: "Mid-level", minSal: 7500000, maxSal: 9500000,
    salaryType: "Estimated Salary Range", skillMatch: 77,
    fit: "Below Financial Floor", fitOk: false, saved: false,
    applied: false,
    skills: ["Data Analysis", "Excel", "Product Research", "Communication"],
    missing: ["SQL", "A/B Testing"],
    desc: "Analyze product usage, monitor key metrics, and support product teams in understanding user behavior.",
  },
  {
    id: 14, title: "Strategy & Planning Analyst", company: "PT Ekonomi Digital Raya",
    location: "Jakarta", arrangement: "Hybrid", type: "Full-time",
    level: "Mid-Senior", minSal: 13000000, maxSal: 17000000,
    salaryType: "Estimated Salary Range", skillMatch: 86,
    fit: "Exceeds Requirement (+35%)", fitOk: true, saved: false,
    applied: false,
    skills: ["Strategic Planning", "Data Analysis", "Financial Modeling", "Research"],
    missing: ["SQL", "Market Intelligence"],
    desc: "Conduct market research, develop strategic recommendations, and support business planning initiatives.",
  },
  {
    id: 15, title: "Customer Success Operations Analyst", company: "PT Cloud Karya Indonesia",
    location: "Remote ID", arrangement: "Remote", type: "Full-time",
    level: "Mid-level", minSal: 8500000, maxSal: 11500000,
    salaryType: "Verified Salary Range", skillMatch: 83,
    fit: "Meets Minimum Requirement", fitOk: true, saved: false,
    applied: false,
    skills: ["Customer Analytics", "Reporting", "Communication", "Process Improvement"],
    missing: ["CRM Analytics", "SQL"],
    desc: "Analyze customer success metrics, improve operational workflows, and support retention and customer experience initiatives.",
  },
];

const formatRupiah = (value: number) =>
  `Rp ${value.toLocaleString("id-ID")}`;

const filterClass =
  "min-w-0 cursor-pointer rounded-lg border border-slate-200 px-3 py-2.5 text-sm bg-white transition-colors duration-200 hover:border-primary hover:bg-teal-50 focus:border-primary focus:ring-2 focus:ring-primary/20";

function JobMatching() {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [activeId, setActiveId] = useState<number>(1);

  const [query, setQuery] = useState("");
  const [arrangement, setArrangement] = useState("all");
  const [location, setLocation] = useState("all");
  const [level, setLevel] = useState("all");
  const [minSalary, setMinSalary] = useState(0);

  const filteredJobs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesQuery =
        !normalizedQuery ||
        job.title.toLowerCase().includes(normalizedQuery) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(normalizedQuery)
        );

      const matchesArrangement =
        arrangement === "all" || job.arrangement === arrangement;
      const matchesLocation =
        location === "all" || job.location === location;
      const matchesLevel = level === "all" || job.level === level;
      const matchesSalary = job.maxSal >= minSalary;

      return (
        matchesQuery &&
        matchesArrangement &&
        matchesLocation &&
        matchesLevel &&
        matchesSalary
      );
    });
  }, [jobs, query, arrangement, location, level, minSalary]);

  const activeJob =
    filteredJobs.find((job) => job.id === activeId) ?? filteredJobs[0];

  const updateJob = (id: number, updates: Partial<Job>) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === id ? { ...job, ...updates } : job
      )
    );
  };

  const resetFilters = () => {
    setQuery("");
    setArrangement("all");
    setLocation("all");
    setLevel("all");
    setMinSalary(0);
  };

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-6 max-w-[1440px] w-full mx-auto min-w-0">
      {/* Search & Filter Bar */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search job title or skill..."
          className="lg:col-span-2 min-w-0 rounded-lg border border-slate-200 px-3 py-2.5 text-sm transition-colors duration-200 hover:border-primary focus:border-primary focus:ring-2 focus:ring-primary/20"
        />

        <select value={arrangement} onChange={(event) => setArrangement(event.target.value)} className={filterClass}>
          <option value="all">All Arrangements</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Remote">Remote</option>
          <option value="On-site">On-site</option>
        </select>

        <select value={location} onChange={(event) => setLocation(event.target.value)} className={filterClass}>
          <option value="all">All Locations</option>
          <option value="Jakarta">Jakarta</option>
          <option value="Bandung">Bandung</option>
          <option value="Remote ID">Remote (Indonesia)</option>
          <option value="Tangerang">Tangerang</option>
          <option value="Bekasi">Bekasi</option>
        </select>

        <select value={level} onChange={(event) => setLevel(event.target.value)} className={filterClass}>
          <option value="all">All Levels</option>
          <option value="Mid-Senior">Mid-Senior</option>
          <option value="Mid-level">Mid-level</option>
        </select>

        <select value={minSalary} onChange={(event) => setMinSalary(Number(event.target.value))} className={filterClass}>
          <option value={0}>Any Salary</option>
          <option value={8000000}>Min Rp 8.000.000+</option>
          <option value={10000000}>Min Rp 10.000.000+</option>
        </select>
      </section>

      {/* Results Count */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-deep-navy">{filteredJobs.length}</span> of {jobs.length} sample roles
        </p>

        <button
          type="button"
          onClick={resetFilters}
          className="cursor-pointer text-sm font-medium text-primary hover:text-teal-800 hover:underline transition-colors duration-200"
        >
          Reset filters
        </button>
      </div>

      {/* Master-Detail Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Job Cards */}
        <section className="xl:col-span-7 flex flex-col gap-4 min-w-0">
          {filteredJobs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <div className="text-3xl mb-3">⌕</div>
              <h2 className="font-semibold text-deep-navy">
                No matching jobs found
              </h2>
              <p className="text-sm text-slate-500 mt-2">
                Try lowering the minimum salary or clearing some filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium cursor-pointer hover:bg-teal-800 hover:shadow-sm transition-all duration-200"
              >
                Clear filters
              </button>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <button
                type="button"
                key={job.id}
                onClick={() => setActiveId(job.id)}
                className={`w-full text-left bg-white border rounded-xl p-5 flex flex-col gap-3 cursor-pointer transition-all duration-200 hover:shadow-md ${
                  activeJob?.id === job.id
                    ? "border-primary ring-1 ring-primary"
                    : "border-slate-200 hover:border-primary hover:bg-teal-50/30"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-semibold text-lg text-deep-navy">
                      {job.title}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      {job.company} • {job.location} ({job.arrangement})
                    </p>
                  </div>

                  <span className="self-start px-2.5 py-1 rounded-full bg-teal-100 text-teal-900 text-xs font-semibold whitespace-nowrap">
                    {job.skillMatch}% Skill Match
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-deep-navy text-sm tabular-nums">
                    {formatRupiah(job.minSal)} – {formatRupiah(job.maxSal)}
                  </span>
                  <span className="px-2 py-1 rounded bg-slate-100 text-slate-600 text-xs">
                    {job.salaryType}
                  </span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${job.fitOk ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                    {job.fit}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((skill) => (
                    <span key={skill} className="px-2 py-1 rounded bg-slate-50 border border-slate-200 text-xs text-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs text-slate-500">
                    {job.type} • {job.level}
                  </span>
                  <span className="text-xs font-semibold text-primary">
                    View details →
                  </span>
                </div>
              </button>
            ))
          )}
        </section>

        {/* Job Detail Panel */}
        <aside className="xl:col-span-5 min-w-0">
          {activeJob ? (
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col gap-5 xl:sticky xl:top-24">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-xs font-semibold text-primary">
                  {activeJob.salaryType}
                </span>
                <h2 className="text-xl font-bold text-deep-navy mt-1">
                  {activeJob.title}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  {activeJob.company} • {activeJob.location}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-xs text-slate-600">{activeJob.arrangement}</span>
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-xs text-slate-600">{activeJob.type}</span>
                  <span className="px-2.5 py-1 rounded bg-slate-100 text-xs text-slate-600">{activeJob.level}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-teal-50 border border-teal-100">
                  <span className="text-xs text-primary block">Skill Compatibility</span>
                  <span className="text-lg font-bold text-deep-navy">{activeJob.skillMatch}% Match</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-500 block">vs. Rp 8M Monthly Need</span>
                  <span className={`text-sm font-semibold ${activeJob.fitOk ? "text-green-700" : "text-amber-700"}`}>
                    {activeJob.fit}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-sm text-deep-navy mb-1">Salary Range</h3>
                <p className="text-sm text-slate-600">
                  {formatRupiah(activeJob.minSal)} – {formatRupiah(activeJob.maxSal)}
                  <span className="text-xs text-slate-400 ml-1">/ month</span>
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-sm text-deep-navy mb-1">Role Description</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{activeJob.desc}</p>
              </div>

              <div>
                <h3 className="font-semibold text-sm text-deep-navy mb-2">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {activeJob.skills.map((skill) => (
                    <span key={skill} className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-sm text-deep-navy mb-2">Missing Skills to Close</h3>
                <div className="flex flex-wrap gap-2">
                  {activeJob.missing.map((skill) => (
                    <span key={skill} className="px-2.5 py-1 rounded bg-amber-100 text-amber-800 text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => updateJob(activeJob.id, { applied: true })}
                  disabled={activeJob.applied}
                  className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    activeJob.applied
                      ? "bg-green-100 text-green-700 cursor-not-allowed"
                      : "bg-primary text-white cursor-pointer hover:bg-teal-800 hover:shadow-md"
                  }`}
                >
                  {activeJob.applied ? "Application Recorded" : "Apply Now"}
                </button>

                <button
                  type="button"
                  onClick={() => updateJob(activeJob.id, { saved: !activeJob.saved })}
                  className="px-4 py-2.5 rounded-lg border border-slate-200 text-deep-navy text-sm font-semibold cursor-pointer hover:bg-slate-50 hover:border-primary transition-all duration-200"
                >
                  {activeJob.saved ? "♥ Saved" : "♡ Save Job"}
                </button>
              </div>

              <p className="text-xs text-slate-400">
                Prototype only. Application and saved-job status are not connected to a backend.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
              Select a job to see its details.
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}

export default JobMatching;
