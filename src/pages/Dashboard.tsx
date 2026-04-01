import { Cpu, DollarSign, Target, ShieldCheck } from "lucide-react";
import { Panel } from "@/components/apex/Panel";
import { Sparkline } from "@/components/apex/Sparkline";
import { DonutChart } from "@/components/apex/DonutChart";
import { useCountUp } from "@/hooks/useCountUp";
import { useLiveChart, useLatency } from "@/hooks/useLiveData";
import { AGENTS, PORTFOLIO, generatePriceHistory } from "@/config/mockData";
import { StatusBadge } from "@/components/apex/StatusBadge";
import { ProgressBar } from "@/components/apex/ProgressBar";
import { useState, useMemo } from "react";

function MetricCard({ icon: Icon, label, value, sub, change, delay = 0 }: {
  icon: React.ElementType; label: string; value: string; sub?: string; change?: string; delay?: number;
}) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-panel p-4 panel-glow"
      style={{ animation: `glowPulse 4s ease infinite ${delay}s` }}>
      <div className="absolute top-3 right-3 text-cyan/30"><Icon size={32} /></div>
      <p className="font-orbitron font-semibold text-[9px] text-text-secondary tracking-[0.15em] mb-2">{label}</p>
      <div className="flex items-end gap-3">
        <span className="font-orbitron font-black text-[28px] leading-none text-cyan">{value}</span>
        {change && <span className="font-exo font-semibold text-sm text-neon-green">{change}</span>}
      </div>
      {sub && <p className="font-orbitron font-bold text-[10px] text-neon-green mt-1.5 flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-neon-green" style={{ animation: "pulseDot 2s infinite" }} />
        {sub}
      </p>}
    </div>
  );
}

export default function Dashboard() {
  const activity = useCountUp(98.6, 2000, 1);
  const portfolio = useCountUp(1452380.74, 2500, 2);
  const winRate = useCountUp(94.2, 2000, 1);
  const threats = useCountUp(124, 1800);

  const chartData = useLiveChart("ETH/USDT");
  const { value: latencyVal, history: latencyHist } = useLatency();
  const latencyDisplay = useCountUp(latencyVal, 300);

  const [sparkData] = useState(() => ({
    bars: Array.from({ length: 12 }, () => 10 + Math.random() * 22),
    line: generatePriceHistory(100, 20),
  }));

  const securitySegments = useMemo(() => [
    { name: "Detection", pct: 45, color: "hsl(187,100%,50%)" },
    { name: "Alerts", pct: 35, color: "hsl(219,100%,58%)" },
    { name: "Health", pct: 20, color: "hsl(207,35%,35%)" },
  ], []);

  return (
    <div className="space-y-4" style={{ animation: "fadeIn 0.4s ease-out" }}>
      {/* Section label */}
      <div className="flex items-center gap-3">
        <span className="font-orbitron font-bold text-[10px] text-text-secondary tracking-[0.2em]">KEY METRICS</span>
        <span className="font-orbitron text-[10px] text-text-muted">(AUTO-ROTATING)</span>
      </div>

      {/* Row 1: 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard icon={Cpu} label="1. AI AGENT ACTIVITY" value={`${activity}%`} change="+2.1%" sub="ACTIVE" delay={0} />
        <MetricCard icon={DollarSign} label="2. TOTAL PORTFOLIO VALUE" value={`$${portfolio.toLocaleString()}`} change="+3.8%" delay={1} />
        <MetricCard icon={Target} label="3. WIN RATE" value={`${winRate}%`} delay={2} />
        <MetricCard icon={ShieldCheck} label="4. SECURITY THREATS BLOCKED" value={`${threats}`} sub="0 ACTIVE" delay={3} />
      </div>

      {/* Row 2: Chart + Agents */}
      <div className="grid lg:grid-cols-5 gap-3">
        <Panel title="AI TRADING & AGENT MONITORING" className="lg:col-span-3">
          <div className="px-4 pt-3 pb-1 flex items-end gap-4 flex-wrap">
            <div>
              <span className="font-orbitron font-bold text-lg text-cyan">Astra-7</span>
              <span className="font-orbitron font-bold text-lg text-foreground ml-2">ETH/USDT</span>
            </div>
            <span className="font-orbitron font-black text-2xl text-foreground">
              ${chartData[chartData.length - 1]?.toFixed(2)}
            </span>
            <span className="font-exo font-bold text-base text-neon-green">+4.5%</span>
          </div>
          <div className="px-4 pb-4">
            <Sparkline data={chartData} width={600} height={200} color="hsl(187,100%,50%)" fill />
          </div>
        </Panel>

        <Panel title="ACTIVE AGENTS" className="lg:col-span-2">
          <div className="divide-y divide-border">
            {AGENTS.map((agent) => (
              <div key={agent.name} className="px-4 py-3 flex items-center gap-4 hover:bg-cyan/[0.04] transition-colors">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-orbitron font-bold text-cyan border border-cyan/30"
                  style={{ background: "rgba(0,229,255,0.1)" }}>
                  {agent.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-orbitron font-bold text-sm text-foreground">{agent.name}</div>
                  <div className="font-exo text-xs text-text-secondary">{agent.strategy}</div>
                </div>
                <StatusBadge label={agent.status} />
                <div className="text-right">
                  <span className="font-orbitron font-bold text-base text-cyan">{agent.efficiency}%</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Row 3: Portfolio, Security, Latency */}
      <div className="grid md:grid-cols-3 gap-3">
        <Panel title="PORTFOLIO ALLOCATION">
          <div className="flex items-center justify-center gap-6 p-4">
            <DonutChart segments={PORTFOLIO} size={110} />
            <div className="space-y-2">
              {PORTFOLIO.map((s) => (
                <div key={s.name} className="flex items-center gap-2 font-mono text-[11px] text-text-secondary">
                  <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                  {s.name} {s.pct}%
                </div>
              ))}
            </div>
          </div>
        </Panel>

        <Panel title="SECURITY OVERVIEW">
          <div className="flex flex-col items-center p-4 gap-3">
            <DonutChart segments={securitySegments} size={90} strokeWidth={10} />
            <div className="flex gap-4">
              {securitySegments.map((s) => (
                <div key={s.name} className="flex items-center gap-1 font-exo text-[11px] text-text-secondary">
                  <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </div>
              ))}
            </div>
          </div>
        </Panel>

        <Panel title="NETWORK LATENCY">
          <div className="p-4 flex flex-col items-center gap-2">
            <span className="font-orbitron font-black text-4xl text-cyan">{latencyDisplay}ms</span>
            <span className="font-exo text-xs text-text-secondary">Avg</span>
            <Sparkline data={latencyHist} width={160} height={40} color="hsl(187,100%,50%)" />
          </div>
        </Panel>
      </div>
    </div>
  );
}
