import { useState, useMemo } from "react";
import { Panel } from "@/components/apex/Panel";
import { StatusBadge } from "@/components/apex/StatusBadge";
import { HexButton } from "@/components/apex/HexButton";
import { generateTrades } from "@/config/mockData";
import type { MockTrade } from "@/config/mockData";

const LIMITS = [10, 25, 50] as const;

export default function History() {
  const [limit, setLimit] = useState<number>(25);
  const trades = useMemo(() => generateTrades(50), []);
  const displayed = trades.slice(0, limit);

  return (
    <div className="space-y-4" style={{ animation: "fadeIn 0.4s ease-out" }}>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <span className="font-orbitron font-bold text-sm text-foreground tracking-wider">TRADE HISTORY LOG</span>
        <div className="flex gap-1">
          {LIMITS.map((l) => (
            <button key={l} onClick={() => setLimit(l)}
              className={`px-3 py-1 rounded text-xs font-orbitron font-bold transition-all ${
                limit === l ? "bg-cyan text-page" : "bg-transparent border border-cyan/20 text-cyan hover:bg-cyan/10"
              }`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <Panel title="TRADE LOG">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {["#", "TIME", "PAIR", "ACTION", "PRICE", "SIZE", "STATUS", "PnL", "RISK"].map((h) => (
                  <th key={h} className="px-3 py-2 text-left font-orbitron font-semibold text-[9px] text-text-muted tracking-[0.15em]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayed.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center">
                    <div className="font-mono text-sm text-text-muted">
                      <p>{"> NO TRADES RECORDED"}</p>
                      <p>{"> RUN SIMULATION TO BEGIN"}<span className="inline-block w-1.5 h-3 bg-cyan ml-0.5" style={{ animation: "blinkCursor 1s infinite" }} /></p>
                    </div>
                  </td>
                </tr>
              )}
              {displayed.map((t, i) => (
                <tr key={t.id}
                  className={`border-b border-border/30 hover:bg-cyan/[0.04] hover:border-l-2 hover:border-l-cyan transition-all ${i % 2 === 0 ? "bg-secondary" : "bg-panel"}`}
                  style={{ animation: `slideUp 0.3s ease-out ${i * 30}ms both` }}>
                  <td className="px-3 py-2 font-mono text-[10px] text-text-muted">{t.id}</td>
                  <td className="px-3 py-2 font-mono text-[10px] text-text-muted">{new Date(t.time).toLocaleTimeString()}</td>
                  <td className="px-3 py-2 font-mono text-xs text-foreground">{t.pair}</td>
                  <td className="px-3 py-2">
                    <StatusBadge label={t.action} variant={t.action === "BUY" ? "active" : "danger"} />
                  </td>
                  <td className="px-3 py-2 font-mono text-xs text-cyan">${t.price.toLocaleString()}</td>
                  <td className="px-3 py-2 font-mono text-xs text-foreground">{t.size}</td>
                  <td className="px-3 py-2">
                    <StatusBadge label={t.status} variant={t.status === "EXECUTED" ? "active" : "danger"} />
                  </td>
                  <td className={`px-3 py-2 font-mono text-xs ${t.pnl >= 0 ? "text-neon-green" : "text-red-alert"}`}>
                    {t.pnl >= 0 ? "↑" : "↓"} ${Math.abs(t.pnl).toFixed(2)}
                  </td>
                  <td className="px-3 py-2">
                    <StatusBadge label={t.risk} variant={t.risk === "LOW" ? "active" : t.risk === "MEDIUM" ? "warning" : "danger"} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
