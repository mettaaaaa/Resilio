
import { useMemo, useState } from "react";

type BudgetItem = {
  category: string;
  planned: number;
  actual: number;
};

type ApplicationStatus =
  | "Saved"
  | "Applied"
  | "In Review"
  | "Interview"
  | "Offer"
  | "Rejected";

type JobApplication = {
  id: number;
  role: string;
  company: string;
  salary: string;
  status: ApplicationStatus;
};

type Goal = {
  id: string;
  title: string;
  target: number;
  unit: string;
  value: number;
};

const initialBudget: BudgetItem[] = [
  { category: "Housing", planned: 2500000, actual: 2500000 },
  { category: "Food", planned: 1800000, actual: 1650000 },
  { category: "Transportation", planned: 600000, actual: 500000 },
  { category: "Utilities", planned: 700000, actual: 650000 },
  { category: "Healthcare", planned: 400000, actual: 350000 },
  { category: "Debt payments", planned: 1000000, actual: 1000000 },
  { category: "Other expenses", planned: 500000, actual: 500000 },
];

const initialGoals: Goal[] = [
  { id: "applications", title: "Job Applications", target: 5, unit: "/ week", value: 4 },
  { id: "networking", title: "Networking Outreach", target: 3, unit: "/ week", value: 2 },
  { id: "interviews", title: "Interview Prep Sessions", target: 2, unit: "/ week", value: 2 },
  { id: "reskilling", title: "Reskilling Hours", target: 4, unit: "hrs / week", value: 3 },
];

const initialApplications: JobApplication[] = [
  {
    id: 1,
    role: "Business Analyst",
    company: "PT Nusantara Digital",
    salary: "Rp 9.000.000 – Rp 12.000.000",
    status: "Interview",
  },
  {
    id: 2,
    role: "Operations Strategy Analyst",
    company: "PT Logistik Maju",
    salary: "Rp 10.500.000 – Rp 14.000.000",
    status: "In Review",
  },
  {
    id: 3,
    role: "Project Coordinator",
    company: "Karya Cloud Indonesia",
    salary: "Rp 8.000.000 – Rp 10.500.000",
    status: "Applied",
  },
  {
    id: 4,
    role: "Supply Chain Specialist",
    company: "Sinar Mandiri Group",
    salary: "Rp 9.500.000 – Rp 11.500.000",
    status: "Saved",
  },
];

const statuses: ApplicationStatus[] = [
  "Saved",
  "Applied",
  "In Review",
  "Interview",
  "Offer",
  "Rejected",
];

const formatRupiah = (value: number) =>
  `Rp ${value.toLocaleString("id-ID")}`;

const statusStyles: Record<ApplicationStatus, string> = {
  Offer: "bg-green-100 text-green-700",
  Interview: "bg-blue-100 text-blue-700",
  "In Review": "bg-teal-50 text-teal-700",
  Applied: "bg-slate-100 text-slate-700",
  Saved: "bg-slate-100 text-slate-500",
  Rejected: "bg-red-100 text-red-700",
};

