import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LayoutDashboard, MessageSquare, FileCode, Settings, Bot, Shield } from "lucide-react";
import { BlobBackground } from "@/components/vf/BlobBackground";
import { TickerTape } from "@/components/vf/TickerTape";
import { LiveDot } from "@/components/vf/LiveDot";
import { useAppStore } from "@/store/useAppStore";
import { motion, AnimatePresence } from "framer-motion";
import VFDashboard from "@/pages/VFDashboard";
import VFChat from "@/pages/VFChat";
import VFDecisions from "@/pages/VFDecisions";
import VFSettings from "@/pages/VFSettings";

const queryClient = new QueryClient();

type Tab = "dashboard" | "chat" | "decisions" | "agent" | "settings";

const NAV: { icon: typeof LayoutDashboard; tab: Tab; label: string }[] = [
  { icon: LayoutDashboard, tab: "dashboard", label: "Dashboard" },
  { icon: MessageSquare, tab: "chat", label: "AI Chat" },
  { icon: FileCode, tab: "decisions", label: "Decisions" },
  { icon: Shield, tab: "agent", label: "Agent" },
  { icon: Settings, tab: "settings", label: "Settings" },
];

const PAGES: Record<Tab, React.FC> = {
  dashboard: VFDashboard,
  chat: VFChat,
  decisions: VFDecisions,
  agent: VFSettings,
  settings: VFSettings,
};

const TICKER_DATA = [
  { symbol: "ETH/USD", action: "BUY", price: 3412.88 },
  { symbol: "BTC/USD", action: "HOLD", price: 67221.50 },
  { symbol: "SOL/USD", action: "BUY", price: 162.44 },
  { symbol: "AVAX/USD", action: "SELL", price: 34.12 },
  { symbol: "MATIC/USD", action: "BUY", price: 0.89 },
];

const pageTransition = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -24 },
  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

export default function App() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [clock, setClock] = useState("");
  const { decisions } = useAppStore();
  const Page = PAGES[tab];

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(
        now.toLocaleDateString("en-US", { month: "short", day: "2-digit" }).toUpperCase() +
        " | " + now.toLocaleTimeString("en-US", { hour12: false, timeZone: "UTC" }) + " UTC"
      );
    };
    update();
    const iv = setInterval(update, 1000);
    return () => clearInterval(iv);
  }, []);

  const tickerItems = decisions.length > 0
    ? decisions.map((d: any) => ({ symbol: d.symbol, action: d.action, price: d.price }))
    : TICKER_DATA;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex" style={{ background: "var(--vf-bg)" }}>
          <BlobBackground />

          {/* Desktop Sidebar */}
          <div className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 z-40" style={{ width: 220, background: "rgba(6,9,16,0.95)", backdropFilter: "blur(20px)", borderRight: "1px solid var(--vf-border)" }}>
            <div className="px-5 py-5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "var(--vf-cyan-glow)", border: "1px solid rgba(6,182,212,0.25)" }}>
                <Bot size={20} style={{ color: "var(--vf-cyan)" }} />
              </div>
              <div className="leading-none">
                <span className="text-sm font-bold" style={{ color: "var(--vf-text)" }}>AI Autonomous</span>
                <span className="text-sm font-bold" style={{ color: "var(--vf-cyan)" }}> DeFi</span>
              </div>
            </div>

            <div className="mx-5" style={{ height: 1, background: "var(--vf-border)" }} />

            <nav className="flex-1 flex flex-col gap-1 px-3 pt-4">
              {NAV.map(({ icon: Icon, tab: t, label }) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`nav-item ${tab === t ? "active" : ""}`}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </nav>

            <div className="px-4 pb-4">
              <div className="rounded-xl px-3 py-2.5 flex items-center gap-2" style={{ background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)" }}>
                <LiveDot color="var(--vf-green)" />
                <span className="text-[10px] font-bold tracking-widest" style={{ color: "var(--vf-green)" }}>ENGINE ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col min-w-0 md:ml-[220px] relative z-10">
            <header className="sticky top-0 z-30 flex items-center justify-between px-4 md:px-6 h-14" style={{ background: "rgba(6,9,16,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--vf-border)" }}>
              <div className="flex items-center gap-2 md:hidden">
                <Bot size={18} style={{ color: "var(--vf-cyan)" }} />
                <span className="font-bold text-sm" style={{ color: "var(--vf-text)" }}>AI</span>
                <span className="font-bold text-sm" style={{ color: "var(--vf-cyan)" }}>DeFi</span>
              </div>

              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                <LiveDot color="var(--vf-green)" pulse={false} />
                <span className="text-[10px] font-bold tracking-widest" style={{ color: "var(--vf-green)" }}>OPERATIONAL</span>
              </div>

              <span className="font-mono text-xs" style={{ color: "var(--vf-text-sec)" }}>{clock}</span>
            </header>

            <TickerTape items={tickerItems} />

            <main className="flex-1 overflow-auto p-4 md:p-6 pb-20 md:pb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={pageTransition.initial}
                  animate={pageTransition.animate}
                  exit={pageTransition.exit}
                  transition={pageTransition.transition}
                >
                  <Page />
                </motion.div>
              </AnimatePresence>
            </main>
          </div>

          {/* Mobile Bottom Tabs */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around" style={{ height: 56, background: "rgba(6,9,16,0.95)", backdropFilter: "blur(20px)", borderTop: "1px solid var(--vf-border)" }}>
            {NAV.map(({ icon: Icon, tab: t, label }) => (
              <button key={t} onClick={() => setTab(t)} className="flex flex-col items-center gap-0.5 py-1 px-2">
                <Icon size={20} style={{ color: tab === t ? "var(--vf-cyan)" : "var(--vf-text-muted)" }} />
                <span className="text-[9px] font-semibold" style={{ color: tab === t ? "var(--vf-cyan)" : "var(--vf-text-muted)" }}>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
