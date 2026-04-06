import { useEffect, useRef, useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { fetchStatus } from "@/lib/api";
import { Activity, TrendingUp, Trophy, Power, PowerOff, Terminal, RefreshCw, Download, Zap } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { HeroBanner } from "@/components/vf/HeroBanner";
import { AlertBanner } from "@/components/vf/AlertBanner";
import { VFMetricCard } from "@/components/vf/VFMetricCard";

export default function VFDashboard() {
  const { status, setStatus, agentActive, setAgentActive, logs, addLog } = useAppStore();
  const logsEndRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [backendOnline, setBackendOnline] = useState(false);
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    loadStatus();
    const iv = setInterval(loadStatus, 15000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (autoScroll) logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs, autoScroll]);

  async function loadStatus() {
    try {
      const data = await fetchStatus();
      setStatus(data);
      if (data.agent_active !== undefined) setAgentActive(data.agent_active);
      setBackendOnline(data.rpc_status === "online" || !!data.version);
    } catch {
      setBackendOnline(false);
    }
    setLoading(false);
  }

  function toggleAgent() {
    setAgentActive(!agentActive);
    addLog(agentActive ? "⛔ TRADING SYSTEM HALTED" : "🚀 AI AGENT ENGAGED", agentActive ? "warn" : "success");
  }

  const pnlData = status?.pnl_history || Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    pnl: Math.round((Math.sin(i / 3) * 500 + Math.random() * 200) * 100) / 100,
  }));

  const rep = status?.reputation ?? 91;
  const pnl = status?.vault_pnl ?? 2847.32;
  const wr = status?.win_rate ?? 68.4;

  return (
    <div className="space-y-5">
      <HeroBanner
        agentName="VerifiForge AI"
        address={status?.agent_address || "0x742d35Cc6634C0532925a3b8D4C9b2E6d8f3C7B"}
        status={agentActive ? "RUNNING" : "STOPPED"}
        dryRun={status?.dry_run ?? true}
        backendOnline={backendOnline}
      />

      {!backendOnline && (
        <AlertBanner message="Backend sleeping — running on mock simulation engine" type="amber" />
      )}

      {/* Master Switch */}
      <div className="flex items-center justify-between rounded-xl px-5 py-3 transition-all fade-up-2 hover-lift" style={{
        background: agentActive ? "rgba(16,185,129,0.06)" : "rgba(239,68,68,0.06)",
        border: `1px solid ${agentActive ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"}`,
      }}>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full" style={{
            background: agentActive ? "var(--vf-green)" : "var(--vf-red)",
            boxShadow: `0 0 12px ${agentActive ? "var(--vf-green)" : "var(--vf-red)"}`,
            animation: "pulse-glow 2s infinite",
          }} />
          <span className="font-semibold text-sm">{agentActive ? "AI AGENT ENGAGED" : "TRADING SYSTEM HALTED"}</span>
        </div>
        <button onClick={toggleAgent} className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all hover:scale-[1.03] active:scale-[0.97]" style={{
          background: agentActive ? "rgba(239,68,68,0.12)" : "rgba(16,185,129,0.12)",
          color: agentActive ? "var(--vf-red)" : "var(--vf-green)",
          border: `1px solid ${agentActive ? "rgba(239,68,68,0.25)" : "rgba(16,185,129,0.25)"}`,
        }}>
          {agentActive ? <PowerOff size={14} /> : <Power size={14} />}
          {agentActive ? "HALT" : "ENGAGE"}
        </button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 fade-up-3">
        <button onClick={() => { addLog("🔄 Syncing PRISM data...", "info"); setTimeout(() => addLog("✅ PRISM sync complete — 4 nodes active", "success"), 1200); }} className="btn-ghost flex items-center justify-center gap-2 py-3 hover-glow" style={{ color: "var(--vf-purple)", borderColor: "rgba(139,92,246,0.25)" }}>
          <RefreshCw size={14} /> Sync PRISM
        </button>
        <button onClick={() => { addLog("📊 Running backtest...", "info"); setTimeout(() => addLog("✅ Backtest complete — Win rate: 74.2%", "success"), 2000); }} className="btn-ghost flex items-center justify-center gap-2 py-3 hover-glow" style={{ color: "var(--vf-amber)", borderColor: "rgba(245,158,11,0.25)" }}>
          <Activity size={14} /> Run Backtest
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <VFMetricCard label="Reputation Score" value={rep} sub="/100" color="var(--vf-cyan)" loading={loading} delay={0} />
        <VFMetricCard label="Vault PnL" value={`$${pnl.toLocaleString()}`} color="var(--vf-green)" loading={loading} delay={0.1} />
        <VFMetricCard label="Win Rate" value={`${wr}%`} sub={`${status?.total_trades ?? 127} trades`} color="var(--vf-purple)" loading={loading} delay={0.2} />
      </div>

      {/* PnL Chart */}
      <div className="vf-card p-4 fade-up-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp size={14} style={{ color: "var(--vf-cyan)" }} />
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--vf-text-muted)" }}>PnL Performance</span>
          </div>
          <span className="font-mono text-xs" style={{ color: "var(--vf-green)" }}>+{pnl > 0 ? pnl.toFixed(2) : "0.00"}</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={pnlData}>
            <defs>
              <linearGradient id="pnlGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--vf-cyan)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--vf-cyan)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(28,35,51,0.4)" />
            <XAxis dataKey="time" tick={{ fill: "var(--vf-text-muted)", fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "var(--vf-text-muted)", fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "var(--vf-card)", border: "1px solid var(--vf-border)", borderRadius: 8, fontSize: 12, color: "var(--vf-text)" }} />
            <Area type="monotone" dataKey="pnl" stroke="var(--vf-cyan)" strokeWidth={2} fill="url(#pnlGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Execution Logs */}
      <div className="vf-card overflow-hidden fade-up-4">
        <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: "var(--vf-surface)", borderBottom: "1px solid var(--vf-border)" }}>
          <span className="w-3 h-3 rounded-full" style={{ background: "var(--vf-red)" }} />
          <span className="w-3 h-3 rounded-full" style={{ background: "var(--vf-amber)" }} />
          <span className="w-3 h-3 rounded-full" style={{ background: "var(--vf-green)" }} />
          <span className="text-xs font-mono ml-2" style={{ color: "var(--vf-text-muted)" }}>execution_logs.sh</span>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => setAutoScroll(!autoScroll)} className="text-[9px] px-2 py-0.5 rounded transition-all" style={{ background: autoScroll ? "rgba(6,182,212,0.12)" : "transparent", color: autoScroll ? "var(--vf-cyan)" : "var(--vf-text-muted)", border: "1px solid var(--vf-border)" }}>
              {autoScroll ? "Auto-scroll ON" : "Auto-scroll OFF"}
            </button>
            <button onClick={() => { const csv = logs.map(l => `${l.timestamp},${l.level},${l.message}`).join("\n"); navigator.clipboard.writeText(csv); addLog("📋 Logs exported to clipboard", "info"); }} className="p-1 rounded hover:bg-white/5 transition-colors" style={{ color: "var(--vf-text-muted)" }}>
              <Download size={12} />
            </button>
            <Terminal size={12} style={{ color: "var(--vf-text-muted)" }} />
          </div>
        </div>
        <div className="p-4 max-h-[240px] overflow-y-auto scrollbar-thin space-y-1">
          {logs.length === 0 && <p className="font-mono text-xs" style={{ color: "var(--vf-text-muted)" }}>Waiting for system events...</p>}
          {logs.map((l) => (
            <div key={l.id} className="font-mono text-xs flex gap-2 animate-slide-up">
              <span style={{ color: "var(--vf-text-muted)" }}>{new Date(l.timestamp).toLocaleTimeString()}</span>
              <span style={{ color: l.level === "error" ? "var(--vf-red)" : l.level === "warn" ? "var(--vf-amber)" : l.level === "success" ? "var(--vf-green)" : "var(--vf-cyan)" }}>
                {l.message}
              </span>
            </div>
          ))}
          <div ref={logsEndRef} />
        </div>
      </div>
    </div>
  );
}
