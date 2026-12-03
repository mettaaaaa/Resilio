interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const menuItems = [
  { label: "Overview", icon: "⊞", active: true },
  { label: "Career Resilience", icon: "⌁" },
  { label: "Financial Simulator", icon: "▦" },
  { label: "Career Transition", icon: "↗" },
  { label: "Job Matching", icon: "♧" },
  { label: "Reskilling Roadmap", icon: "⌑" },
  { label: "Post-Layoff Planner", icon: "⊙" },
];

const otherItems = [
  { label: "My Profile", icon: "♙" },
  { label: "Settings", icon: "⚙" },
  { label: "Help & Support", icon: "ⓘ" },
];

function Sidebar({ isOpen }: SidebarProps) {
  return (
    <aside
      className={`shrink-0 min-h-screen bg-white border-r border-slate-200 flex flex-col overflow-hidden transition-all duration-300 ${
        isOpen
          ? "w-[225px] opacity-100"
          : "w-0 opacity-0 border-r-0"
      }`}
    >
      {/* Logo */}
      <div className="h-16 min-w-[225px] flex items-center gap-3 px-5 border-b border-slate-100">
        <div className="w-8 h-8 rounded-lg bg-deep-navy text-white flex items-center justify-center">
          ◈
        </div>

        <div>
          <h1 className="font-bold text-lg text-deep-navy leading-tight">
            Resilio
          </h1>
          <p className="text-[10px] text-slate-500">
            Navigate Change
          </p>
        </div>
      </div>

      {/* Main Menu */}
      <div className="min-w-[225px] px-4 pt-6">
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-3 mb-3">
          Main Menu
        </p>

        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs text-left transition ${
                item.active
                  ? "bg-teal-50 text-teal-800 font-semibold"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className="text-base w-4 text-center">
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Others */}
      <div className="min-w-[225px] px-4 mt-6 pt-3 border-t border-slate-200">
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-3 mb-3">
          Others
        </p>

        <nav className="space-y-1">
          {otherItems.map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs text-left text-slate-600 hover:bg-slate-50 transition"
            >
              <span className="text-base w-4 text-center">
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* User Profile */}
      <div className="min-w-[225px] mt-auto border-t border-slate-200 p-5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-deep-navy text-white flex items-center justify-center text-xs">
          AP
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold text-deep-navy">
            Alex Pratama
          </p>
          <p className="text-[10px] text-slate-500">
            Employed · Operations
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
