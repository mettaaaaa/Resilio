
import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

type ProfileProps = {
  token: string;
  onLogout: () => void;
  onNavigate: (page: string) => void;
};

function Icon({
  name,
  className = "w-4 h-4",
}: {
  name: string;
  className?: string;
}) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );

    case "briefcase":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12h18M10 12v2h4v-2" />
        </svg>
      );

    case "target":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      );

    case "logout":
      return (
        <svg {...common}>
          <path d="M10 17l5-5-5-5M15 12H3" />
          <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
        </svg>
      );

    case "arrow-right":
      return (
        <svg {...common}>
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      );

    case "check":
      return (
        <svg {...common}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "close":
      return (
        <svg {...common}>
          <path d="m18 6-12 12M6 6l12 12" />
        </svg>
      );

    default:
      return null;
  }
}

type ProfileApiResponse = { data: { profile: { currentRole: string | null; skills: string[]; yearsExperience: number; minSalary: number } | null } };
type UserApiResponse = { data: { user: { name: string; email: string } } };

function Profile({ token, onLogout, onNavigate }: ProfileProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [minimumSalary, setMinimumSalary] = useState("0");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [industry, setIndustry] = useState("");
  const [employmentStatus, setEmploymentStatus] = useState("employed");
  const [experience, setExperience] = useState("6");
  const [careerGoal, setCareerGoal] = useState(
    ""
  );

  const [savedProfile, setSavedProfile] = useState({ name: "", email: "", jobTitle: "", industry: "", status: "employed" });

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      setIsLoading(true);
      try {
        const [profileResult, userResult] = await Promise.all([
          apiRequest<ProfileApiResponse>("/profile", { token }),
          apiRequest<UserApiResponse>("/auth/me", { token }),
        ]);
        if (!active) return;

        const profile = profileResult.data.profile;
        const user = userResult.data.user;
        const role = profile?.currentRole ?? "";
        setFullName(user.name);
        setEmail(user.email);
        setJobTitle(role);
        setSkillsText(profile?.skills.join(", ") ?? "");
        setExperience(String(profile?.yearsExperience ?? 0));
        setMinimumSalary(String(profile?.minSalary ?? 0));
        setSavedProfile({ name: user.name, email: user.email, jobTitle: role, industry: "", status: "employed" });
      } catch (error) {
        if (active) {
          setToastMessage(error instanceof Error ? error.message : "Unable to load profile.");
          setShowToast(true);
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadProfile();
    return () => { active = false; };
  }, [token]);

  const initials =
    savedProfile.name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "AP";

  const statusDetails = {
    employed: {
      label: "Account profile",
      className: "bg-soft-blue text-on-soft-blue",
    },
    notice: {
      label: "Account profile",
      className: "bg-warning-bg text-warning-text",
    },
    "laid-off": {
      label: "Account profile",
      className: "bg-warning-bg text-warning-text",
    },
  };

  const currentStatus =
    statusDetails[savedProfile.status as keyof typeof statusDetails];

  const handleCareerSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const years = Number(experience);
    const salary = Number(minimumSalary);
    if (!Number.isInteger(years) || years < 0 || years > 60 || !Number.isFinite(salary) || salary < 0) {
      setToastMessage("Enter valid experience and minimum salary values.");
      setShowToast(true);
      return;
    }

    setIsSaving(true);
    try {
      const result = await apiRequest<ProfileApiResponse>("/profile", {
        method: "PUT",
        token,
        body: {
          currentRole: jobTitle.trim() || null,
          skills: skillsText.split(",").map((skill) => skill.trim()).filter(Boolean),
          yearsExperience: years,
          minSalary: salary,
        },
      });
      const profile = result.data.profile;
      setJobTitle(profile?.currentRole ?? "");
      setSkillsText(profile?.skills.join(", ") ?? "");
      setExperience(String(profile?.yearsExperience ?? 0));
      setMinimumSalary(String(profile?.minSalary ?? 0));
      setSavedProfile((current) => ({ ...current, jobTitle: profile?.currentRole ?? "" }));
      setToastMessage("Profile saved. Name and email come from your account; industry, employment status, and career goal are not stored by the current profile API.");
    } catch (error) {
      setToastMessage(error instanceof Error ? error.message : "Unable to save profile.");
    } finally {
      setIsSaving(false);
      setShowToast(true);
    }
  };

  return (
    <main className="profile-page flex-1 p-6 lg:p-8 flex flex-col gap-7 max-w-[1440px] w-full mx-auto">

      {/* Save Feedback Banner */}
      {showToast && (
        <div
          role="status"
          className="rounded-md border border-success bg-success-bg px-4 py-3 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <Icon
              name="check"
              className="w-4 h-4 text-success-text shrink-0"
            />
            <span className="font-label text-label-lg text-success-text">
              {toastMessage}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowToast(false)}
            aria-label="Dismiss notification"
            className="text-success-text hover:text-deep-navy p-1 rounded"
          >
            <Icon name="close" className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Profile Identity Header Card */}
      <section
        aria-label="Profile identity"
        className="bg-surface-card border border-border rounded-md p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-deep-navy text-on-deep-navy flex items-center justify-center font-headline text-headline-md shrink-0">
            {initials}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-headline text-headline-md text-deep-navy">
                {savedProfile.name}
              </h2>

              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-md ${currentStatus.className}`}
              >
                {currentStatus.label}
              </span>
            </div>

            <p className="font-body text-body-md text-on-surface-muted">
              {savedProfile.jobTitle || "Add your current role"}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <span className="inline-flex items-center gap-1.5 text-on-surface-muted">
                <Icon name="mail" className="w-3.5 h-3.5" />
                <span className="font-label text-label-md">
                  {savedProfile.email}
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 text-on-surface-muted">
                <Icon name="briefcase" className="w-3.5 h-3.5" />
                <span className="font-label text-label-md tabular-nums">
                  {experience || "0"} years experience
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 text-primary">
                <Icon name="target" className="w-3.5 h-3.5" />
                <span className="font-label text-label-md">
                  Career goal is not saved yet
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-surface-card text-deep-navy border border-border hover:bg-surface-subtle transition-colors duration-150"
          >
            <Icon name="logout" className="w-4 h-4" />
            <span className="font-label text-label-lg">Sign Out</span>
          </button>
        </div>
      </section>

      {/* Main Two-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* Left Main Column */}
        <div className="lg:col-span-8 flex flex-col gap-6">

          {/* Personal & Career Details */}
          <section
            aria-labelledby="career-details-heading"
            className="bg-surface-card border border-border rounded-md p-6 flex flex-col gap-5"
          >
            <header className="border-b border-border pb-4 flex items-start justify-between gap-4">
              <div>
                <h3
                  id="career-details-heading"
                  className="font-title text-title-lg text-deep-navy"
                >
                  Personal &amp; Career Details
                </h3>

                <p className="font-body text-body-md text-on-surface-muted mt-0.5">
                  Only current role, skills, experience, and minimum salary are saved. Industry, employment status, and career goal are not stored by the current backend.
                </p>
              </div>
            </header>

            <form
              onSubmit={handleCareerSave}
              className="flex flex-col gap-5"
            >
              {/* Full Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-navy">
                    Full name
                  </span>

                  <input
                    type="text"
                    value={fullName}
                    readOnly
                    className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-navy">
                    Email address
                  </span>

                  <input
                    type="email"
                    value={email}
                    readOnly
                    className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>

              {/* Job Title & Industry */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-navy">
                    Current job title
                  </span>

                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-navy">
                    Industry (not saved yet)
                  </span>

                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="Logistics & Supply Chain">
                      Logistics &amp; Supply Chain
                    </option>
                    <option value="E-Commerce & Retail">
                      E-Commerce &amp; Retail
                    </option>
                    <option value="Financial Services">
                      Financial Services
                    </option>
                    <option value="Technology & SaaS">
                      Technology &amp; SaaS
                    </option>
                  </select>
                </label>
              </div>

              {/* Employment Status & Experience */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-navy">
                    Employment status (not saved yet)
                  </span>

                  <select
                    value={employmentStatus}
                    onChange={(e) => setEmploymentStatus(e.target.value)}
                    className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="employed">
                      Employed — Strengthening Security
                    </option>
                    <option value="notice">
                      Notice Period — Preparing Transition
                    </option>
                    <option value="laid-off">
                      In Transition — Post-Layoff Recovery
                    </option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-navy">
                    Years of experience
                  </span>

                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-navy">Skills (comma-separated)</span>
                  <input type="text" value={skillsText} onChange={(e) => setSkillsText(e.target.value)} placeholder="Excel, SQL, Communication" className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-navy">Minimum monthly salary (IDR)</span>
                  <input type="number" min="0" value={minimumSalary} onChange={(e) => setMinimumSalary(e.target.value)} className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
                </label>
              </div>
              {/* Career Goal */}
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-deep-navy">
                  Primary career goal (not saved yet)
                </span>

                <input
                  type="text"
                  value={careerGoal}
                  onChange={(e) => setCareerGoal(e.target.value)}
                  className="w-full rounded border border-border bg-surface-card px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </label>

              {/* Save Button */}
              <div className="flex items-center justify-end gap-3 pt-2 border-t border-border">
                <button
                  type="submit"
                  disabled={isLoading || isSaving}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150"
                >
                  <span className="font-label text-label-lg">
                    {isLoading ? "Loading profile…" : isSaving ? "Saving…" : "Save supported profile fields"}
                  </span>
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Right Side Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">

          {/* Resilience Snapshot Card */}
          <section
            aria-labelledby="snapshot-heading"
            className="bg-surface-card border border-border rounded-md p-6 flex flex-col gap-4"
          >
            <header className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="snapshot-heading"
                  className="font-title text-title-md text-deep-navy"
                >
                  Resilience Snapshot
                </h3>

                <p className="font-label text-label-md text-on-surface-muted mt-0.5">
                  Open Career Resilience to view or create your saved assessment
                </p>
              </div>

              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-success-bg text-success-text font-label text-label-md">
                Not assessed
              </span>
            </header>

            <div className="flex flex-col gap-3 pt-1">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="font-body text-body-md text-on-surface-muted">
                  Resilience Score
                </span>

                <span className="font-title text-title-md text-deep-navy tabular-nums">
                  —
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="font-body text-body-md text-on-surface-muted">
                  Estimated Runway
                </span>

                <span className="font-title text-title-md text-deep-navy tabular-nums">
                  —
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <span className="font-body text-body-md text-on-surface-muted">
                  Top Transition Match
                </span>

                <span className="font-title text-title-md text-primary tabular-nums">
                  —
                </span>
              </div>
            </div>

            <footer className="pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => onNavigate("Career Resilience")}
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-primary-hover"
              >
                <span>View Full Assessment</span>
                <Icon name="arrow-right" className="w-4 h-4" />
              </button>
            </footer>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Profile;
