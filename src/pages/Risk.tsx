import { Panel } from "@/components/apex/Panel";
import { StatusBadge } from "@/components/apex/StatusBadge";
import { ProgressBar } from "@/components/apex/ProgressBar";
import { useCountUp } from "@/hooks/useCountUp";
import { Shield } from "lucide-react";

const RISK_METRICS = [
  { label: "EXPOSURE", value: 18.4, limit: 50, unit: "" },
  { label: "POSITIONS", value: 3, limit: 8, unit: "" },
  { label: "MAX SIZE", value: 10.0, limit: 15, unit: " units" },
  { label: "DRAWDOWN", value: 3.2, limit: 15, unit: "%" },
];

const PRISM_METRICS = [
  { label: "Volatility 24h", value: 24.3, color: "hsl(50,100%,50%)" },
  { label: "Risk Score", value: 31.2, color: "hsl(152,100%,50%)" },
  { label: "Liquidity", value: 78.4, color: "hsl(187,100%,50%)" },
  { label: "Sharpe Ratio", value: 1.84, color: "hsl(262,100%,59%)" },
];

function RiskMetricPanel({ label, value, limit, unit }: { label: string; value: number; limit: number; unit: string }) {
  const display = useCountUp(value, 1500, value % 1 ? 1 : 0);
  return (
    <Panel title={label}>
      <div className="p-4 space-y-2">
        <div className="flex items-end justify-between">
          <span className="font-orbitron font-black text-3xl text-cyan">{display}{unit}</span>
          <span className="font-exo text-xs text-text-muted">/ {limit}</span>
        </div>
        <ProgressBar value={value} max={limit} />
      </div>
    </Panel>
  );
}

export default function RiskMonitor() {
  return (
    <div className="space-y-4" style={{ animation: "fadeIn 0.4s ease-out" }}>
      <div className="flex gap-3 flex-wrap">
        <StatusBadge label="Cloud CONNECTED" variant="active" />
        <StatusBadge label="PRISM CONNECTED" variant="active" />
        <StatusBadge label="Kraken SANDBOX" variant="warning" />
      </div>

      <div className="relative overflow-hidden rounded-lg border border-border bg-panel p-6 border-l-4 border-l-neon-green panel-glow">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-neon-green"
              style={{ filter: "drop-shadow(0 0 20px hsl(152,100%,50%))", animation: "hologram 4s infinite" }}>
              TRADING ACTIVE
            </h2>
            <p className="font-orbitron text-xs text-text-secondary tracking-[0.2em] mt-2">
              ALL RISK PARAMETERS NOMINAL
            </p>
          </div>
          <div className="relative w-16 h-16">
            <Shield size={48} className="text-neon-green/60 absolute inset-0 m-auto" />
            {[0, 0.7, 1.4].map((d) => (
              <span key={d} className="absolute inset-0 rounded-full border border-neon-green/20"
                style={{ animation: `pulseRing 2.1s ease-out ${d}s infinite` }} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {RISK_METRICS.map((m) => (
          <RiskMetricPanel key={m.label} {...m} />
        ))}
      </div>

      <Panel title="PRISM INTELLIGENCE">
        <div className="p-4 space-y-4">
          {PRISM_METRICS.map((m) => (
            <div key={m.label} className="flex items-center gap-4">
              <span className="font-mono text-[11px] text-text-secondary w-28 shrink-0">{m.label}</span>
              <div className="flex-1">
                <ProgressBar value={m.value} max={100} color={m.color} height={8} />
              </div>
              <span className="font-mono text-sm text-cyan w-14 text-right">{m.value}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
