import { useLivePrices, useAutoSignals, PAIRS, type Pair } from "@/config/mockData";
import { useState } from "react";

const SIGNAL_COLORS: Record<string, string> = { BUY: "#00FF88", SELL: "#FF2D55", HOLD: "#FFD600" };

export default function TSSignals() {
  const { prices, changes } = useLivePrices();
  const { signals, hero } = useAutoSignals(prices);
  const [activePair, setActivePair] = useState<Pair>("BTC");

  const sigColor = hero ? SIGNAL_COLORS[hero.signal] : "#00E5FF";
  const rsiLabel = (hero?.rsi ?? 50) < 40 ? "OVERSOLD" : (hero?.rsi ?? 50) > 65 ? "OVERBOUGHT" : "NEUTRAL";
  const macdLabel = (hero?.macd ?? 0) > 0 ? "BULLISH" : "BEARISH";

  return (
    <div className="space-y-5">
      <div>
        <span className="font-orbitron text-[9px] font-bold tracking-[0.2em] px-2 py-1 rounded" style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.2)" }}>LIVE SIGNALS</span>
        <h1 className="font-orbitron text-xl md:text-2xl font-bold mt-3" style={{ color: "#E8F4FF" }}>Signal Intelligence</h1>
      </div>

      <div className="flex gap-2 flex-wrap">
        {PAIRS.map(p => (
          <button key={p} onClick={() => setActivePair(p)}
            className="px-4 py-2 rounded-lg font-mono text-xs transition-all"
            style={{
              background: activePair === p ? "rgba(0,229,255,0.12)" : "#0A1220",
              border: `1px solid ${activePair === p ? "rgba(0,229,255,0.4)" : "#0E2040"}`,
              color: activePair === p ? "#00E5FF" : "#7BA3CC",
              boxShadow: activePair === p ? "0 0 12px rgba(0,229,255,0.15)" : "none",
            }}>
            <div>{p}/USDT</div>
            <div className="font-semibold" style={{ color: "#E8F4FF" }}>${prices[p] > 100 ? prices[p].toLocaleString("en", { minimumFractionDigits: 2 }) : prices[p].toFixed(4)}</div>
            <div style={{ color: changes[p] >= 0 ? "#00FF88" : "#FF2D55" }}>{changes[p] >= 0 ? "+" : ""}{changes[p]}%</div>
          </button>
        ))}
      </div>

      {hero && (
        <div className="rounded-lg p-6 md:p-8 relative overflow-hidden" style={{ background: "#0A1220", border: `1px solid ${sigColor}35` }}>
          <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at center, ${sigColor}08, transparent 70%)` }} />
          <div className="relative flex flex-col md:flex-row items-center gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-orbitron text-[9px] font-bold tracking-[0.2em] px-2 py-1 rounded" style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.2)" }}>AI DECISION ENGINE</span>
                <span className="font-orbitron text-[9px] font-bold px-2 py-1 rounded" style={{ background: `${sigColor}15`, color: sigColor, border: `1px solid ${sigColor}30` }}>ANALYZING</span>
              </div>
              <div className="font-orbitron font-black text-6xl md:text-[80px] leading-none" style={{ color: sigColor, filter: `drop-shadow(0 0 30px ${sigColor})`, animation: "glowPulse 2.4s infinite" }}>
                {hero.signal}
              </div>
              <p className="font-orbitron text-sm mt-2" style={{ color: "#7BA3CC" }}>{hero.pair}/USDT</p>
              <p className="font-mono text-lg font-bold" style={{ color: "#00E5FF" }}>${hero.price > 100 ? hero.price.toLocaleString("en", { minimumFractionDigits: 2 }) : hero.price.toFixed(4)}</p>
            </div>
            <div className="flex-1 w-full max-w-sm">
              <p className="font-orbitron text-[9px] tracking-wider mb-1" style={{ color: "#3A5A7A" }}>CONFIDENCE</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-3 rounded-full overflow-hidden" style={{ background: "#0E2040" }}>
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${hero.confidence}%`, background: `linear-gradient(90deg, #2979FF, #00E5FF)`, boxShadow: "0 0 10px rgba(0,229,255,0.4)" }} />
                </div>
                <span className="font-mono text-lg font-bold" style={{ color: "#00E5FF" }}>{hero.confidence}%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { label: "RSI", value: hero?.rsi?.toFixed(1) ?? "—", sub: rsiLabel, color: (hero?.rsi ?? 50) < 40 ? "#00FF88" : (hero?.rsi ?? 50) > 65 ? "#FF2D55" : "#FFD600" },
          { label: "MACD", value: hero?.macd?.toFixed(1) ?? "—", sub: macdLabel, color: (hero?.macd ?? 0) > 0 ? "#00FF88" : "#FF2D55" },
          { label: "TREND", value: hero?.signal === "BUY" ? "BULLISH" : hero?.signal === "SELL" ? "BEARISH" : "NEUTRAL", sub: "DIRECTION", color: sigColor },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className="rounded-lg p-4" style={{ background: "#0D1628", border: `1px solid ${color}30` }}>
            <p className="font-orbitron text-[9px] tracking-wider" style={{ color: "#3A5A7A" }}>{label}</p>
            <p className="font-mono text-2xl font-bold mt-1" style={{ color }}>{value}</p>
            <p className="font-orbitron text-[8px] mt-1" style={{ color: "#7BA3CC" }}>{sub}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg overflow-hidden" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
        <div className="px-4 py-3" style={{ borderBottom: "1px solid #0E2040" }}>
          <span className="font-orbitron text-[10px] font-bold tracking-[0.2em]" style={{ color: "#7BA3CC" }}>LIVE SIGNAL FEED</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid #0E2040" }}>
                {["PAIR", "SIGNAL", "CONF", "PRICE", "CHANGE", "SOURCE", "TIME"].map(h => (
                  <th key={h} className="px-3 py-2 text-left font-orbitron text-[9px] tracking-wider" style={{ color: "#3A5A7A" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {signals.map((s, i) => (
                <tr key={s.id} style={{ background: i % 2 === 0 ? "#080F1A" : "#0A1220", borderBottom: "1px solid #0E2040", animation: i === 0 ? "glowPulse 1s" : undefined }}>
                  <td className="px-3 py-2 font-mono" style={{ color: "#E8F4FF" }}>{s.pair}</td>
                  <td className="px-3 py-2">
                    <span className="font-orbitron text-[9px] font-bold px-2 py-0.5 rounded" style={{ background: `${SIGNAL_COLORS[s.signal]}15`, color: SIGNAL_COLORS[s.signal], border: `1px solid ${SIGNAL_COLORS[s.signal]}30` }}>{s.signal}</span>
                  </td>
                  <td className="px-3 py-2 font-mono" style={{ color: "#00E5FF" }}>{s.confidence}%</td>
                  <td className="px-3 py-2 font-mono" style={{ color: "#E8F4FF" }}>${s.price > 100 ? s.price.toLocaleString() : s.price.toFixed(4)}</td>
                  <td className="px-3 py-2 font-mono" style={{ color: s.change >= 0 ? "#00FF88" : "#FF2D55" }}>{s.change >= 0 ? "+" : ""}{s.change}%</td>
                  <td className="px-3 py-2 font-exo" style={{ color: "#7BA3CC" }}>{s.source}</td>
                  <td className="px-3 py-2 font-mono" style={{ color: "#3A5A7A" }}>{s.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
