
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import DashboardContent from "./components/DashboardContent";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main className="flex-1 min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-7 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="border rounded-lg p-2 hover:bg-slate-100"
            >
              ☰
            </button>

            <div>
              <h1 className="text-lg font-bold text-deep-navy">
                Overview Dashboard
              </h1>
              <p className="text-xs text-slate-500">
                Good morning, Alex! Here's an overview of your career and financial resilience.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-blue-50 text-blue-700 px-3 py-2 rounded-lg">
              ⓘ Prototype Sample Data
            </span>

            <button className="border rounded-lg p-2">
              ♧
            </button>

            <button className="border rounded-lg px-3 py-2 text-xs">
              AP &nbsp; Alex Pratama
            </button>
          </div>
        </header>

        <DashboardContent />
      </main>
    </div>
  );
}

export default App;
