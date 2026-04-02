import { useState } from "react";
import { useLivePrices, useAutoSignals, randomSignal, randomConfidence, randomRSI, PAIRS, type Pair } from "@/config/mockData";

export default function TSTrade() {
  const { prices } = useLivePrices();
  const { hero } = useAutoSignals(prices);
  const [intent, setIntent] = useState<null | { signal: string; pair: Pair; entry: number; stop: number; target: number; size: number; confidence: number; reason: string }>(null);
  const [action, setAction] = useState<"BUY" | "SELL">("BUY");
  const [pair, setPair] = useState<Pair>("BTC");
  const [size, setSize] = useState("5.0");
  const [execState, setExecState] = useState<"idle" | "executing" | "done">("idle");
  const [execResult, setExecResult] = useState<null | { slippage: string; fees: string; time: string }>(null);

  const generateIntent = () => {
    const sig = randomSignal();
    const p = prices[pair];
    const s = parseFloat(size) || 5;
    setIntent({
      signal: sig, pair, entry: p,
      stop: +(p * (sig === "BUY" ? 0.97 : 1.03)).toFixed(2),
      target: +(p * (sig === "BUY" ? 1.06 : 0.94)).toFixed(2),
      size: s, confidence: randomConfidence(),
      reason: sig === "BUY" ? "PRISM momentum crossover detected with RSI recovery from oversold zone. MACD histogram turning positive." : sig === "SELL" ? "Bearish divergence confirmed on 4H with declining volume. RSI rejection at overbought levels." : "Mixed signals across timeframes. Awaiting confirmation candle before entry.",
    });
  };

  const execute = () => {
    setExecState("executing");
    setTimeout(() => {
      setExecResult({ slippage: "0.14%", fees: (parseFloat(size) * 0.001).toFixed(4), time: `${(60 + Math.random() * 80).toFixed(0)}ms` });
      setExecState("done");
      setTimeout(() => setExecState("idle"), 3000);
    }, 800);
  };

  const actionColor = action === "BUY" ? "#00FF88" : "#FF2D55";

  return (
    <div className="space-y-5">
      <div>
        <span className="font-orbitron text-[9px] font-bold tracking-[0.2em] px-2 py-1 rounded" style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.2)" }}>TRADE TERMINAL</span>
        <h1 className="font-orbitron text-xl md:text-2xl font-bold mt-3" style={{ color: "#E8F4FF" }}>Execute Trades</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Intent */}
        <div className="rounded-lg p-5" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
          <p className="font-orbitron text-[10px] font-bold tracking-[0.2em] mb-4" style={{ color: "#7BA3CC" }}>TRADE INTENT GENERATOR</p>
          <div className="flex gap-2 flex-wrap mb-4">
            {PAIRS.map(p => (
              <button key={p} onClick={() => setPair(p)} className="px-3 py-1.5 rounded font-mono text-xs" style={{ background: pair === p ? "rgba(0,229,255,0.12)" : "#080F1A", border: `1px solid ${pair === p ? "rgba(0,229,255,0.3)" : "#0E2040"}`, color: pair === p ? "#00E5FF" : "#7BA3CC" }}>{p}</button>
            ))}
          </div>
          <button onClick={generateIntent} className="w-full py-3 rounded-lg font-orbitron text-xs font-bold tracking-wider transition-all" style={{ background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.3)", color: "#00E5FF" }}>GENERATE INTENT</button>

          {intent && (
            <div className="mt-4 rounded-lg p-4" style={{ background: "#0D1628", borderLeft: `3px solid ${intent.signal === "BUY" ? "#00FF88" : intent.signal === "SELL" ? "#FF2D55" : "#FFD600"}` }}>
              <span className="font-orbitron text-lg font-black px-3 py-1 rounded" style={{ background: `${intent.signal === "BUY" ? "#00FF88" : "#FF2D55"}15`, color: intent.signal === "BUY" ? "#00FF88" : "#FF2D55" }}>{intent.signal}</span>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[["Entry", `$${intent.entry.toLocaleString()}`], ["Stop", `$${intent.stop.toLocaleString()}`], ["Target", `$${intent.target.toLocaleString()}`], ["Size", `${intent.size}`]].map(([k, v]) => (
                  <div key={k}><p className="font-orbitron text-[8px] tracking-wider" style={{ color: "#3A5A7A" }}>{k}</p><p className="font-mono text-sm font-semibold" style={{ color: "#E8F4FF" }}>{v}</p></div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="font-orbitron text-[8px]" style={{ color: "#3A5A7A" }}>CONFIDENCE</span>
                <div className="flex-1 h-2 rounded-full" style={{ background: "#0E2040" }}><div className="h-full rounded-full" style={{ width: `${intent.confidence}%`, background: "linear-gradient(90deg, #2979FF, #00E5FF)" }} /></div>
                <span className="font-mono text-xs" style={{ color: "#00E5FF" }}>{intent.confidence}%</span>
              </div>
              <p className="font-exo text-xs italic mt-3" style={{ color: "#7BA3CC", borderLeft: "2px solid #0E2040", paddingLeft: 8 }}>{intent.reason}</p>
            </div>
          )}
        </div>

        {/* Execute */}
        <div className="rounded-lg overflow-hidden" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
          <div className="flex items-center gap-2 px-4 py-2" style={{ borderBottom: "1px solid #0E2040" }}>
            <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full" style={{ background: "#FF2D55" }} /><span className="w-3 h-3 rounded-full" style={{ background: "#FFD600" }} /><span className="w-3 h-3 rounded-full" style={{ background: "#00FF88" }} /></div>
            <span className="font-orbitron text-[10px] font-bold tracking-[0.15em]" style={{ color: "#7BA3CC" }}>APEX EXECUTE v1.0</span>
          </div>
          <div className="p-5 space-y-4">
            <div>
              <p className="font-orbitron text-[9px] tracking-wider mb-2" style={{ color: "#3A5A7A" }}>ACTION</p>
              <div className="flex gap-2">
                {(["BUY", "SELL"] as const).map(a => (
                  <button key={a} onClick={() => setAction(a)} className="flex-1 py-2.5 rounded-lg font-orbitron text-xs font-bold transition-all"
                    style={{ background: action === a ? `${a === "BUY" ? "#00FF88" : "#FF2D55"}18` : "#080F1A", border: `1px solid ${action === a ? (a === "BUY" ? "#00FF88" : "#FF2D55") : "#0E2040"}`, color: action === a ? (a === "BUY" ? "#00FF88" : "#FF2D55") : "#3A5A7A", boxShadow: action === a ? `0 0 20px ${a === "BUY" ? "rgba(0,255,136,0.2)" : "rgba(255,45,85,0.2)"}` : "none" }}>{a}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="font-orbitron text-[9px] tracking-wider mb-2" style={{ color: "#3A5A7A" }}>PAIR</p>
              <select value={pair} onChange={e => setPair(e.target.value as Pair)} className="w-full py-2.5 px-3 rounded-lg font-mono text-sm" style={{ background: "#060B14", border: "1px solid #0E2040", color: "#00E5FF", outline: "none" }}>
                {PAIRS.map(p => <option key={p} value={p}>{p}/USDT</option>)}
              </select>
            </div>
            <div>
              <p className="font-orbitron text-[9px] tracking-wider mb-2" style={{ color: "#3A5A7A" }}>SIZE</p>
              <input value={size} onChange={e => setSize(e.target.value)} className="w-full py-2.5 px-3 rounded-lg font-mono text-sm" style={{ background: "#060B14", border: "1px solid #0E2040", color: "#00E5FF", outline: "none" }} />
            </div>
            <button onClick={execute} disabled={execState === "executing"} className="w-full py-3.5 rounded-lg font-orbitron text-sm font-black tracking-wider transition-all" style={{ background: `linear-gradient(90deg, ${action === "BUY" ? "#2979FF, #00FF88" : "#FF2D55, #FF6B35"})`, color: "#060B14", boxShadow: `0 0 30px ${actionColor}40` }}>
              {execState === "executing" ? "EXECUTING..." : execState === "done" ? "✓ EXECUTED" : "EXECUTE TRADE"}
            </button>
            {execResult && execState === "done" && (
              <div className="rounded-lg p-3" style={{ background: "#0D1628", borderLeft: "3px solid #00FF88" }}>
                <p className="font-orbitron text-[9px] font-bold mb-2" style={{ color: "#00FF88" }}>✓ TRADE EXECUTED</p>
                <div className="flex gap-4">
                  {[["Slippage", execResult.slippage], ["Fees", execResult.fees], ["Time", execResult.time]].map(([k, v]) => (
                    <div key={k}><p className="font-orbitron text-[8px]" style={{ color: "#3A5A7A" }}>{k}</p><p className="font-mono text-xs" style={{ color: "#E8F4FF" }}>{v}</p></div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
