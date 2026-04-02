import { useLivePrices, useAutoSignals, useAutoTrades, calcReputation } from "@/config/mockData";
import { useState, useEffect } from "react";
import { Shield } from "lucide-react";

export default function TSRisk() {
  const { prices } = useLivePrices();
  const { hero } = useAutoSignals(prices);
  const { trades } = useAutoTrades(prices, hero);
  const rep = calcReputation(trades);
  const [vol, setVol] = useState(24.3);
  const [riskScore, setRiskScore] = useState(31.2);
  const [liquidity, setLiquidity] = useState(78.4);

  useEffect(() => {
    const iv = setInterval(() => {
      setVol(v => +(v + (Math.random() - 0.5) * 3).toFixed(1));
      setRiskScore(v => Math.max(10, Math.min(90, +(v + (Math.random() - 0.5) * 5).toFixed(1))));
      setLiquidity(v => Math.max(50, Math.min(95, +(v + (Math.random() - 0.5) * 4).toFixed(1))));
    }, 5000);
    return () => clearInterval(iv);
  }, []);

  const exposure = Math.min(50, trades.length * 2.3 + 12).toFixed(1);
  const positions = Math.min(8, trades.filter(t => t.status === "EXECUTED").length);
  const drawdown = rep.drawdown;

  return (
    <div className="space-y-5">
      <div>
        <span className="font-orbitron text-[9px] font-bold tracking-[0.2em] px-2 py-1 rounded" style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.2)" }}>RISK ENGINE</span>
        <h1 className="font-orbitron text-xl md:text-2xl font-bold mt-3" style={{ color: "#E8F4FF" }}>Risk Monitor</h1>
      </div>

      <div className="flex flex-wrap gap-3">
        {[{ label: "Cloud", status: "CONNECTED", color: "#00FF88" }, { label: "PRISM", status: "CONNECTED", color: "#00FF88" }, { label: "Kraken", status: "SANDBOX", color: "#FFD600" }].map(s => (
          <div key={s.label} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: `${s.color}10`, border: `1px solid ${s.color}30` }}>
            <span className="w-2 h-2 rounded-full" style={{ background: s.color, animation: "pulseDot 2s infinite" }} />
            <span className="font-exo text-xs" style={{ color: "#E8F4FF" }}>{s.label}</span>
            <span className="font-orbitron text-[8px] font-bold" style={{ color: s.color }}>{s.status}</span>
          </div>
        ))}
      </div>

      <div className="rounded-lg p-6 relative overflow-hidden" style={{ background: "#0A1220", borderLeft: "4px solid #00FF88", border: "1px solid #0E2040" }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-orbitron text-2xl md:text-[32px] font-extrabold" style={{ color: "#00FF88", filter: "drop-shadow(0 0 20px #00FF88)" }}>TRADING ACTIVE</p>
            <p className="font-orbitron text-[11px] tracking-[0.2em] mt-1" style={{ color: "#7BA3CC" }}>ALL RISK PARAMETERS NOMINAL</p>
          </div>
          <div className="relative">
            <Shield size={48} style={{ color: "#00FF88", filter: "drop-shadow(0 0 10px rgba(0,255,136,0.5))" }} />
            {[0, 0.7, 1.4].map(d => (
              <div key={d} className="absolute inset-0 rounded-full" style={{ border: "1px solid rgba(0,255,136,0.15)", animation: `pulseRing 2.1s ease-out infinite ${d}s` }} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "EXPOSURE", value: exposure, max: 50, unit: "/50" },
          { label: "POSITIONS", value: positions, max: 8, unit: "/8" },
          { label: "MAX SIZE", value: 10.0, max: 15, unit: " units" },
          { label: "DRAWDOWN", value: drawdown, max: 15, unit: "%/15%" },
        ].map(m => (
          <div key={m.label} className="rounded-lg p-4" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
            <div className="flex justify-between items-start">
              <p className="font-orbitron text-[9px] tracking-wider" style={{ color: "#3A5A7A" }}>{m.label}</p>
              <span className="font-exo text-[10px]" style={{ color: "#3A5A7A" }}>{m.unit}</span>
            </div>
            <p className="font-orbitron text-3xl font-black mt-1" style={{ color: "#00E5FF" }}>{m.value}</p>
            <div className="mt-2 h-2.5 rounded-full overflow-hidden" style={{ background: "#0E2040" }}>
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(Number(m.value) / m.max) * 100}%`, background: "linear-gradient(90deg, #00E5FF, #00FF88)", boxShadow: "0 0 8px rgba(0,229,255,0.4)" }} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg p-4" style={{ background: "#080F1A", border: "1px solid #0E2040" }}>
        <p className="font-orbitron text-[10px] font-bold tracking-[0.2em] mb-4" style={{ color: "#7BA3CC" }}>PRISM INTELLIGENCE</p>
        {[
          { label: "Volatility", value: vol, max: 100, color: vol > 40 ? "#FFD600" : "#00E5FF" },
          { label: "Risk Score", value: riskScore, max: 100, color: riskScore < 40 ? "#00FF88" : riskScore < 60 ? "#FFD600" : "#FF2D55" },
          { label: "Liquidity", value: liquidity, max: 100, color: "#00E5FF" },
          { label: "Sharpe Ratio", value: rep.sharpe * 40, max: 100, color: "#7B2FFF" },
        ].map(m => (
          <div key={m.label} className="mb-3">
            <div className="flex justify-between mb-1">
              <span className="font-mono text-[11px]" style={{ color: "#7BA3CC" }}>{m.label}</span>
              <span className="font-mono text-sm font-semibold" style={{ color: m.color }}>{m.label === "Sharpe Ratio" ? rep.sharpe : m.value.toFixed(1)}</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "#0E2040" }}>
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(m.value / m.max) * 100}%`, background: m.color, boxShadow: `0 0 6px ${m.color}40` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
