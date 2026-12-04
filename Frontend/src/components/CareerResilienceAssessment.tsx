import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

type Answers = {
  skillRelevance: number;
  industryOutlook: "growing" | "stable" | "declining";
  automationExposure: "low" | "medium" | "high";
  learningHabit: "regular" | "occasional" | "rare";
  professionalNetwork: number;
};

type Assessment = {
  id: string;
  overallScore: number;
  summary: string;
  level?: string;
  vulnerabilities?: string[];
  createdAt: string;
};

type AssessmentResponse = { data: { assessment: Assessment } };
type AssessmentsResponse = { data: { assessments: Assessment[] } };

const initialAnswers: Answers = {
  skillRelevance: 3,
  industryOutlook: "stable",
  automationExposure: "medium",
  learningHabit: "occasional",
  professionalNetwork: 3,
};

const selectClass = "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/15";
const labelClass = "flex flex-col gap-1.5 text-sm font-medium text-slate-700";

export default function CareerResilienceAssessment({ token }: { token: string }) {
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest<AssessmentsResponse>("/career-assessments", { token })
      .then(({ data }) => {
        if (active && data.assessments.length) setAssessment(data.assessments[0]);
      })
      .catch((error: unknown) => {
        if (active) setNotice(error instanceof Error ? `Could not load saved assessments: ${error.message}` : "Could not load saved assessments.");
      });
    return () => { active = false; };
  }, [token]);

  const update = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setAnswers((current) => ({ ...current, [key]: value }));
  };

  async function submitAssessment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      const response = await apiRequest<AssessmentResponse>("/career-assessments", {
        method: "POST",
        token,
        body: answers,
      });
      setAssessment(response.data.assessment);
      setNotice("Your assessment was saved.");
    } catch (error) {
      setNotice(error instanceof Error ? `Could not save assessment: ${error.message}` : "Could not save assessment.");
    } finally {
      setBusy(false);
    }
  }

  const score = assessment ? Math.round(assessment.overallScore) : null;
  const level = assessment?.level ?? (score === null ? "" : score >= 75 ? "Strong" : score >= 50 ? "Developing" : "Needs attention");

  return (
    <main className="w-full min-w-0 min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8 space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Career Resilience Assessment</h1>
        <p className="mt-1 text-sm text-slate-600">Answer these questions to calculate and save your current resilience assessment.</p>
      </header>

      {notice && <p role="status" className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">{notice}</p>}

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 items-start">
        <form onSubmit={submitAssessment} className="xl:col-span-3 rounded-xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5">
          <label className={labelClass}>
            How relevant are your current skills to jobs you want?
            <select className={selectClass} value={answers.skillRelevance} onChange={(e) => update("skillRelevance", Number(e.target.value))}>
              {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value} — {value === 1 ? "Not very relevant" : value === 5 ? "Highly relevant" : "Somewhat relevant"}</option>)}
            </select>
          </label>

          <label className={labelClass}>
            What is the outlook for your current industry?
            <select className={selectClass} value={answers.industryOutlook} onChange={(e) => update("industryOutlook", e.target.value as Answers["industryOutlook"])}>
              <option value="growing">Growing</option><option value="stable">Stable</option><option value="declining">Declining</option>
            </select>
          </label>

          <label className={labelClass}>
            How exposed are your work tasks to automation?
            <select className={selectClass} value={answers.automationExposure} onChange={(e) => update("automationExposure", e.target.value as Answers["automationExposure"])}>
              <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
            </select>
          </label>

          <label className={labelClass}>
            How often do you learn or practice new skills?
            <select className={selectClass} value={answers.learningHabit} onChange={(e) => update("learningHabit", e.target.value as Answers["learningHabit"])}>
              <option value="regular">Regularly</option><option value="occasional">Occasionally</option><option value="rare">Rarely</option>
            </select>
          </label>

          <label className={labelClass}>
            How strong is your professional network?
            <select className={selectClass} value={answers.professionalNetwork} onChange={(e) => update("professionalNetwork", Number(e.target.value))}>
              {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value} — {value === 1 ? "Limited" : value === 5 ? "Very strong" : "Moderate"}</option>)}
            </select>
          </label>

          <button type="submit" disabled={busy} className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-wait disabled:opacity-60">
            {busy ? "Saving assessment…" : "Calculate and save assessment"}
          </button>
        </form>

        <section className="xl:col-span-2 rounded-xl border border-slate-200 bg-white p-5 sm:p-7" aria-live="polite">
          <h2 className="text-lg font-semibold text-slate-900">Latest saved result</h2>
          {assessment ? (
            <div className="mt-5 space-y-4">
              <div className="flex items-end gap-2"><span className="text-5xl font-bold text-teal-700">{score}</span><span className="pb-1 text-slate-500">/ 100</span></div>
              <p className="font-semibold text-slate-800">{level} resilience</p>
              <p className="text-sm leading-6 text-slate-600">{assessment.summary}</p>
              {assessment.vulnerabilities && assessment.vulnerabilities.length > 0 && (
                <div><h3 className="font-semibold text-slate-800">Areas to strengthen</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">{assessment.vulnerabilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
              )}
              <p className="text-xs text-slate-500">Saved {new Date(assessment.createdAt).toLocaleString()}</p>
            </div>
          ) : <p className="mt-3 text-sm leading-6 text-slate-600">Submit the questionnaire to see your backend-calculated score and recommendations here.</p>}
        </section>
      </div>
    </main>
  );
}
