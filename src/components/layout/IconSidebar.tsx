import { LayoutDashboard, Zap, ArrowLeftRight, Shield, Star, Bot, History, Play, Settings, LogOut } from "lucide-react";

export type Tab = "dashboard" | "signals" | "trade" | "risk" | "reputation" | "agent" | "history" | "simulate" | "settings";

const NAV: { icon: typeof LayoutDashboard; tab: Tab; label: string }[] = [
  { icon: LayoutDashboard, tab: "dashboard", label: "Dashboard" },
  { icon: Zap, tab: "signals", label: "Signals" },
  { icon: ArrowLeftRight, tab: "trade", label: "Trade" },
  { icon: Shield, tab: "risk", label: "Risk" },
  { icon: Star, tab: "reputation", label: "Reputation" },
  { icon: Bot, tab: "agent", label: "Agent" },
  { icon: History, tab: "history", label: "History" },
  { icon: Play, tab: "simulate", label: "Simulate" },
  { icon: Settings, tab: "settings", label: "Settings" },
];

interface Props { active: Tab; onChange: (t: Tab) => void; }

export function IconSidebar({ active, onChange }: Props) {
  return (
    <div className="hidden md:flex flex-col items-center fixed left-0 top-0 bottom-0 z-40" style={{ width: 72, background: "#080F1A", borderRight: "1px solid #0E2040" }}>
      <div className="py-4">
        <svg viewBox="0 0 48 48" fill="none" width={32} height={32}>
          <defs><linearGradient id="sG" x1="0" y1="48" x2="48" y2="0"><stop offset="0%" stopColor="#2979FF"/><stop offset="100%" stopColor="#00E5FF"/></linearGradient></defs>
          <path d="M24 2L43 13V35L24 46L5 35V13L24 2Z" fill="none" stroke="url(#sG)" strokeWidth="1.5"/>
          <path d="M24 33V15M24 15L15 26M24 15L33 26" stroke="url(#sG)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div style={{ width: 48, height: 1, background: "#0E2040" }} />
      <nav className="flex-1 flex flex-col items-center gap-1 pt-3">
        {NAV.map(({ icon: Icon, tab, label }) => {
          const isActive = active === tab;
          return (
            <div key={tab} className="relative group">
              <button
                onClick={() => onChange(tab)}
                className="flex items-center justify-center transition-all duration-200"
                style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: isActive ? "rgba(0,229,255,0.12)" : "transparent",
                  border: isActive ? "1px solid rgba(0,229,255,0.2)" : "1px solid transparent",
                  boxShadow: isActive ? "0 0 12px rgba(0,229,255,0.15)" : "none",
                  color: isActive ? "#00E5FF" : "#3A5A7A",
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = "rgba(0,229,255,0.06)"; e.currentTarget.style.color = "#00E5FF"; } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#3A5A7A"; } }}
              >
                <Icon size={22} />
              </button>
              <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 hidden group-hover:block z-50 whitespace-nowrap px-3 py-1.5 rounded text-xs font-exo" style={{ background: "#0D1628", border: "1px solid #0E2040", color: "#E8F4FF" }}>
                {label}
              </div>
            </div>
          );
        })}
      </nav>
      <div className="pb-3 flex flex-col items-center gap-2">
        <div className="px-2 py-2 rounded-xl text-center" style={{ background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.2)" }}>
          <div className="flex items-center gap-1 px-1">
            <span className="w-1.5 h-1.5 rounded-full bg-apex-green" style={{ animation: "pulseDot 2s infinite" }} />
            <span className="font-orbitron text-[8px] font-bold tracking-widest" style={{ color: "#00FF88" }}>APEX</span>
          </div>
        </div>
        <button className="p-2 rounded-lg transition-colors" style={{ color: "#3A5A7A" }}
          onMouseEnter={e => { e.currentTarget.style.color = "#FF2D55"; }}
          onMouseLeave={e => { e.currentTarget.style.color = "#3A5A7A"; }}>
          <LogOut size={18} />
        </button>
      </div>
    </div>
  );
}

/* Mobile bottom tabs */
export function MobileBottomTabs({ active, onChange }: Props) {
  const tabs: { icon: typeof LayoutDashboard; tab: Tab; label: string }[] = [
    { icon: LayoutDashboard, tab: "dashboard", label: "Home" },
    { icon: Zap, tab: "signals", label: "Signals" },
    { icon: Shield, tab: "risk", label: "Risk" },
    { icon: Play, tab: "simulate", label: "Sim" },
    { icon: Settings, tab: "settings", label: "More" },
  ];
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around" style={{ height: 56, background: "#080F1A", borderTop: "1px solid #0E2040" }}>
      {tabs.map(({ icon: Icon, tab, label }) => (
        <button key={tab} onClick={() => onChange(tab)} className="flex flex-col items-center gap-0.5 py-1 px-3">
          <Icon size={20} style={{ color: active === tab ? "#00E5FF" : "#3A5A7A" }} />
          <span className="font-orbitron text-[8px]" style={{ color: active === tab ? "#00E5FF" : "#3A5A7A" }}>{label}</span>
        </button>
      ))}
    </div>
  );
}