function PostLayoffPlanner() {
  const [budget, setBudget] = useState<BudgetItem[]>(initialBudget);
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [applications, setApplications] =
    useState<JobApplication[]>(initialApplications);

  const [isAppModalOpen, setIsAppModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    role: "",
    company: "",
    salary: "Rp 9.000.000 – Rp 12.000.000",
    status: "Applied" as ApplicationStatus,
  });

  const actualTotal = useMemo(
    () => budget.reduce((total, item) => total + item.actual, 0),
    [budget]
  );

  const plannedTotal = useMemo(
    () => budget.reduce((total, item) => total + item.planned, 0),
    [budget]
  );

  const spendingLimit = 7500000;
  const remainingSavings = 44000000;
  const emergencyFund = 18000000;
  const remainingRunway = 5.8;

  const updateBudget = (index: number, value: string) => {
    const amount = Math.max(0, Number(value) || 0);

    setBudget((current) =>
      current.map((item, i) =>
        i === index ? { ...item, actual: amount } : item
      )
    );
  };

  const updateGoal = (id: string, change: number) => {
    setGoals((current) =>
      current.map((goal) =>
        goal.id === id
          ? { ...goal, value: Math.max(0, goal.value + change) }
          : goal
      )
    );
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      role: "",
      company: "",
      salary: "Rp 9.000.000 – Rp 12.000.000",
      status: "Applied",
    });
    setIsAppModalOpen(true);
  };

  const openEditModal = (application: JobApplication) => {
    setEditingId(application.id);
    setFormData({
      role: application.role,
      company: application.company,
      salary: application.salary,
      status: application.status,
    });
    setIsAppModalOpen(true);
  };

  const saveApplication = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.role.trim() || !formData.company.trim()) return;

    if (editingId !== null) {
      setApplications((current) =>
        current.map((application) =>
          application.id === editingId
            ? { ...application, ...formData }
            : application
        )
      );
    } else {
      setApplications((current) => [
        {
          id: Date.now(),
          ...formData,
        },
        ...current,
      ]);
    }

    setIsAppModalOpen(false);
  };

  const updateApplicationStatus = (
    id: number,
    status: ApplicationStatus
  ) => {
    setApplications((current) =>
      current.map((application) =>
        application.id === id ? { ...application, status } : application
      )
    );
  };

  const askDelete = (id: number) => {
    setDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (deleteId !== null) {
      setApplications((current) =>
        current.filter((application) => application.id !== deleteId)
      );
    }

    setDeleteId(null);
    setIsDeleteModalOpen(false);
  };

  return (
    <main className="w-full min-w-0 max-w-[1440px] mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6 text-slate-800">
      {/* Adaptive Suggestion */}
      <section className="bg-blue-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3">
        <span className="w-9 h-9 rounded-lg bg-white text-blue-600 flex items-center justify-center shrink-0 text-lg">
          ✦
        </span>
        <div>
          <h2 className="font-semibold text-deep-navy">
            Adaptive Suggestion
          </h2>
          <p className="text-sm text-slate-600 mt-1 leading-relaxed">
            Your job search is entering week 6. You might consider reviewing
            your minimum salary floor (Rp 8.000.000), exploring adjacent
            Business Analyst roles, and trimming non-essential spending by 15%
            to extend your runway.
          </p>
        </div>
      </section>

      {/* Financial Recovery Overview */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <article className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm text-slate-500">Remaining Savings</p>
          <p className="text-2xl sm:text-3xl font-bold text-deep-navy mt-2 tabular-nums">
            {formatRupiah(remainingSavings)}
          </p>
        </article>

        <article className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm text-slate-500">Monthly Spending Limit</p>
          <p className="text-2xl sm:text-3xl font-bold text-deep-navy mt-2 tabular-nums">
            {formatRupiah(spendingLimit)}
          </p>
        </article>

        <article className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm text-slate-500">Emergency Fund Status</p>
          <p className="text-xl sm:text-2xl font-bold text-green-600 mt-2">
            Intact
          </p>
          <p className="text-sm text-slate-500 mt-1">
            {formatRupiah(emergencyFund)}
          </p>
        </article>

        <article className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm text-slate-500">Remaining Runway</p>
          <p className="text-2xl sm:text-3xl font-bold text-primary mt-2 tabular-nums">
            {remainingRunway} Months
          </p>
        </article>
      </section>

      {/* Budget and Weekly Goals */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Monthly Budget Planner */}
        <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col gap-5 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-deep-navy">
                Monthly Budget Planner (IDR)
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Compare planned vs. actual spending across essential categories.
              </p>
            </div>

            <span className="px-3 py-1.5 rounded-full bg-teal-50 text-primary text-xs font-semibold whitespace-nowrap">
              Actual: {formatRupiah(actualTotal)}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-3 py-3 text-xs font-semibold text-deep-navy">
                    Category
                  </th>
                  <th className="px-3 py-3 text-xs font-semibold text-deep-navy text-right">
                    Planned (Rp)
                  </th>
                  <th className="px-3 py-3 text-xs font-semibold text-deep-navy text-right">
                    Actual (Rp)
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {budget.map((item, index) => (
                  <tr key={item.category}>
                    <td className="px-3 py-3 text-sm text-deep-navy">
                      {item.category}
                    </td>
                    <td className="px-3 py-3 text-sm text-slate-500 text-right tabular-nums">
                      {item.planned.toLocaleString("id-ID")}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <input
                        type="number"
                        min="0"
                        step="50000"
                        value={item.actual}
                        onChange={(event) =>
                          updateBudget(index, event.target.value)
                        }
                        className="w-32 max-w-full text-right rounded-lg border border-slate-200 px-2 py-1.5 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        aria-label={`Actual spending for ${item.category}`}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-50 border-t border-slate-200">
                <tr>
                  <td className="px-3 py-3 text-sm font-semibold text-deep-navy">
                    Total
                  </td>
                  <td className="px-3 py-3 text-sm font-semibold text-right text-deep-navy tabular-nums">
                    {plannedTotal.toLocaleString("id-ID")}
                  </td>
                  <td className="px-3 py-3 text-sm font-semibold text-right text-primary tabular-nums">
                    {actualTotal.toLocaleString("id-ID")}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-500">
              Monthly spending limit: {formatRupiah(spendingLimit)}
            </span>
            <span
              className={
                actualTotal > spendingLimit
                  ? "font-semibold text-red-600"
                  : "font-semibold text-green-600"
              }
            >
              {actualTotal > spendingLimit
                ? `${formatRupiah(actualTotal - spendingLimit)} over limit`
                : `${formatRupiah(spendingLimit - actualTotal)} remaining`}
            </span>
          </div>
        </div>

        {/* Weekly Job Search Goals */}
        <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col gap-5">
          <div>
            <h2 className="text-xl font-semibold text-deep-navy">
              Weekly Job Search Goals
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Track steady momentum without burnout.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {goals.map((goal) => {
              const progress = Math.min(
                (goal.value / goal.target) * 100,
                100
              );

              return (
                <div
                  key={goal.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-semibold text-sm text-deep-navy block">
                        {goal.title}
                      </span>
                      <span className="text-xs text-slate-500">
                        Target: {goal.target} {goal.unit}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateGoal(goal.id, -1)}
                        disabled={goal.value === 0}
                        className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 text-slate-700 font-medium"
                        aria-label={`Decrease ${goal.title}`}
                      >
                        −
                      </button>

                      <span className="w-7 text-center font-semibold text-primary tabular-nums">
                        {goal.value}
                      </span>

                      <button
                        type="button"
                        onClick={() => updateGoal(goal.id, 1)}
                        className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-medium"
                        aria-label={`Increase ${goal.title}`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Job Application Tracker */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-deep-navy">
              Job Application Tracker
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Add, update status, or remove applications.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-white hover:bg-teal-800 font-semibold text-sm transition-colors"
          >
            <span className="text-lg leading-none">+</span>
            Add Application
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 text-xs font-semibold text-deep-navy">
                  Role &amp; Company
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-deep-navy">
                  Salary Range
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-deep-navy">
                  Status
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-deep-navy text-right">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {applications.map((application) => (
                <tr
                  key={application.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="px-4 py-4">
                    <span className="block font-semibold text-sm text-deep-navy">
                      {application.role}
                    </span>
                    <span className="block text-xs text-slate-500 mt-1">
                      {application.company}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-700 tabular-nums">
                    {application.salary}
                  </td>

                  <td className="px-4 py-4">
                    <select
                      value={application.status}
                      onChange={(event) =>
                        updateApplicationStatus(
                          application.id,
                          event.target.value as ApplicationStatus
                        )
                      }
                      className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold focus:ring-2 focus:ring-primary/20 ${
                        statusStyles[application.status]
                      }`}
                      aria-label={`Status for ${application.role}`}
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(application)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => askDelete(application.id)}
                        className="px-3 py-1.5 rounded-lg border border-red-100 text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {applications.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-10 text-center text-sm text-slate-500"
                  >
                    No job applications yet. Click Add Application to get
                    started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-slate-100 text-xs text-slate-500">
          Showing {applications.length} job application
          {applications.length === 1 ? "" : "s"}
        </div>
      </section>

      {/* Add / Edit Application Modal */}
      {isAppModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-deep-navy/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="application-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsAppModalOpen(false);
            }
          }}
        >
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-md p-6 flex flex-col gap-5 shadow-xl">
            <div>
              <h2
                id="application-modal-title"
                className="text-xl font-semibold text-deep-navy"
              >
                {editingId !== null
                  ? "Edit Job Application"
                  : "Add Job Application"}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Enter the details of your job application.
              </p>
            </div>

            <form onSubmit={saveApplication} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-deep-navy">
                  Job title
                </span>
                <input
                  type="text"
                  required
                  value={formData.role}
                  onChange={(event) =>
                    setFormData((current) => ({
                      ...current,
                      role: event.target.value,
                    }))
                  }
                  placeholder="e.g. Business Analyst"
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-deep-navy">
                  Company
                </span>
                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(event) =>
                    setFormData((current) => ({
                      ...current,
                      company: event.target.value,
                    }))
                  }
                  placeholder="e.g. PT Nusantara Digital"
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-deep-navy">
                  Salary range (IDR)
                </span>
                <input
                  type="text"
                  value={formData.salary}
                  onChange={(event) =>
                    setFormData((current) => ({
                      ...current,
                      salary: event.target.value,
                    }))
                  }
                  placeholder="e.g. Rp 9.000.000 – Rp 12.000.000"
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-deep-navy">
                  Status
                </span>
                <select
                  value={formData.status}
                  onChange={(event) =>
                    setFormData((current) => ({
                      ...current,
                      status: event.target.value as ApplicationStatus,
                    }))
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAppModalOpen(false)}
                  className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-deep-navy hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-teal-800"
                >
                  {editingId !== null ? "Save Changes" : "Save Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-deep-navy/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsDeleteModalOpen(false);
              setDeleteId(null);
            }
          }}
        >
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-sm p-6 flex flex-col gap-4 shadow-xl">
            <div>
              <h2
                id="delete-modal-title"
                className="text-lg font-semibold text-deep-navy"
              >
                Delete Application?
              </h2>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                This will remove the application from your tracker. You can
                add it again later if needed.
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setDeleteId(null);
                }}
                className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-deep-navy hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default PostLayoffPlanner;
