import { useActivityLog, useLivePrices, useAutoSignals, useAutoTrades, calcReputation } from "@/config/mockData";
import { useCountUp } from "@/hooks/useCountUp";
import { Activity, Bot, AlertTriangle, Clock, Zap, Gauge } from "lucide-react";

function MetricCard({ title, value, color, icon: Icon }: { title: string; value: string | number; color: string; icon: typeof Activity }) {
  return (
    <div className="rounded-lg p-4 relative overflow-hidden" style={{ background: "#0A1220", border: "1px solid #0E2040", borderTop: `2px solid ${color}` }}>
      <div className="flex items-start justify-between">
        <div>
          <p className="font-orbitron text-[9px] font-bold tracking-[0.15em] uppercase" style={{ color: "#3A5A7A" }}>{title}</p>
          <p className="font-mono text-2xl font-bold mt-1" style={{ color: "#E8F4FF" }}>{value}</p>
        </div>
        <div className="p-2 rounded-lg" style={{ background: `${color}15` }}><Icon size={18} style={{ color }} /></div>
      </div>
    </div>
  );
}

function ServiceRow({ name, latency, ok }: { name: string; latency: number; ok: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 px-3" style={{ borderBottom: "1px solid #0E2040" }}>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full" style={{ background: ok ? "#00FF88" : "#FF2D55", animation: ok ? undefined : "pulseDot 2s infinite" }} />
        <span className="font-exo text-xs" style={{ color: "#E8F4FF" }}>{name}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px]" style={{ color: "#7BA3CC" }}>{latency}ms</span>
        <span className="font-orbitron text-[8px] font-bold px-2 py-0.5 rounded" style={{ background: ok ? "rgba(0,255,136,0.1)" : "rgba(255,45,85,0.1)", border: ok ? "1px solid rgba(0,255,136,0.3)" : "1px solid rgba(255,45,85,0.3)", color: ok ? "#00FF88" : "#FF2D55" }}>
          {ok ? "ONLINE" : "DEGRADED"}
        </span>
      </div>
    </div>
  );
}

const LOG_COLORS: Record<string, string> = { trade: "#00E5FF", risk: "#00FF88", signal: "#2979FF", artifact: "#FFD600", reputation: "#7B2FFF", monitor: "#7BA3CC" };

export default function TSDashboard() {
  const { prices } = useLivePrices();
  const { hero } = useAutoSignals(prices);
  const { trades } = useAutoTrades(prices, hero);
  const logs = useActivityLog();
  const rep = calcReputation(trades);

  const totalTrades = useCountUp(trades.length || 42);
  const agents = useCountUp(3);
  const alerts = useCountUp(Math.floor(Math.random() * 5));
  const signalsToday = useCountUp(trades.length * 2 || 28);

  const services = [
    { name: "PRISM API", latency: 12, ok: true },
    { name: "Kraken Gateway", latency: 8, ok: true },
    { name: "ML Inference", latency: 45, ok: true },
    { name: "Blockchain RPC", latency: 23, ok: Math.random() > 0.15 },
    { name: "Risk Engine", latency: 3, ok: true },
    { name: "Reputation Oracle", latency: 18, ok: true },
  ];

  return (
    <div className="space-y-5">
      <div>
        <span className="font-orbitron text-[9px] font-bold tracking-[0.2em] px-2 py-1 rounded" style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.2)" }}>SYSTEM OVERVIEW</span>
        <h1 className="font-orbitron text-xl md:text-2xl font-bold mt-3" style={{ color: "#E8F4FF" }}>Mission Control</h1>
        <p className="font-exo text-sm mt-1" style={{ color: "#7BA3CC" }}>Real-time platform health · auto-monitoring</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <MetricCard title="Total Trades" value={Math.round(totalTrades)} color="#00E5FF" icon={Activity} />
        <MetricCard title="Active Agents" value={Math.round(agents)} color="#00FF88" icon={Bot} />
        <MetricCard title="System Alerts" value={Math.round(alerts)} color="#FF2D55" icon={AlertTriangle} />
        <MetricCard title="Uptime" value="99.8%" color="#00E5FF" icon={Clock} />
        <MetricCard title="Signals Today" value={Math.round(signalsToday)} color="#00FF88" icon={Zap} />
        <MetricCard title="Avg Latency" value={`${(8 + Math.random() * 14).toFixed(0)}ms`} color="#FFD600" icon={Gauge} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-lg overflow-hidden" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
          <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: "1px solid #0E2040" }}>
            <span className="font-orbitron text-[10px] font-bold tracking-[0.2em]" style={{ color: "#7BA3CC" }}>SERVICE HEALTH</span>
            <span className="w-2 h-2 rounded-full" style={{ background: "#00FF88", animation: "pulseDot 2s infinite" }} />
          </div>
          {services.map(s => <ServiceRow key={s.name} {...s} />)}
        </div>

        <div className="rounded-lg overflow-hidden" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
          <div className="px-4 py-3 flex items-center gap-2" style={{ borderBottom: "1px solid #0E2040" }}>
            <span className="font-orbitron text-[10px] font-bold tracking-[0.2em]" style={{ color: "#7BA3CC" }}>PLATFORM STATS</span>
          </div>
          <div className="grid grid-cols-2 gap-px" style={{ background: "#0E2040" }}>
            {[
              ["Win Rate", `${rep.winRate}%`], ["Total PnL", `$${rep.totalPnl}`],
              ["Profit Factor", `${rep.profitFactor}`], ["Sharpe", `${rep.sharpe}`],
              ["Drawdown", `${rep.drawdown}%`], ["Rep Score", `${rep.score}/100`],
              ["Avg Fill", "94ms"], ["Slippage", "0.14%"],
            ].map(([k, v]) => (
              <div key={k} className="p-3" style={{ background: "#0A1220" }}>
                <p className="font-orbitron text-[8px] tracking-wider" style={{ color: "#3A5A7A" }}>{k}</p>
                <p className="font-mono text-sm font-semibold mt-0.5" style={{ color: "#E8F4FF" }}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-lg overflow-hidden" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
        <div className="flex items-center gap-2 px-4 py-2" style={{ borderBottom: "1px solid #0E2040" }}>
          <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full" style={{ background: "#FF2D55" }} /><span className="w-3 h-3 rounded-full" style={{ background: "#FFD600" }} /><span className="w-3 h-3 rounded-full" style={{ background: "#00FF88" }} /></div>
          <span className="font-orbitron text-[10px] font-bold tracking-[0.15em]" style={{ color: "#7BA3CC" }}>ACTIVITY TERMINAL</span>
        </div>
        <div className="p-3 space-y-1 max-h-[280px] overflow-y-auto" style={{ background: "#060B14" }}>
          {logs.map(l => (
            <div key={l.id} className="flex gap-2 font-mono text-[11px]">
              <span style={{ color: "#3A5A7A" }}>{l.time}</span>
              <span style={{ color: LOG_COLORS[l.type] || "#7BA3CC" }}>{l.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
