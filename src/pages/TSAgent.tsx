import { useState, useEffect, useMemo } from "react";
import { useLivePrices, useAutoSignals, useAutoTrades, calcReputation, generateChartData, PAIRS, type Pair } from "@/config/mockData";

const SIGNAL_COLORS: Record<string, string> = { BUY: "#00FF88", SELL: "#FF2D55", HOLD: "#FFD600" };
const REASONS: Record<string, string> = {
  BUY: "MACD crossover detected with RSI recovery from oversold zone. Momentum indicators aligned bullish across 1H/4H timeframes.",
  SELL: "Bearish divergence confirmed on 4H with declining volume. RSI rejection at overbought levels suggests reversal.",
  HOLD: "Mixed signals across timeframes. Awaiting confirmation candle before entry. Risk/reward insufficient.",
};

export default function TSAgent() {
  const { prices, changes } = useLivePrices();
  const { signals, hero } = useAutoSignals(prices);
  const { trades } = useAutoTrades(prices, hero);
  const rep = calcReputation(trades);
  const [activePair, setActivePair] = useState<Pair>("BTC");
  const [chartRange, setChartRange] = useState<"1H" | "4H" | "1D">("1H");
  const [execState, setExecState] = useState<"idle" | "executing" | "done">("idle");

  const chartData = useMemo(() => generateChartData(chartRange === "1H" ? 60 : chartRange === "4H" ? 48 : 30, prices[activePair]), [chartRange, activePair]);
  const sigColor = hero ? SIGNAL_COLORS[hero.signal] : "#00E5FF";

  const min = Math.min(...chartData); const max = Math.max(...chartData);
  const range = max - min || 1;
  const w = 500; const h = 160;
  const points = chartData.map((v, i) => `${(i / (chartData.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  const areaPoints = points + ` ${w},${h} 0,${h}`;

  const execute = () => {
    setExecState("executing");
    setTimeout(() => { setExecState("done"); setTimeout(() => setExecState("idle"), 2000); }, 800);
  };

  const agents = [
    { name: "Astra-7", eff: 98, strategy: "Momentum" },
    { name: "Nexus-9", eff: 96, strategy: "Mean Reversion" },
    { name: "Kai-1", eff: 95, strategy: "Breakout" },
  ];

  return (
    <div className="space-y-5">
      <div>
        <span className="font-orbitron text-[9px] font-bold tracking-[0.2em] px-2 py-1 rounded" style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.2)" }}>AI DECISION ENGINE</span>
        <h1 className="font-orbitron text-xl md:text-2xl font-bold mt-3" style={{ color: "#E8F4FF" }}>Agent Signal Center</h1>
      </div>

      <div className="flex gap-2 flex-wrap">
        {PAIRS.map(p => (
          <button key={p} onClick={() => setActivePair(p)} className="px-3 py-2 rounded-lg font-mono text-xs" style={{ background: activePair === p ? "rgba(0,229,255,0.12)" : "#0A1220", border: `1px solid ${activePair === p ? "rgba(0,229,255,0.4)" : "#0E2040"}`, color: activePair === p ? "#00E5FF" : "#7BA3CC" }}>
            <div>{p}/USDT</div>
            <div className="font-semibold" style={{ color: "#E8F4FF" }}>${prices[p] > 100 ? prices[p].toLocaleString("en", { minimumFractionDigits: 2 }) : prices[p].toFixed(4)}</div>
          </button>
        ))}
      </div>

      {hero && (
        <div className="rounded-lg p-5 relative overflow-hidden" style={{ background: "#0A1220", border: `1px solid ${sigColor}35` }}>
          <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 30% 50%, ${sigColor}06, transparent 60%)` }} />
          <div className="relative flex flex-col md:flex-row gap-6">
            <div>
              <div className="font-orbitron font-black text-5xl md:text-7xl" style={{ color: sigColor, filter: `drop-shadow(0 0 25px ${sigColor})`, animation: "hologram 4s infinite" }}>{hero.signal}</div>
              <p className="font-mono text-lg font-bold mt-1" style={{ color: "#00E5FF" }}>{hero.pair}/USDT · ${hero.price > 100 ? hero.price.toLocaleString() : hero.price.toFixed(4)}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="font-orbitron text-[8px]" style={{ color: "#3A5A7A" }}>CONF</span>
                <div className="w-32 h-2 rounded-full" style={{ background: "#0E2040" }}><div className="h-full rounded-full transition-all duration-500" style={{ width: `${hero.confidence}%`, background: "linear-gradient(90deg, #2979FF, #00E5FF)" }} /></div>
                <span className="font-mono text-xs font-bold" style={{ color: "#00E5FF" }}>{hero.confidence}%</span>
              </div>
            </div>
            <div className="flex gap-3">
              {[{ l: "RSI", v: hero.rsi.toFixed(1) }, { l: "MACD", v: hero.macd.toFixed(1) }].map(({ l, v }) => (
                <div key={l} className="rounded-lg px-3 py-2" style={{ background: "#0D1628", border: "1px solid #0E204080" }}>
                  <p className="font-orbitron text-[8px]" style={{ color: "#3A5A7A" }}>{l}</p>
                  <p className="font-mono text-lg font-bold" style={{ color: "#00E5FF" }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="rounded-lg p-4" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
        <div className="flex items-center justify-between mb-3">
          <span className="font-orbitron text-[10px] font-bold tracking-[0.2em]" style={{ color: "#7BA3CC" }}>PRICE CHART</span>
          <div className="flex gap-1">
            {(["1H", "4H", "1D"] as const).map(r => (
              <button key={r} onClick={() => setChartRange(r)} className="px-2 py-1 rounded font-orbitron text-[9px] font-bold" style={{ background: chartRange === r ? "rgba(0,229,255,0.15)" : "transparent", color: chartRange === r ? "#00E5FF" : "#3A5A7A", border: `1px solid ${chartRange === r ? "rgba(0,229,255,0.3)" : "transparent"}` }}>{r}</button>
            ))}
          </div>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: 180 }}>
          <defs><linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00E5FF" stopOpacity="0.15" /><stop offset="100%" stopColor="#00E5FF" stopOpacity="0" /></linearGradient></defs>
          <polygon points={areaPoints} fill="url(#areaFill)" />
          <polyline points={points} fill="none" stroke="#00E5FF" strokeWidth="2" />
          <circle cx={(chartData.length - 1) / (chartData.length - 1) * w} cy={h - ((chartData[chartData.length - 1] - min) / range) * h} r="4" fill="#00E5FF" style={{ filter: "drop-shadow(0 0 6px #00E5FF)" }} />
        </svg>
      </div>

      {hero && (
        <div className="rounded-lg p-4" style={{ background: "#0D1628", borderLeft: `3px solid ${sigColor}`, border: "1px solid #0E2040" }}>
          <p className="font-orbitron text-[10px] font-bold tracking-[0.2em] mb-2" style={{ color: "#7BA3CC" }}>AI REASONING</p>
          <p className="font-exo text-sm" style={{ color: "#E8F4FF" }}>{REASONS[hero.signal]}</p>
          <div className="flex gap-2 mt-3">
            {["MOMENTUM", "RSI", "MACD", "VOLUME"].map(t => (
              <span key={t} className="font-orbitron text-[8px] px-2 py-1 rounded" style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.2)" }}>{t}</span>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-lg overflow-hidden" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
        <div className="px-4 py-3" style={{ borderBottom: "1px solid #0E2040" }}>
          <span className="font-orbitron text-[10px] font-bold tracking-[0.2em]" style={{ color: "#7BA3CC" }}>ACTIVE AGENTS</span>
        </div>
        {agents.map(a => (
          <div key={a.name} className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid #0E2040" }}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center font-orbitron text-[10px] font-bold" style={{ background: "rgba(0,229,255,0.1)", border: "1px solid rgba(0,229,255,0.3)", color: "#00E5FF" }}>{a.name[0]}</div>
              <div>
                <p className="font-orbitron text-xs font-bold" style={{ color: "#E8F4FF" }}>{a.name}</p>
                <p className="font-exo text-[10px]" style={{ color: "#7BA3CC" }}>{a.strategy}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-orbitron text-[8px] font-bold px-2 py-0.5 rounded" style={{ background: "rgba(0,255,136,0.1)", border: "1px solid rgba(0,255,136,0.3)", color: "#00FF88" }}>ACTIVE</span>
              <span className="font-mono text-sm font-bold" style={{ color: "#00E5FF" }}>{a.eff}%</span>
            </div>
          </div>
        ))}
      </div>

      <button onClick={execute} className="w-full py-4 rounded-lg font-orbitron text-sm font-black tracking-wider transition-all" style={{ background: hero ? `linear-gradient(90deg, ${sigColor === "#00FF88" ? "#2979FF, #00FF88" : sigColor === "#FF2D55" ? "#FF2D55, #FF6B35" : "#FFD600, #FF9500"})` : "linear-gradient(90deg, #2979FF, #00E5FF)", color: "#060B14", boxShadow: `0 0 30px ${sigColor}40` }}>
        {execState === "executing" ? "EXECUTING..." : execState === "done" ? "✓ EXECUTED" : `EXECUTE ${hero?.signal || "SIGNAL"}`}
      </button>
    </div>
  );
}
