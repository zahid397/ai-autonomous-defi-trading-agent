import { useLivePrices, useAutoSignals, useAutoTrades } from "@/config/mockData";
import { useState } from "react";
import { Download, Filter } from "lucide-react";

export default function TSHistory() {
  const { prices } = useLivePrices();
  const { hero } = useAutoSignals(prices);
  const { trades } = useAutoTrades(prices, hero);
  const [limit, setLimit] = useState(10);

  const visible = trades.slice(0, limit);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <span className="font-orbitron text-[9px] font-bold tracking-[0.2em] px-2 py-1 rounded" style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.2)" }}>TRADE LOG</span>
          <h1 className="font-orbitron text-xl md:text-2xl font-bold mt-3" style={{ color: "#E8F4FF" }}>Trade History</h1>
        </div>
        <div className="flex gap-2">
          <button className="p-2 rounded-lg" style={{ background: "#0A1220", border: "1px solid #0E2040", color: "#00E5FF" }}><Filter size={16} /></button>
          <button className="p-2 rounded-lg" style={{ background: "#0A1220", border: "1px solid #0E2040", color: "#00E5FF" }}><Download size={16} /></button>
        </div>
      </div>

      <div className="flex gap-2">
        {[5, 10, 20, 50].map(n => (
          <button key={n} onClick={() => setLimit(n)} className="px-3 py-1.5 rounded font-orbitron text-[10px] font-bold transition-all" style={{ background: limit === n ? "rgba(0,229,255,0.15)" : "#0A1220", color: limit === n ? "#060B14" : "#7BA3CC", border: `1px solid ${limit === n ? "#00E5FF" : "#0E2040"}`, ...(limit === n ? { background: "#00E5FF" } : {}) }}>{n}</button>
        ))}
      </div>

      <div className="rounded-lg overflow-hidden" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
        {visible.length === 0 ? (
          <div className="p-8 text-center">
            <p className="font-mono text-sm" style={{ color: "#7BA3CC" }}>&gt; NO TRADES RECORDED<span style={{ borderRight: "2px solid #00E5FF", animation: "blinkCursor 1s infinite", paddingLeft: 2 }}>&nbsp;</span></p>
            <p className="font-mono text-xs mt-1" style={{ color: "#3A5A7A" }}>&gt; RUN SIMULATION TO BEGIN</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr style={{ borderBottom: "1px solid #0E2040" }}>
                  {["#", "TIME", "PAIR", "ACTION", "PRICE", "SIZE", "STATUS", "FEES", "RISK"].map(h => (
                    <th key={h} className="px-3 py-2.5 text-left font-orbitron text-[9px] tracking-wider" style={{ color: "#3A5A7A" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((t, i) => (
                  <tr key={t.id} className="transition-colors" style={{ background: i % 2 === 0 ? "#080F1A" : "#0A1220", borderBottom: "1px solid #0E2040" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,229,255,0.04)"; e.currentTarget.style.borderLeft = "2px solid #00E5FF"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = i % 2 === 0 ? "#080F1A" : "#0A1220"; e.currentTarget.style.borderLeft = "none"; }}>
                    <td className="px-3 py-2.5 font-mono" style={{ color: "#3A5A7A" }}>{i + 1}</td>
                    <td className="px-3 py-2.5 font-mono" style={{ color: "#7BA3CC" }}>{t.time}</td>
                    <td className="px-3 py-2.5 font-mono" style={{ color: "#E8F4FF" }}>{t.pair}</td>
                    <td className="px-3 py-2.5"><span className="font-orbitron text-[9px] font-bold px-2 py-0.5 rounded" style={{ background: `${t.action === "BUY" ? "#00FF88" : "#FF2D55"}15`, color: t.action === "BUY" ? "#00FF88" : "#FF2D55" }}>{t.action}</span></td>
                    <td className="px-3 py-2.5 font-mono" style={{ color: "#00E5FF" }}>${t.price > 100 ? t.price.toLocaleString() : t.price.toFixed(4)}</td>
                    <td className="px-3 py-2.5 font-mono" style={{ color: "#E8F4FF" }}>{t.size}</td>
                    <td className="px-3 py-2.5"><span className="font-orbitron text-[8px] font-bold px-2 py-0.5 rounded" style={{ background: t.status === "EXECUTED" ? "rgba(0,255,136,0.1)" : "rgba(255,45,85,0.1)", color: t.status === "EXECUTED" ? "#00FF88" : "#FF2D55" }}>{t.status}</span></td>
                    <td className="px-3 py-2.5 font-mono" style={{ color: "#7BA3CC" }}>{t.fees}</td>
                    <td className="px-3 py-2.5"><span className="font-orbitron text-[8px] font-bold" style={{ color: t.risk === "LOW" ? "#00FF88" : t.risk === "MED" ? "#FFD600" : "#FF2D55" }}>{t.risk}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
