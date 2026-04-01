import { useState, useEffect, useCallback } from "react";
import { Panel } from "@/components/apex/Panel";
import { GlowButton } from "@/components/apex/GlowButton";
import { HexButton } from "@/components/apex/HexButton";
import { TerminalText } from "@/components/apex/TerminalText";
import { StatusBadge } from "@/components/apex/StatusBadge";
import { PAIRS, PIPELINE_STEPS } from "@/config/mockData";
import { useTypewriter } from "@/hooks/useTypewriter";

export default function Simulate() {
  const [pair, setPair] = useState("BTC/USDT");
  const [running, setRunning] = useState(false);
  const [complete, setComplete] = useState(false);
  const { displayed: subtitle } = useTypewriter("> INITIALIZING APEX TRADING AGENT...", 40);

  const launch = useCallback(() => {
    setRunning(true);
    setComplete(false);
  }, []);

  const onComplete = useCallback(() => {
    setComplete(true);
    setRunning(false);
  }, []);

  // Auto-run on mount
  useEffect(() => {
    const t = setTimeout(launch, 1500);
    return () => clearTimeout(t);
  }, [launch]);

  return (
    <div className="space-y-4" style={{ animation: "fadeIn 0.4s ease-out" }}>
      <div>
        <h1 className="font-orbitron font-black text-2xl md:text-3xl"
          style={{ backgroundImage: "linear-gradient(90deg, hsl(187,100%,50%), hsl(152,100%,50%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", filter: "drop-shadow(0 0 10px hsl(187,100%,50%))" }}>
          FULL PIPELINE SIMULATION
        </h1>
        <p className="font-mono text-sm text-text-secondary mt-1">
          {subtitle}<span className="inline-block w-1.5 h-3 bg-cyan ml-0.5" style={{ animation: "blinkCursor 1s infinite" }} />
        </p>
      </div>

      {/* Symbol selector */}
      <div className="flex gap-2 flex-wrap">
        {PAIRS.map((p) => (
          <HexButton key={p} label={p.split("/")[0]} active={pair === p} onClick={() => setPair(p)} />
        ))}
      </div>

      {/* Launch button */}
      {!running && (
        <GlowButton onClick={launch} variant="execute">
          ▶▶ {complete ? "RUN AGAIN" : "EXECUTE FULL PIPELINE"}
        </GlowButton>
      )}

      {/* Terminal */}
      {(running || complete) && (
        <Panel title="EXECUTION TERMINAL">
          <div className="p-5 bg-page rounded-b-lg min-h-[300px]">
            <TerminalText steps={PIPELINE_STEPS} running={running} onComplete={onComplete} />
          </div>
        </Panel>
      )}

      {/* Results */}
      {complete && (
        <div style={{ animation: "slideUp 0.5s ease-out" }}>
          <div className="flex gap-3 flex-wrap mb-3">
            <span className="font-orbitron font-bold text-sm text-foreground">{pair}</span>
            <StatusBadge label="BUY" variant="active" />
            <StatusBadge label="EXECUTED" variant="active" />
            <span className="font-mono text-sm text-cyan">94ms</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { title: "SIGNAL", color: "border-l-cyan", items: [["Signal", "BUY"], ["Confidence", "87%"], ["RSI", "42.3"]] },
              { title: "INTENT", color: "border-l-electric-blue", items: [["Entry", "$67,420"], ["Stop", "$65,397"], ["Target", "$71,465"]] },
              { title: "RISK", color: "border-l-neon-green", items: [["Status", "SAFE"], ["Exposure", "18.4/50"], ["Drawdown", "OK"]] },
              { title: "EXECUTION", color: "border-l-purple", items: [["Slippage", "0.14%"], ["Fees", "0.007"], ["Time", "94ms"]] },
            ].map((panel) => (
              <Panel key={panel.title} title={panel.title}>
                <div className={`p-3 border-l-[3px] ${panel.color} space-y-1.5`}>
                  {panel.items.map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="font-mono text-[10px] text-text-muted">{k}</span>
                      <span className="font-mono text-xs text-cyan">{v}</span>
                    </div>
                  ))}
                </div>
              </Panel>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
