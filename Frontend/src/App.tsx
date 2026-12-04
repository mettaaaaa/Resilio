
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import DashboardContent from "./components/DashboardContent";
import CareerResilienceAssessment from "./components/CareerResilienceAssessment";
import LoginPage from "./components/LoginPage";
import FinancialSimulator from "./components/FinancialSimulator";
import CareerTransition from "./components/CareerTransition";
import JobMatching from "./components/JobMatching";
import ReskillingRoadmap from "./components/ReskillingRoadmap";
import PostLayoffPlanner from "./components/PostLayoffPlanner";
import Profile from "./components/Profile";

function App() {
  const [token, setToken] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("Overview");

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleNavigate = (page: string) => {
    setActivePage(page);
    setIsSidebarOpen(false);
  };

  const handleLogout = () => {
    setToken(null);
    setIsSidebarOpen(false);
    setActivePage("Overview");
  };

  // Show Login Page before entering the dashboard
  if (!token) {
    return <LoginPage onLogin={(newToken) => setToken(newToken)} />;
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 cursor-pointer"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-[225px]
          transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <Sidebar
          isOpen={isSidebarOpen}
          onToggle={toggleSidebar}
          activePage={activePage}
          onNavigate={handleNavigate}
        />
      </div>

      {/* Main Content */}
      <main className="min-h-screen w-full min-w-0">

        {/* Header */}
        <header className="min-h-16 bg-white border-b border-slate-200 px-4 sm:px-5 lg:px-7 py-3 flex items-center justify-between gap-3">

          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={toggleSidebar}
              className="w-9 h-9 shrink-0 cursor-pointer border border-slate-200 rounded-lg flex items-center justify-center hover:bg-slate-100 transition"
              aria-label="Toggle sidebar"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            </button>

            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-deep-navy truncate">
                {activePage === "Overview"
                  ? "Overview Dashboard"
                  : activePage}
              </h1>

              <p className="hidden sm:block text-xs text-slate-500 truncate">
                {activePage === "Overview"
                  ? "Good morning, Alex! Here's an overview of your career and financial resilience."
                  : "Evaluate your career resilience and development opportunities."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden md:inline-block text-xs bg-blue-50 text-blue-700 px-3 py-2 rounded-lg whitespace-nowrap">
              ⓘ Prototype Sample Data
            </span>

            <button
              className="hidden sm:block cursor-pointer border rounded-lg p-2 hover:bg-slate-100 transition"
              aria-label="Notifications"
            >
              ♧
            </button>

            <button
              onClick={handleLogout}
              className="cursor-pointer border rounded-lg px-2 sm:px-3 py-2 text-xs hover:bg-slate-100 transition whitespace-nowrap"
            >
              <span className="sm:hidden">Logout</span>
              <span className="hidden sm:inline">AP &nbsp; Logout</span>
            </button>
          </div>
        </header>

      {/* Page Content */}
      <div className="w-full min-w-0">
        {activePage === "Overview" && <DashboardContent token={token} onNavigate={handleNavigate} />}

        {activePage === "Career Resilience" && (
          <CareerResilienceAssessment token={token} />
        )}

        {activePage === "Financial Simulator" && (
          <FinancialSimulator token={token} />
        )}

        {activePage === "Career Transition" && (
          <CareerTransition token={token} />
        )}

        {activePage === "Job Matching" && (
          <JobMatching token={token} />
        )}

        {activePage === "Reskilling Roadmap" && (
          <ReskillingRoadmap token={token} />
        )}

        {activePage === "Post-Layoff Planner" && <PostLayoffPlanner token={token} />}

        {activePage === "My Profile" && (
          <Profile
            token={token}
            onLogout={handleLogout}
            onNavigate={handleNavigate}
          />
        )}
      </div>

      </main>
    </div>
  );
}

export default App;
