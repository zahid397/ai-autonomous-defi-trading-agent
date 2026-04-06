import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LayoutDashboard, MessageSquare, FileCode, Settings, Bot } from "lucide-react";
import VFDashboard from "@/pages/VFDashboard";
import VFChat from "@/pages/VFChat";
import VFDecisions from "@/pages/VFDecisions";
import VFSettings from "@/pages/VFSettings";

const queryClient = new QueryClient();

type Tab = "dashboard" | "chat" | "decisions" | "settings";

const NAV: { icon: typeof LayoutDashboard; tab: Tab; label: string }[] = [
  { icon: LayoutDashboard, tab: "dashboard", label: "Dashboard" },
  { icon: MessageSquare, tab: "chat", label: "AI Chat" },
  { icon: FileCode, tab: "decisions", label: "Decisions" },
  { icon: Settings, tab: "settings", label: "Settings" },
];

const PAGES: Record<Tab, React.FC> = {
  dashboard: VFDashboard,
  chat: VFChat,
  decisions: VFDecisions,
  settings: VFSettings,
};

export default function App() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [clock, setClock] = useState(new Date().toLocaleTimeString());
  const Page = PAGES[tab];

  useState(() => {
    const iv = setInterval(() => setClock(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(iv);
  });

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex" style={{ background: "#080B14" }}>
          {/* Desktop Sidebar */}
          <div className="hidden md:flex flex-col items-center fixed left-0 top-0 bottom-0 z-40" style={{ width: 72, background: "#060B14", borderRight: "1px solid #1C2333" }}>
            {/* Logo */}
            <div className="py-5 flex flex-col items-center gap-1">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(6,182,212,0.12)", border: "1px solid rgba(6,182,212,0.2)" }}>
                <Bot size={22} style={{ color: "#06B6D4" }} />
              </div>
              <span className="text-[8px] font-bold tracking-widest" style={{ color: "#06B6D4" }}>VF·AI</span>
            </div>
            <div style={{ width: 40, height: 1, background: "#1C2333" }} />

            {/* Nav */}
            <nav className="flex-1 flex flex-col items-center gap-2 pt-4">
              {NAV.map(({ icon: Icon, tab: t, label }) => {
                const active = tab === t;
                return (
                  <div key={t} className="relative group">
                    <button
                      onClick={() => setTab(t)}
                      className="flex items-center justify-center transition-all duration-200"
                      style={{
                        width: 44, height: 44, borderRadius: 12,
                        background: active ? "rgba(6,182,212,0.12)" : "transparent",
                        border: active ? "1px solid rgba(6,182,212,0.25)" : "1px solid transparent",
                        boxShadow: active ? "0 0 12px rgba(6,182,212,0.15)" : "none",
                        color: active ? "#06B6D4" : "#4A5568",
                      }}
                    >
                      <Icon size={20} />
                    </button>
                    <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 hidden group-hover:block z-50 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs" style={{ background: "#0D1117", border: "1px solid #1C2333", color: "#E5E7EB" }}>
                      {label}
                    </div>
                  </div>
                );
              })}
            </nav>

            {/* Status */}
            <div className="pb-4">
              <div className="px-2 py-2 rounded-xl text-center" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                <div className="flex items-center gap-1 px-1">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#10B981", animation: "pulse-glow 2s infinite" }} />
                  <span className="text-[8px] font-bold tracking-widest" style={{ color: "#10B981" }}>LIVE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col min-w-0 md:ml-[72px]">
            {/* Top Bar */}
            <header className="sticky top-0 z-30 flex items-center justify-between px-4 md:px-6 h-14" style={{ background: "rgba(8,11,20,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid #1C2333" }}>
              <div className="flex items-center gap-2">
                <Bot size={18} style={{ color: "#06B6D4" }} className="md:hidden" />
                <span className="font-bold text-sm">VerifiForge</span>
                <span className="text-sm" style={{ color: "#06B6D4" }}>.AI</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#10B981" }} />
                <span className="text-[10px] font-semibold tracking-wider" style={{ color: "#10B981" }}>OPERATIONAL</span>
              </div>
              <span className="font-mono text-xs" style={{ color: "#6B7B8D" }}>{new Date().toLocaleTimeString()}</span>
            </header>

            <main className="flex-1 overflow-auto p-4 md:p-6 pb-20 md:pb-6">
              <div key={tab} className="animate-slide-up">
                <Page />
              </div>
            </main>
          </div>

          {/* Mobile Bottom Tabs */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around" style={{ height: 56, background: "#060B14", borderTop: "1px solid #1C2333" }}>
            {NAV.map(({ icon: Icon, tab: t, label }) => (
              <button key={t} onClick={() => setTab(t)} className="flex flex-col items-center gap-0.5 py-1 px-3">
                <Icon size={20} style={{ color: tab === t ? "#06B6D4" : "#4A5568" }} />
                <span className="text-[9px] font-medium" style={{ color: tab === t ? "#06B6D4" : "#4A5568" }}>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
