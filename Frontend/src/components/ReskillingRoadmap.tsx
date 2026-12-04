
import { useState } from "react";

type CareerKey = "ba" | "pc" | "da";

type Milestone = {
  skill: string;
  obj: string;
  res: string;
  dur: string;
  cost: string;
  prio: "High Priority" | "Medium Priority";
  done: boolean;
};

type SkillGap = {
  skill: string;
  gap: string;
  progress: number;
  color: string;
  statusColor: string;
};

type Roadmap = {
  time: string;
  cost: string;
  items: Milestone[];
  gaps: SkillGap[];
};

const initialRoadmaps: Record<CareerKey, Roadmap> = {
  ba: {
    time: "10 weeks",
    cost: "Rp 1.200.000",
    items: [
      {
        skill: "SQL Fundamentals for Business Analysis",
        obj: "Write JOINs, aggregations, and cohort queries on operational datasets.",
        res: "Mode SQL Tutorial + Practice Lab",
        dur: "3 weeks",
        cost: "Free",
        prio: "High Priority",
        done: true,
      },
      {
        skill: "Data Storytelling & KPI Dashboards",
        obj: "Design executive-ready variance and funnel dashboards.",
        res: "Coursera / Google Data Analytics",
        dur: "2 weeks",
        cost: "Rp 450.000",
        prio: "High Priority",
        done: true,
      },
      {
        skill: "BPMN Process Mapping & User Stories",
        obj: "Document as-is / to-be workflows and acceptance criteria.",
        res: "IIBA Entry Certificate Prep",
        dur: "3 weeks",
        cost: "Rp 750.000",
        prio: "Medium Priority",
        done: false,
      },
      {
        skill: "Capstone Case Study Portfolio",
        obj: "Publish 2 end-to-end business analysis case studies.",
        res: "Resilio Guided Portfolio Template",
        dur: "2 weeks",
        cost: "Free",
        prio: "Medium Priority",
        done: false,
      },
    ],
    gaps: [
      {
        skill: "SQL & Data Querying",
        gap: "Gap: -1 level",
        progress: 50,
        color: "bg-warning",
        statusColor: "text-warning-text",
      },
      {
        skill: "Requirements & BPMN",
        gap: "Gap: -2 levels",
        progress: 35,
        color: "bg-warning",
        statusColor: "text-warning-text",
      },
      {
        skill: "BI Dashboarding",
        gap: "Gap: -1 level",
        progress: 65,
        color: "bg-primary",
        statusColor: "text-primary",
      },
      {
        skill: "Stakeholder Communication",
        gap: "On Target",
        progress: 90,
        color: "bg-success",
        statusColor: "text-success-text",
      },
    ],
  },

  pc: {
    time: "6 weeks",
    cost: "Rp 650.000",
    items: [
      {
        skill: "Agile Ceremonies & Jira Workflows",
        obj: "Manage backlogs, sprint boards, and blocker tracking.",
        res: "Atlassian University",
        dur: "2 weeks",
        cost: "Free",
        prio: "High Priority",
        done: true,
      },
      {
        skill: "Project Risk & Timeline Governance",
        obj: "Build RACI matrices and contingency buffers.",
        res: "PMI Kickoff Course",
        dur: "2 weeks",
        cost: "Rp 650.000",
        prio: "High Priority",
        done: false,
      },
      {
        skill: "Executive Status Reporting",
        obj: "Run concise weekly stakeholder syncs.",
        res: "Internal Playbook",
        dur: "2 weeks",
        cost: "Free",
        prio: "Medium Priority",
        done: false,
      },
    ],
    gaps: [
      {
        skill: "Agile & Jira Workflows",
        gap: "Gap: -1 level",
        progress: 60,
        color: "bg-primary",
        statusColor: "text-primary",
      },
      {
        skill: "Project Risk Management",
        gap: "Gap: -2 levels",
        progress: 35,
        color: "bg-warning",
        statusColor: "text-warning-text",
      },
      {
        skill: "Timeline Management",
        gap: "Gap: -1 level",
        progress: 55,
        color: "bg-primary",
        statusColor: "text-primary",
      },
      {
        skill: "Stakeholder Communication",
        gap: "On Target",
        progress: 90,
        color: "bg-success",
        statusColor: "text-success-text",
      },
    ],
  },

  da: {
    time: "16 weeks",
    cost: "Rp 2.100.000",
    items: [
      {
        skill: "Advanced SQL & Window Functions",
        obj: "Optimize analytical queries for large tables.",
        res: "DataCamp SQL Track",
        dur: "4 weeks",
        cost: "Rp 600.000",
        prio: "High Priority",
        done: true,
      },
      {
        skill: "Python (Pandas) for Data Cleaning",
        obj: "Automate recurring spreadsheet transformations.",
        res: "Kaggle & Local Bootcamp",
        dur: "6 weeks",
        cost: "Rp 900.000",
        prio: "High Priority",
        done: false,
      },
      {
        skill: "Looker Studio / Power BI Modeling",
        obj: "Build automated self-serve dashboards.",
        res: "Microsoft Learn",
        dur: "6 weeks",
        cost: "Rp 600.000",
        prio: "Medium Priority",
        done: false,
      },
    ],
    gaps: [
      {
        skill: "Advanced SQL",
        gap: "Gap: -1 level",
        progress: 55,
        color: "bg-primary",
        statusColor: "text-primary",
      },
      {
        skill: "Python & Data Cleaning",
        gap: "Gap: -2 levels",
        progress: 30,
        color: "bg-warning",
        statusColor: "text-warning-text",
      },
      {
        skill: "BI Dashboarding",
        gap: "Gap: -2 levels",
        progress: 35,
        color: "bg-warning",
        statusColor: "text-warning-text",
      },
      {
        skill: "Analytical Thinking",
        gap: "On Target",
        progress: 85,
        color: "bg-success",
        statusColor: "text-success-text",
      },
    ],
  },
};

