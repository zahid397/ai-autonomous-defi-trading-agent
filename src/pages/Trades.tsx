import { useState } from "react";
import { Panel } from "@/components/apex/Panel";
import { HexButton } from "@/components/apex/HexButton";
import { GlowButton } from "@/components/apex/GlowButton";
import { PAIRS, BASE_PRICES } from "@/config/mockData";

export default function Trades() {
  const [pair, setPair] = useState("BTC/USDT");
  const [action, setAction] = useState<"BUY" | "SELL">("BUY");
  const [size, setSize] = useState("5.0");
  const [generating, setGenerating] = useState(false);
  const [intent, setIntent] = useState<null | { signal: string; entry: number; stop: number; target: number; reason: string }>(null);
  const [executing, setExecuting] = useState(false);
  const [executed, setExecuted] = useState(false);

  const generateIntent = () => {
    setGenerating(true);
    setTimeout(() => {
      const entry = BASE_PRICES[pair];
      setIntent({
        signal: action,
        entry,
        stop: +(entry * (action === "BUY" ? 0.97 : 1.03)).toFixed(2),
        target: +(entry * (action === "BUY" ? 1.06 : 0.94)).toFixed(2),
        reason: "> PRISM momentum crossover detected. RSI oversold bounce. Volume surge confirmed._",
      });
      setGenerating(false);
    }, 800);
  };

  const executeTrade = () => {
    setExecuting(true);
    setExecuted(false);
    setTimeout(() => {
      setExecuting(false);
      setExecuted(true);
    }, 1500);
  };

  return (
    <div className="space-y-4" style={{ animation: "fadeIn 0.4s ease-out" }}>
      <div className="grid lg:grid-cols-2 gap-4">
        <Panel title="TRADE INTENT GENERATOR">
          <div className="p-4 space-y-4">
            <div className="flex gap-2 flex-wrap">
              {PAIRS.map((p) => (
                <HexButton key={p} label={p.split("/")[0]} active={pair === p} onClick={() => setPair(p)} />
              ))}
            </div>
            <GlowButton onClick={generateIntent} disabled={generating} variant="small">
              {generating ? "GENERATING..." : "▶ GENERATE INTENT"}
            </GlowButton>

            {intent && (
              <div className="border-l-[3px] border-cyan bg-card-elevated rounded-r-lg p-4 space-y-2 panel-scan relative overflow-hidden"
                style={{ animation: "slideUp 0.4s ease-out" }}>
                <span className={`inline-block px-3 py-1 rounded font-orbitron font-black text-sm ${
                  intent.signal === "BUY" ? "bg-neon-green/10 text-neon-green border border-neon-green/30" : "bg-red-alert/10 text-red-alert border border-red-alert/30"
                }`}>{intent.signal}</span>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {[["ENTRY", `$${intent.entry.toLocaleString()}`], ["STOP", `$${intent.stop.toLocaleString()}`], ["TARGET", `$${intent.target.toLocaleString()}`], ["PAIR", pair]].map(([k, v]) => (
                    <div key={k}>
                      <span className="font-orbitron text-[9px] text-text-muted tracking-[0.15em]">{k}</span>
                      <p className="font-mono text-sm text-cyan">{v}</p>
                    </div>
                  ))}
                </div>
                <p className="font-mono text-xs text-text-secondary mt-2">
                  {intent.reason}
                  <span className="inline-block w-1.5 h-3 bg-cyan ml-0.5" style={{ animation: "blinkCursor 1s infinite" }} />
                </p>
              </div>
            )}
          </div>
        </Panel>

        <Panel title="APEX EXECUTE v1.0">
          <div className="p-4 space-y-4">
            <div>
              <span className="font-orbitron text-[9px] text-text-muted tracking-[0.15em]">ACTION</span>
              <div className="flex gap-2 mt-1">
                {(["BUY", "SELL"] as const).map((a) => (
                  <button key={a} onClick={() => setAction(a)}
                    className={`flex-1 py-2 rounded-lg font-orbitron font-bold text-sm tracking-wider transition-all border ${
                      action === a
                        ? a === "BUY"
                          ? "bg-neon-green/[0.12] border-neon-green text-neon-green shadow-[0_0_20px_rgba(0,255,136,0.3)]"
                          : "bg-red-alert/[0.12] border-red-alert text-red-alert shadow-[0_0_20px_rgba(255,45,85,0.3)]"
                        : "bg-transparent border-border text-text-muted"
                    }`}>
                    {a}
                  </button>
                ))}
              </div>
            </div>

            {[["PAIR", pair], ["SIZE", size]].map(([label, val]) => (
              <div key={label}>
                <span className="font-orbitron text-[9px] text-text-muted tracking-[0.15em]">{label}</span>
                <input
                  value={val}
                  onChange={(e) => label === "SIZE" ? setSize(e.target.value) : undefined}
                  readOnly={label === "PAIR"}
                  className="w-full mt-1 px-3 py-2.5 rounded-lg bg-page border border-border text-cyan font-mono text-sm focus:border-cyan focus:outline-none transition-colors"
                  style={{ caretColor: "hsl(187,100%,50%)" }}
                />
              </div>
            ))}

            <GlowButton onClick={executeTrade} variant="execute" disabled={executing}>
              {executing ? "EXECUTING..." : executed ? "EXECUTED ✓" : "▶▶ EXECUTE TRADE"}
            </GlowButton>
          </div>
        </Panel>
      </div>
    </div>
  );
}
