import { useState, useEffect, useMemo } from "react";
import { Panel } from "@/components/apex/Panel";
import { HexButton } from "@/components/apex/HexButton";
import { StatusBadge } from "@/components/apex/StatusBadge";
import { Sparkline } from "@/components/apex/Sparkline";
import { PAIRS, BASE_PRICES, generateSignals, generatePriceHistory, randomWalk } from "@/config/mockData";
import type { MockSignal } from "@/config/mockData";

export default function Signals() {
  const [selected, setSelected] = useState("BTC/USDT");
  const [signals, setSignals] = useState<MockSignal[]>(() => generateSignals(15));
  const hero = signals[0];
  const sparklines = useMemo(() =>
    Object.fromEntries(PAIRS.map((p) => [p, generatePriceHistory(BASE_PRICES[p], 20)])), []);

  useEffect(() => {
    const id = setInterval(() => {
      setSignals((prev) => {
        const sig: MockSignal = {
          id: prev.length + 1,
          pair: PAIRS[Math.floor(Math.random() * PAIRS.length)],
          signal: (["BUY", "SELL", "HOLD"] as const)[Math.floor(Math.random() * 3)],
          confidence: +(60 + Math.random() * 35).toFixed(1),
          price: +randomWalk(BASE_PRICES[PAIRS[0]]).toFixed(2),
          change: +((Math.random() - 0.4) * 8).toFixed(2),
          source: "PRISM",
          time: new Date().toISOString(),
          rsi: +(20 + Math.random() * 60).toFixed(1),
          macd: +((Math.random() - 0.5) * 300).toFixed(1),
        };
        return [sig, ...prev.slice(0, 19)];
      });
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const signalColor = hero?.signal === "BUY" ? "text-neon-green" : hero?.signal === "SELL" ? "text-red-alert" : "text-gold";
  const signalGlow = hero?.signal === "BUY"
    ? "drop-shadow(0 0 30px hsl(152,100%,50%))"
    : hero?.signal === "SELL" ? "drop-shadow(0 0 30px hsl(349,100%,59%))" : "drop-shadow(0 0 30px hsl(50,100%,50%))";

  return (
    <div className="space-y-4" style={{ animation: "fadeIn 0.4s ease-out" }}>
      <div className="flex gap-2 flex-wrap">
        {PAIRS.map((pair) => (
          <button key={pair} onClick={() => setSelected(pair)}
            className={`flex flex-col gap-1 p-3 rounded-lg border transition-all ${
              selected === pair ? "border-cyan/40 bg-cyan/[0.06] shadow-[0_0_12px_rgba(0,229,255,0.15)]" : "border-border bg-panel hover:border-cyan/20"
            }`}>
            <span className="font-orbitron font-bold text-xs text-foreground">{pair.split("/")[0]}</span>
            <span className="font-mono text-sm text-cyan">${BASE_PRICES[pair].toLocaleString()}</span>
            <Sparkline data={sparklines[pair]} width={60} height={20} />
          </button>
        ))}
      </div>

      <Panel title="LIVE SIGNAL" badge={hero?.pair}>
        <div className="flex flex-col md:flex-row items-center gap-6 p-6">
          <div className="text-center md:text-left" style={{ animation: "hologram 4s infinite" }}>
            <span className={`font-orbitron font-black text-6xl md:text-7xl ${signalColor}`} style={{ filter: signalGlow }}>
              {hero?.signal}
            </span>
            <p className="font-orbitron text-lg text-text-secondary mt-2">{hero?.pair}</p>
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <p className="font-orbitron text-[10px] text-text-muted tracking-[0.15em] mb-1">CONFIDENCE</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan to-neon-green transition-all duration-500"
                    style={{ width: `${hero?.confidence}%` }} />
                </div>
                <span className="font-mono text-lg text-cyan font-bold">{hero?.confidence}%</span>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {[`RSI: ${hero?.rsi}`, `MACD: ${hero?.macd > 0 ? "+" : ""}${hero?.macd}`, hero?.signal === "BUY" ? "BULLISH" : hero?.signal === "SELL" ? "BEARISH" : "NEUTRAL"].map((pill) => (
                <span key={pill} className="px-3 py-1 rounded border border-cyan/20 bg-page font-orbitron font-semibold text-[10px] text-cyan">
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      <Panel title="LIVE SIGNAL FEED">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {["PAIR", "SIGNAL", "CONF", "PRICE", "CHANGE", "SOURCE", "TIME"].map((h) => (
                  <th key={h} className="px-3 py-2 text-left font-orbitron font-semibold text-[9px] text-text-muted tracking-[0.15em]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {signals.map((s, i) => (
                <tr key={s.id} className={`border-b border-border/50 ${i % 2 === 0 ? "bg-secondary" : "bg-panel"} hover:bg-cyan/[0.04]`}
                  style={i === 0 ? { animation: "slideUp 0.5s ease-out" } : undefined}>
                  <td className="px-3 py-2 font-mono text-xs text-foreground">{s.pair}</td>
                  <td className="px-3 py-2">
                    <StatusBadge label={s.signal} variant={s.signal === "BUY" ? "active" : s.signal === "SELL" ? "danger" : "warning"} />
                  </td>
                  <td className="px-3 py-2 font-mono text-xs text-cyan">{s.confidence}%</td>
                  <td className="px-3 py-2 font-mono text-xs text-cyan">${s.price.toLocaleString()}</td>
                  <td className={`px-3 py-2 font-mono text-xs ${s.change >= 0 ? "text-neon-green" : "text-red-alert"}`}>
                    {s.change >= 0 ? "+" : ""}{s.change}%
                  </td>
                  <td className="px-3 py-2 font-mono text-xs text-text-secondary">{s.source}</td>
                  <td className="px-3 py-2 font-mono text-[10px] text-text-muted">{new Date(s.time).toLocaleTimeString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