const careerOptions: { value: CareerKey; label: string }[] = [
  { value: "ba", label: "Business Analyst (85% Match)" },
  { value: "pc", label: "Project Coordinator (78% Match)" },
  { value: "da", label: "Data Analyst (74% Match)" },
];

function ReskillingRoadmap() {
  const [currentKey, setCurrentKey] = useState<CareerKey>("ba");

  const [roadmaps, setRoadmaps] = useState<Record<CareerKey, Roadmap>>(
    () => ({
      ba: {
        ...initialRoadmaps.ba,
        items: initialRoadmaps.ba.items.map((item) => ({ ...item })),
      },
      pc: {
        ...initialRoadmaps.pc,
        items: initialRoadmaps.pc.items.map((item) => ({ ...item })),
      },
      da: {
        ...initialRoadmaps.da,
        items: initialRoadmaps.da.items.map((item) => ({ ...item })),
      },
    })
  );

  const roadmap = roadmaps[currentKey];

  const doneCount = roadmap.items.filter((item) => item.done).length;
  const progress = Math.round(
    (doneCount / roadmap.items.length) * 100
  );

  const switchCareer = (value: CareerKey) => {
    setCurrentKey(value);
  };

  const toggleMilestone = (index: number) => {
    setRoadmaps((prev) => ({
      ...prev,
      [currentKey]: {
        ...prev[currentKey],
        items: prev[currentKey].items.map((item, i) =>
          i === index ? { ...item, done: !item.done } : item
        ),
      },
    }));
  };

  const regenerateRoadmap = () => {
    setRoadmaps((prev) => ({
      ...prev,
      [currentKey]: {
        ...initialRoadmaps[currentKey],
        items: initialRoadmaps[currentKey].items.map((item) => ({
          ...item,
        })),
      },
    }));
  };

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-6 max-w-[1440px] w-full mx-auto min-w-0">

      {/* Roadmap Overview & Target Career Selector */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="min-w-0">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              Target Career Path
            </span>

            <div className="flex flex-col sm:flex-row flex-wrap sm:items-center gap-3 mt-2">
              <select
                value={currentKey}
                onChange={(event) =>
                  switchCareer(event.target.value as CareerKey)
                }
                className="w-full sm:w-auto rounded-lg border border-slate-200 px-3.5 py-2.5 font-semibold text-sm text-deep-navy focus:border-primary focus:ring-primary"
              >
                {careerOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={regenerateRoadmap}
                className="px-4 py-2.5 rounded-lg border border-slate-200 text-deep-navy hover:bg-slate-50 font-medium text-sm transition"
              >
                Regenerate Roadmap
              </button>
            </div>
          </div>

          <div className="flex gap-6 sm:gap-8">
            <div>
              <span className="text-xs text-slate-500 block">
                Est. Learning Time
              </span>
              <span className="font-semibold text-lg text-deep-navy tabular-nums">
                {roadmap.time}
              </span>
            </div>

            <div>
              <span className="text-xs text-slate-500 block">
                Est. Training Cost
              </span>
              <span className="font-semibold text-lg text-deep-navy tabular-nums">
                {roadmap.cost}
              </span>
            </div>
          </div>
        </div>

        {/* Overall Progress */}
        <div>
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="text-sm font-semibold text-deep-navy">
              Overall Learning Progress
            </span>

            <span className="text-sm font-semibold text-primary tabular-nums">
              {progress}% ({doneCount} of {roadmap.items.length} milestones)
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      {/* Skill Gap Analysis + Learning Timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">

        {/* Skill Gap Analysis */}
        <section className="xl:col-span-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col gap-4">
          <div>
            <h2 className="text-xl font-semibold text-deep-navy">
              Skill Gap Analysis
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Current proficiency vs. target role requirement.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {roadmap.gaps.map((gap) => (
              <div key={gap.skill}>
                <div className="flex justify-between items-start gap-2 text-xs mb-2">
                  <span className="font-semibold text-deep-navy">
                    {gap.skill}
                  </span>
                  <span
                    className={`${gap.statusColor} font-medium whitespace-nowrap tabular-nums`}
                  >
                    {gap.gap}
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${gap.color} transition-all duration-300`}
                    style={{ width: `${gap.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Learning Timeline */}
        <section className="xl:col-span-8 flex flex-col gap-4 min-w-0">
          <div>
            <h2 className="text-xl font-semibold text-deep-navy">
              Learning Timeline & Milestones
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Complete each milestone to track your reskilling progress.
            </p>
          </div>

          {roadmap.items.map((milestone, index) => (
            <article
              key={`${currentKey}-${index}`}
              className={`bg-white border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${
                milestone.done
                  ? "border-green-200 bg-teal-50/30"
                  : "border-slate-200"
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <input
                  type="checkbox"
                  checked={milestone.done}
                  onChange={() => toggleMilestone(index)}
                  aria-label={`Mark ${milestone.skill} completed`}
                  className="mt-1 w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer shrink-0"
                />

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`font-semibold text-sm sm:text-base text-deep-navy ${
                        milestone.done
                          ? "line-through text-slate-400"
                          : ""
                      }`}
                    >
                      {milestone.skill}
                    </h3>

                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                        milestone.prio === "High Priority"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {milestone.prio}
                    </span>
                  </div>

                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                    {milestone.obj}
                  </p>

                  <p className="text-xs text-deep-navy mt-2 leading-relaxed">
                    <span className="font-semibold">Resource:</span>{" "}
                    {milestone.res} • {milestone.dur} • {milestone.cost}
                  </p>
                </div>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 self-start sm:self-center ${
                  milestone.done
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-100 text-deep-navy"
                }`}
              >
                {milestone.done ? "Completed" : "In Queue"}
              </span>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

export default ReskillingRoadmap;
