import { useLivePrices, useAutoSignals, useAutoTrades, calcReputation } from "@/config/mockData";
import { useCountUp } from "@/hooks/useCountUp";
import { useEffect, useState, useMemo } from "react";

export default function TSReputation() {
  const { prices } = useLivePrices();
  const { hero } = useAutoSignals(prices);
  const { trades } = useAutoTrades(prices, hero);
  const rep = calcReputation(trades);
  const animScore = useCountUp(rep.score || 82);
  const score = Math.round(animScore);

  const r = 90; const c = 2 * Math.PI * r;
  const offset = c - (c * score / 100);

  const tradeBars = useMemo(() => Array.from({ length: 20 }, (_, i) => ({ id: i, win: Math.random() > 0.35, pnl: +((Math.random() - 0.35) * 200).toFixed(2) })), []);

  return (
    <div className="space-y-5">
      <div>
        <span className="font-orbitron text-[9px] font-bold tracking-[0.2em] px-2 py-1 rounded" style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.2)" }}>REPUTATION</span>
        <h1 className="font-orbitron text-xl md:text-2xl font-bold mt-3" style={{ color: "#E8F4FF" }}>Agent Reputation</h1>
      </div>

      <div className="flex flex-col items-center py-8">
        <div className="relative">
          <svg width="220" height="220" viewBox="0 0 220 220">
            <circle cx="110" cy="110" r={r} fill="none" stroke="#0E2040" strokeWidth="8" strokeDasharray="4 4" />
            <circle cx="110" cy="110" r={r} fill="none" stroke="url(#scoreGrad)" strokeWidth="8" strokeLinecap="round"
              strokeDasharray={c} strokeDashoffset={offset}
              transform="rotate(-90 110 110)"
              style={{ transition: "stroke-dashoffset 1.5s ease-out" }} />
            <defs><linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#00E5FF" /><stop offset="100%" stopColor="#00FF88" /></linearGradient></defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-orbitron text-5xl font-black" style={{ color: "#00E5FF", filter: "drop-shadow(0 0 15px rgba(0,229,255,0.5))" }}>{score}</span>
            <span className="font-orbitron text-sm" style={{ color: "#3A5A7A" }}>/100</span>
          </div>
          <div className="absolute inset-0 rounded-full" style={{ border: "1px dashed rgba(0,229,255,0.2)", animation: "spinSlow 20s linear infinite" }} />
        </div>
        <p className="font-orbitron text-lg font-extrabold mt-4 bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg, #00E5FF, #00FF88)" }}>ELITE AGENT</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "WIN RATE", value: `${rep.winRate}%` },
          { label: "DRAWDOWN", value: `${rep.drawdown}%` },
          { label: "PROFIT FACTOR", value: `${rep.profitFactor}` },
          { label: "SHARPE RATIO", value: `${rep.sharpe}` },
        ].map(m => (
          <div key={m.label} className="rounded-lg p-4" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
            <p className="font-orbitron text-[9px] tracking-wider" style={{ color: "#3A5A7A" }}>{m.label}</p>
            <p className="font-mono text-2xl font-bold mt-1" style={{ color: "#E8F4FF" }}>{m.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg p-4" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
        <p className="font-orbitron text-[10px] font-bold tracking-[0.2em] mb-4" style={{ color: "#7BA3CC" }}>TRADE PERFORMANCE (LAST 20)</p>
        <div className="flex items-end gap-1.5 h-32">
          {tradeBars.map((b, i) => (
            <div key={b.id} className="flex-1 rounded-t transition-all cursor-pointer group relative" style={{
              height: `${30 + Math.random() * 70}%`,
              background: b.win ? "#00FF88" : "#FF2D55",
              opacity: 0.7,
              animationDelay: `${i * 30}ms`,
            }}>
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block whitespace-nowrap px-2 py-1 rounded text-[10px] font-mono z-10" style={{ background: "#0D1628", border: "1px solid #0E2040", color: "#E8F4FF" }}>
                {b.win ? "+" : ""}{b.pnl}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
