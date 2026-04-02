import { useState, useEffect, useRef } from "react";
import { PAIRS, type Pair } from "@/config/mockData";
import { useTypewriter } from "@/hooks/useTypewriter";

interface Step { text: string; color: string; delay: number; }

const makeSteps = (pair: Pair): Step[] => [
  { text: "> APEX AI PIPELINE INITIATING...", color: "#2979FF", delay: 0 },
  { text: "> FETCHING PRISM SIGNAL...", color: "#2979FF", delay: 400 },
  { text: `  [✓] ${pair}/USD BUY · 87%`, color: "#00FF88", delay: 700 },
  { text: "> GENERATING TRADE INTENT...", color: "#2979FF", delay: 1100 },
  { text: "  ENTRY: $67,420", color: "#00E5FF", delay: 1400 },
  { text: "  STOP: $65,397 | TARGET: $71,465", color: "#00E5FF", delay: 1700 },
  { text: "> RUNNING RISK ENGINE...", color: "#2979FF", delay: 2000 },
  { text: "  [✓] EXPOSURE: 18.4/50", color: "#00FF88", delay: 2300 },
  { text: "  [✓] SAFE TO PROCEED", color: "#00FF88", delay: 2600 },
  { text: "> EXECUTING ON KRAKEN...", color: "#2979FF", delay: 2900 },
  { text: "  [✓] FILLED · 94ms", color: "#00FF88", delay: 3200 },
  { text: "> EIP-712 SIGNING...", color: "#2979FF", delay: 3500 },
  { text: "  SIG: 0x2e009245f8a3...c7b1", color: "#7B2FFF", delay: 3800 },
  { text: "  ARTIFACT GRADE: A · SCORE: 94", color: "#FFD600", delay: 4100 },
  { text: "━━━ PIPELINE COMPLETE ━━━", color: "#00E5FF", delay: 4400 },
];

const RESULTS = [
  { label: "01 SIGNAL", detail: "BUY · 87% Confidence", color: "#00E5FF" },
  { label: "02 INTENT", detail: "Entry $67,420 · Size 7.4", color: "#2979FF" },
  { label: "03 RISK", detail: "SAFE · Exposure 18.4/50", color: "#00FF88" },
  { label: "04 EXEC", detail: "Filled 94ms · Slip 0.14%", color: "#7B2FFF" },
];

export default function TSSimulate() {
  const [pair, setPair] = useState<Pair>("BTC");
  const [running, setRunning] = useState(false);
  const [lines, setLines] = useState<Step[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [flash, setFlash] = useState(false);
  const hasAutoRun = useRef(false);

  const subtitle = useTypewriter("> INITIALIZING APEX TRADING AGENT...", 40);

  const run = (p: Pair) => {
    setRunning(true); setLines([]); setShowResults(false); setFlash(false);
    const steps = makeSteps(p);
    steps.forEach((s, i) => {
      setTimeout(() => {
        setLines(prev => [...prev, s]);
        if (i === steps.length - 1) {
          setTimeout(() => { setFlash(true); setTimeout(() => setFlash(false), 200); }, 100);
          setTimeout(() => { setShowResults(true); setRunning(false); }, 400);
        }
      }, s.delay);
    });
  };

  useEffect(() => {
    if (!hasAutoRun.current) { hasAutoRun.current = true; setTimeout(() => run("BTC"), 1500); }
  }, []);

  return (
    <div className="space-y-5">
      {flash && <div className="fixed inset-0 z-50 pointer-events-none" style={{ background: "rgba(0,229,255,0.04)", transition: "opacity 200ms" }} />}

      <div>
        <h1 className="font-orbitron text-2xl md:text-3xl font-black bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg, #00E5FF, #00FF88)", filter: "drop-shadow(0 0 15px rgba(0,229,255,0.3))" }}>FULL PIPELINE SIMULATION</h1>
        <p className="font-mono text-sm mt-2" style={{ color: "#7BA3CC" }}>{subtitle}<span style={{ borderRight: "2px solid #00E5FF", animation: "blinkCursor 1s infinite" }}>&nbsp;</span></p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {PAIRS.map(p => (
          <button key={p} onClick={() => setPair(p)} className="px-4 py-2 rounded-lg font-orbitron text-xs font-bold transition-all" style={{ background: pair === p ? "rgba(0,229,255,0.15)" : "#0A1220", border: `1px solid ${pair === p ? "rgba(0,229,255,0.4)" : "#0E2040"}`, color: pair === p ? "#00E5FF" : "#7BA3CC" }}>{p}</button>
        ))}
      </div>

      <button onClick={() => run(pair)} disabled={running} className="w-full py-4 rounded-lg font-orbitron text-base md:text-lg font-black tracking-wider transition-all" style={{ background: "linear-gradient(90deg, #2979FF, #00E5FF, #00FF88)", backgroundSize: "300% 100%", animation: "gradientShift 3s linear infinite", color: "#060B14", boxShadow: "0 0 30px rgba(0,229,255,0.4), 0 0 60px rgba(0,229,255,0.1)", opacity: running ? 0.7 : 1 }}>
        {running ? "RUNNING..." : "▶▶ EXECUTE FULL PIPELINE"}
      </button>

      {lines.length > 0 && (
        <div className="rounded-lg overflow-hidden" style={{ background: "#060B14", border: "1px solid #0E2040" }}>
          <div className="flex items-center gap-2 px-4 py-2" style={{ borderBottom: "1px solid #0E2040" }}>
            <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full" style={{ background: "#FF2D55" }} /><span className="w-3 h-3 rounded-full" style={{ background: "#FFD600" }} /><span className="w-3 h-3 rounded-full" style={{ background: "#00FF88" }} /></div>
            <span className="font-orbitron text-[10px] font-bold tracking-[0.15em]" style={{ color: "#7BA3CC" }}>PIPELINE OUTPUT</span>
          </div>
          <div className="p-4 space-y-1 max-h-[400px] overflow-y-auto">
            {lines.map((l, i) => (
              <div key={i} className="font-mono text-[12px] md:text-sm" style={{ color: l.color }}>{l.text}</div>
            ))}
          </div>
        </div>
      )}

      {showResults && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {RESULTS.map((r, i) => (
            <div key={r.label} className="rounded-lg p-4" style={{ background: "#0A1220", border: "1px solid #0E2040", borderLeft: `3px solid ${r.color}`, animationDelay: `${i * 200}ms` }}>
              <p className="font-orbitron text-[9px] font-bold tracking-wider" style={{ color: r.color }}>{r.label}</p>
              <p className="font-exo text-xs mt-2" style={{ color: "#E8F4FF" }}>{r.detail}</p>
            </div>
          ))}
        </div>
      )}

      {showResults && !running && (
        <button onClick={() => run(pair)} className="w-full py-3 rounded-lg font-orbitron text-sm font-bold tracking-wider" style={{ background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.3)", color: "#00E5FF" }}>▶ RUN AGAIN</button>
      )}
    </div>
  );
}
