import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
type Assessment = { overallScore: number };
type Simulation = { runwayMonths: number };
type Roadmap = { targetCareer: string; milestones: { completed: boolean }[] };
type Plan = { applications: unknown[] } | null;
type Job = { interactions: { saved: boolean; applied: boolean }[] };
type Summary = { score: string; runway: string; roadmap: string; roadmapProgress: number; applications: string; jobsSaved: number };
type DashboardProps = { token: string; onNavigate: (page: string) => void };
const empty: Summary = { score: "—", runway: "—", roadmap: "—", roadmapProgress: 0, applications: "—", jobsSaved: 0 };
export default function DashboardContent({ token, onNavigate }: DashboardProps) {
 const [summary, setSummary] = useState(empty); const [notice, setNotice] = useState("");
 useEffect(() => { let alive = true;
  Promise.allSettled([
   apiRequest<{ data: { assessments: Assessment[] } }>("/career-assessments", { token }),
   apiRequest<{ data: { simulations: Simulation[] } }>("/financial-simulations", { token }),
   apiRequest<{ data: { roadmaps: Roadmap[] } }>("/reskilling-roadmaps", { token }),
   apiRequest<{ data: { plan: Plan } }>("/post-layoff", { token }),
   apiRequest<{ data: { jobs: Job[] } }>("/jobs", { token }),
  ]).then((results) => { if (!alive) return;
   const [a, f, r, p, j] = results;
   const assessment = a.status === "fulfilled" ? a.value.data.assessments[0] : undefined;
   const simulation = f.status === "fulfilled" ? f.value.data.simulations[0] : undefined;
   const roadmap = r.status === "fulfilled" ? r.value.data.roadmaps[0] : undefined;
   const plan = p.status === "fulfilled" ? p.value.data.plan : null;
   const jobs = j.status === "fulfilled" ? j.value.data.jobs : [];
   const total = roadmap?.milestones.length ?? 0; const done = roadmap?.milestones.filter((m) => m.completed).length ?? 0;
   setSummary({ score: assessment ? `${assessment.overallScore}/100` : "No assessment", runway: simulation ? `${simulation.runwayMonths} months` : "No simulation", roadmap: roadmap?.targetCareer ?? "No roadmap", roadmapProgress: total ? Math.round(done / total * 100) : 0, applications: plan ? String(plan.applications.length) : "No plan", jobsSaved: jobs.reduce((count, job) => count + (job.interactions.some((item) => item.saved) ? 1 : 0), 0) });
   setNotice(results.some((result) => result.status === "rejected") ? "Some dashboard data could not be loaded. Open a feature screen to retry." : "");
  }); return () => { alive = false; }; }, [token]);
 const cards = [
  { title: "Career resilience", value: summary.score, page: "Career Resilience", action: "Open assessment" },
  { title: "Financial runway", value: summary.runway, page: "Financial Simulator", action: "Open simulator" },
  { title: "Reskilling progress", value: summary.roadmap, page: "Reskilling Roadmap", action: `${summary.roadmapProgress}% complete` },
  { title: "Applications tracked", value: summary.applications, page: "Post-Layoff Planner", action: "Open planner" },
 ];
 return <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 p-4 sm:p-6 lg:p-8"><header><h1 className="text-2xl font-bold text-slate-900">Overview Dashboard</h1><p className="mt-1 text-sm text-slate-600">A summary of the information saved to your Resilio account.</p></header>{notice && <p role="status" className="rounded-lg border bg-white px-4 py-3 text-sm text-slate-600">{notice}</p>}
  <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map((card) => <article key={card.title} className="flex min-h-44 flex-col rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-sm text-slate-500">{card.title}</h2><p className="mt-3 text-2xl font-bold text-slate-900">{card.value}</p><button type="button" onClick={() => onNavigate(card.page)} className="mt-auto pt-5 text-left text-sm font-semibold text-teal-700">{card.action} →</button></article>)}</section>
  <section className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-slate-900">Job matches</h2><p className="mt-1 text-sm text-slate-600">{summary.jobsSaved} saved jobs</p><button type="button" onClick={() => onNavigate("Job Matching")} className="mt-3 text-sm font-semibold text-teal-700">Browse matches →</button></section>
 </main>;
}
