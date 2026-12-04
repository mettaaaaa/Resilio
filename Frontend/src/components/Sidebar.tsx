
interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  activePage: string;
  onNavigate: (page: string) => void;
}

const menuItems = [
  { label: "Overview", icon: "⊞" },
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

function Sidebar({
  onToggle,
  activePage,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="w-[225px] h-screen bg-white border-r border-slate-200 flex flex-col shrink-0 overflow-hidden">

    {/* Logo */}
    <div className="h-16 min-h-16 flex items-center justify-between gap-3 px-5 border-b border-slate-100">
      <div className="flex items-center gap-3">
        <img
          src="/src/assets/gemini-svg.svg"
          alt="Resilio Logo"
          className="w-8 h-8 shrink-0 object-contain"
        />

        <h1 className="font-bold text-lg text-deep-navy leading-tight">
          Resilio
        </h1>
      </div>

      <button
        onClick={onToggle}
        className="cursor-pointer text-slate-500 hover:bg-slate-100 rounded-lg p-1 transition"
        aria-label="Close sidebar"
      >
        ✕
      </button>
    </div>

      {/* Scrollable Menu */}
      <div className="flex-1 overflow-y-auto py-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

        {/* Main Menu */}
        <div className="px-4">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-3 mb-3">
            Main Menu
          </p>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => onNavigate(item.label)}
                className={`w-full cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs text-left transition ${
                  activePage === item.label
                    ? "bg-teal-50 text-teal-800 font-semibold"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span className="text-base w-4 shrink-0 text-center">
                  {item.icon}
                </span>

                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>


      {/* Others */}
      <div className="px-4 mt-6 pt-3 border-t border-slate-200">
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-3 mb-3">
          Others
        </p>

        <nav className="space-y-1">
          {otherItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                if (item.label === "My Profile") {
                  onNavigate("My Profile");
                }
              }}
              className={`w-full cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs text-left transition ${
                activePage === item.label
                  ? "bg-teal-50 text-teal-800 font-semibold"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className="text-base w-4 shrink-0 text-center">
                {item.icon}
              </span>

              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
      </div>


      {/* User Profile */}
      <div className="shrink-0 border-t border-slate-200 p-5 flex items-center gap-3">
        <div className="w-8 h-8 shrink-0 rounded-full bg-deep-navy text-white flex items-center justify-center text-xs">
          AP
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold text-deep-navy truncate">
            Alex Pratama
          </p>
          <p className="text-[10px] text-slate-500 truncate">
            Employed · Operations
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
