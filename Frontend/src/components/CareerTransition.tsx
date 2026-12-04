import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
type Recommendation = { targetRole: string; skillCompatibility: number; matchedSkills: string[]; skillGaps: string[]; difficulty: string; salaryRange: string; estimatedTrainingCost: number; estimatedDuration: string };
type SavedTransition = Omit<Recommendation, "skillGaps" | "matchedSkills" | "difficulty"> & { id: string; skillGaps: string; createdAt: string };
type ListResponse<T> = { data: { recommendations?: T[]; transitions?: T[] } };
const money = (amount: number) => `Rp ${Math.round(amount).toLocaleString("id-ID")}`;

export default function CareerTransition({ token }: { token: string }) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [saved, setSaved] = useState<SavedTransition[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    let active = true;
    Promise.allSettled([
      apiRequest<ListResponse<Recommendation>>("/career-transitions/recommendations", { token }),
      apiRequest<ListResponse<SavedTransition>>("/career-transitions", { token }),
    ]).then((results) => {
      if (!active) return;
      const [recs, transitions] = results;
      if (recs.status === "fulfilled") setRecommendations(recs.value.data.recommendations ?? []);
      if (transitions.status === "fulfilled") setSaved(transitions.value.data.transitions ?? []);
      const failure = results.find((result) => result.status === "rejected");
      setNotice(failure?.status === "rejected" ? (failure.reason instanceof Error ? failure.reason.message : "Could not load transition data.") : "");
    });
    return () => { active = false; };
  }, [token]);
  async function save(item: Recommendation) {
    setBusy(true); setNotice("");
    try {
      const response = await apiRequest<{ data: { transition: SavedTransition } }>("/career-transitions", {
        method: "POST", token,
        body: { targetRole: item.targetRole, skillCompatibility: item.skillCompatibility, salaryRange: item.salaryRange, skillGaps: item.skillGaps.length ? item.skillGaps.join(", ") : "No identified skill gaps", estimatedTrainingCost: item.estimatedTrainingCost, estimatedDuration: item.estimatedDuration, industryDemand: "Not provided by recommendation API" },
      });
      setSaved((current) => [response.data.transition, ...current]); setNotice("Transition path saved.");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Could not save this path."); }
    finally { setBusy(false); }
  }
  return <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 p-4 sm:p-6 lg:p-8">
    <header><h1 className="text-2xl font-bold text-slate-900">Career Transition</h1><p className="mt-1 text-sm text-slate-600">Recommendations use the skills saved in your profile.</p></header>
    {notice && <p role="status" className="rounded-lg border bg-white px-4 py-3 text-sm text-slate-700">{notice}</p>}{busy && <p className="text-sm text-slate-500">Saving…</p>}
    <section><h2 className="mb-3 text-lg font-semibold">Recommended roles</h2>{recommendations.length ? <div className="grid gap-4 md:grid-cols-2">{recommendations.map((item) => <article key={item.targetRole} className="rounded-xl border bg-white p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{item.targetRole}</h3><p className="mt-1 text-sm text-teal-700">{item.skillCompatibility}% match · {item.difficulty}</p></div><button type="button" disabled={busy || saved.some((entry) => entry.targetRole === item.targetRole)} onClick={() => void save(item)} className="rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50">{saved.some((entry) => entry.targetRole === item.targetRole) ? "Saved" : "Save path"}</button></div><p className="mt-4 text-sm">Salary: {item.salaryRange}</p><p className="mt-1 text-sm">Training: {item.estimatedDuration} · {money(item.estimatedTrainingCost)}</p><p className="mt-3 text-xs font-semibold uppercase text-slate-500">Skill gaps</p><p className="mt-1 text-sm text-slate-600">{item.skillGaps.join(", ") || "None identified"}</p></article>)}</div> : <p className="rounded-lg border bg-white p-5 text-sm text-slate-600">Add skills in My Profile to receive recommendations.</p>}</section>
    <section><h2 className="mb-3 text-lg font-semibold">Saved transition paths</h2>{saved.length ? <ul className="space-y-2">{saved.map((item) => <li key={item.id} className="rounded-lg border bg-white p-4"><strong>{item.targetRole}</strong><span className="ml-2 text-sm text-slate-600">{item.skillCompatibility}% match · {item.estimatedDuration}</span><p className="mt-1 text-sm text-slate-600">Skill gaps: {item.skillGaps}</p></li>)}</ul> : <p className="rounded-lg border bg-white p-5 text-sm text-slate-600">No saved paths yet.</p>}</section>
  </main>;
}
