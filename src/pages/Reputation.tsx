import { Panel } from "@/components/apex/Panel";
import { useCountUp } from "@/hooks/useCountUp";
import { useMemo } from "react";

const METRICS = [
  { label: "WIN RATE", value: 74.2, unit: "%" },
  { label: "DRAWDOWN", value: 3.2, unit: "%" },
  { label: "PROFIT FACTOR", value: 2.14, unit: "" },
  { label: "SHARPE RATIO", value: 1.84, unit: "" },
];

function RepMetric({ label, value, unit }: { label: string; value: number; unit: string }) {
  const v = useCountUp(value, 1500, value % 1 ? 2 : 0);
  return (
    <Panel title={label}>
      <div className="p-4">
        <span className="font-orbitron font-black text-3xl text-cyan">{v}{unit}</span>
      </div>
    </Panel>
  );
}

export default function Reputation() {
  const score = useCountUp(82, 2000);
  const tradeResults = useMemo(() =>
    Array.from({ length: 20 }, () => Math.random() > 0.26), []);

  return (
    <div className="space-y-4" style={{ animation: "fadeIn 0.4s ease-out" }}>
      <div className="flex flex-col items-center py-8">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-full h-full absolute">
            <defs>
              <linearGradient id="hexGrad" x1="0" y1="200" x2="200" y2="0">
                <stop offset="0%" stopColor="hsl(219,100%,58%)" />
                <stop offset="100%" stopColor="hsl(187,100%,50%)" />
              </linearGradient>
            </defs>
            <polygon points="100,10 178,55 178,145 100,190 22,145 22,55"
              fill="none" stroke="hsl(214,63%,15%)" strokeWidth="1" strokeDasharray="4 4" />
            <polygon points="100,10 178,55 178,145 100,190 22,145 22,55"
              fill="none" stroke="url(#hexGrad)" strokeWidth="2" />
          </svg>
          <svg viewBox="0 0 200 200" className="w-full h-full absolute" style={{ animation: "spin 20s linear infinite" }}>
            <circle cx="100" cy="100" r="92" fill="none" stroke="hsl(187,100%,50%)" strokeWidth="0.5" strokeDasharray="6 6" opacity="0.3" />
          </svg>
          <div className="text-center z-10">
            <span className="font-orbitron font-black text-6xl text-cyan" style={{ filter: "drop-shadow(0 0 20px hsl(187,100%,50%))" }}>
              {score}
            </span>
            <span className="font-orbitron text-xl text-text-muted">/100</span>
          </div>
        </div>
        <span className="font-orbitron font-extrabold text-lg mt-4"
          style={{ backgroundImage: "linear-gradient(90deg, hsl(187,100%,50%), hsl(152,100%,50%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          ELITE AGENT
        </span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {METRICS.map((m) => (
          <RepMetric key={m.label} {...m} />
        ))}
      </div>

      <Panel title="RECENT TRADE RESULTS" badge="20 TRADES">
        <div className="p-4 flex items-end gap-1.5 h-24">
          {tradeResults.map((win, i) => (
            <div key={i} className="flex-1 rounded-t transition-all duration-500"
              style={{
                height: `${30 + Math.random() * 70}%`,
                background: win ? "hsl(152,100%,50%)" : "hsl(349,100%,59%)",
                opacity: 0.8,
                animation: `slideUp 0.5s ease-out ${i * 30}ms both`,
              }} />
          ))}
        </div>
      </Panel>
    </div>
  );
}
