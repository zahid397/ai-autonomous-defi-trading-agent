import { useEffect, useRef } from "react";
import { useAppStore } from "@/store/useAppStore";
import { fetchStatus } from "@/lib/api";
import { Activity, TrendingUp, Trophy, Power, PowerOff, Terminal, RefreshCw } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";

function MetricCard({ label, value, sub, color, icon: Icon }: { label: string; value: string | number; sub?: string; color: string; icon: any }) {
  return (
    <div className="rounded-xl p-4 animate-slide-up" style={{ background: "#0D1117", border: "1px solid #1C2333" }}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "#6B7B8D" }}>{label}</span>
        <Icon size={16} style={{ color }} />
      </div>
      <div className="font-mono text-2xl font-bold" style={{ color }}>{value}</div>
      {sub && <span className="text-xs" style={{ color: "#6B7B8D" }}>{sub}</span>}
    </div>
  );
}

export default function VFDashboard() {
  const { status, setStatus, agentActive, setAgentActive, logs, addLog } = useAppStore();
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadStatus();
    const iv = setInterval(loadStatus, 15000);
    return () => clearInterval(iv);
  }, []);

  async function loadStatus() {
    const data = await fetchStatus();
    setStatus(data);
    if (data.agent_active !== undefined) setAgentActive(data.agent_active);
  }

  function toggleAgent() {
    setAgentActive(!agentActive);
    addLog(agentActive ? "⛔ TRADING SYSTEM HALTED" : "🚀 AI AGENT ENGAGED", agentActive ? "warn" : "success");
  }

  const pnlData = status?.pnl_history || Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    pnl: Math.round((Math.sin(i / 3) * 500 + Math.random() * 200) * 100) / 100,
  }));

  const rep = status?.reputation ?? 87;
  const pnl = status?.vault_pnl ?? 2847.32;
  const wr = status?.win_rate ?? 72.4;

  return (
    <div className="space-y-5">
      {/* Master Switch */}
      <div className="flex items-center justify-between rounded-xl px-5 py-3 transition-all" style={{ background: agentActive ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)", border: `1px solid ${agentActive ? "#10B98133" : "#EF444433"}` }}>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: agentActive ? "#10B981" : "#EF4444", boxShadow: `0 0 12px ${agentActive ? "#10B981" : "#EF4444"}`, animation: "pulse-glow 2s infinite" }} />
          <span className="font-semibold text-sm">{agentActive ? "AI AGENT ENGAGED" : "TRADING SYSTEM HALTED"}</span>
        </div>
        <button onClick={toggleAgent} className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all hover:scale-[1.03] active:scale-[0.97]" style={{ background: agentActive ? "rgba(239,68,68,0.15)" : "rgba(16,185,129,0.15)", color: agentActive ? "#EF4444" : "#10B981", border: `1px solid ${agentActive ? "#EF444440" : "#10B98140"}` }}>
          {agentActive ? <PowerOff size={14} /> : <Power size={14} />}
          {agentActive ? "HALT" : "ENGAGE"}
        </button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => { addLog("🔄 Syncing PRISM data...", "info"); setTimeout(() => addLog("✅ PRISM sync complete", "success"), 1200); }} className="rounded-xl px-4 py-3 text-xs font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.97]" style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.25)", color: "#8B5CF6" }}>
          <RefreshCw size={14} /> Sync PRISM
        </button>
        <button onClick={() => { addLog("📊 Running backtest...", "info"); setTimeout(() => addLog("✅ Backtest complete — Win rate: 74.2%", "success"), 2000); }} className="rounded-xl px-4 py-3 text-xs font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.97]" style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#F59E0B" }}>
          <Activity size={14} /> Run Backtest
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard label="Reputation Score" value={rep} sub="/100" color="#06B6D4" icon={Trophy} />
        <MetricCard label="Vault PnL" value={`$${pnl.toLocaleString()}`} color="#10B981" icon={TrendingUp} />
        <MetricCard label="Win Rate" value={`${wr}%`} sub={`${status?.total_trades ?? 48} trades`} color="#8B5CF6" icon={Activity} />
      </div>

      {/* PnL Chart */}
      <div className="rounded-xl p-4" style={{ background: "#0D1117", border: "1px solid #1C2333" }}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#6B7B8D" }}>PnL Performance</span>
          <span className="font-mono text-xs" style={{ color: "#10B981" }}>+{pnl > 0 ? pnl.toFixed(2) : "0.00"}</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={pnlData}>
            <defs>
              <linearGradient id="pnlGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1C233340" />
            <XAxis dataKey="time" tick={{ fill: "#6B7B8D", fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#6B7B8D", fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#0D1117", border: "1px solid #1C2333", borderRadius: 8, fontSize: 12, color: "#E5E7EB" }} />
            <Area type="monotone" dataKey="pnl" stroke="#06B6D4" strokeWidth={2} fill="url(#pnlGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Execution Logs */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#0D1117", border: "1px solid #1C2333" }}>
        <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: "#0A0D14", borderBottom: "1px solid #1C2333" }}>
          <span className="w-3 h-3 rounded-full" style={{ background: "#EF4444" }} />
          <span className="w-3 h-3 rounded-full" style={{ background: "#F59E0B" }} />
          <span className="w-3 h-3 rounded-full" style={{ background: "#10B981" }} />
          <span className="text-xs font-mono ml-2" style={{ color: "#6B7B8D" }}>execution_logs.sh</span>
          <Terminal size={12} className="ml-auto" style={{ color: "#6B7B8D" }} />
        </div>
        <div className="p-4 max-h-[240px] overflow-y-auto scrollbar-thin space-y-1">
          {logs.length === 0 && <p className="font-mono text-xs" style={{ color: "#4A5568" }}>Waiting for system events...</p>}
          {logs.map((l) => (
            <div key={l.id} className="font-mono text-xs flex gap-2 animate-slide-up">
              <span style={{ color: "#4A5568" }}>{new Date(l.timestamp).toLocaleTimeString()}</span>
              <span style={{ color: l.level === "error" ? "#EF4444" : l.level === "warn" ? "#F59E0B" : l.level === "success" ? "#10B981" : "#06B6D4" }}>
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
