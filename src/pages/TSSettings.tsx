import { useState } from "react";
import { Bot, Palette, Globe, Shield, Bell, Database, Zap, Settings } from "lucide-react";

const TABS = [
  { icon: Bot, label: "Agent Config" },
  { icon: Palette, label: "Appearance" },
  { icon: Globe, label: "Network" },
  { icon: Shield, label: "Security" },
  { icon: Bell, label: "Notifications" },
  { icon: Database, label: "Data" },
  { icon: Zap, label: "Performance" },
  { icon: Settings, label: "Advanced" },
];

function Toggle({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid #0E2040" }}>
      <span className="font-exo text-sm" style={{ color: "#E8F4FF" }}>{label}</span>
      <button onClick={onToggle} className="w-10 h-5 rounded-full relative transition-colors" style={{ background: on ? "rgba(0,229,255,0.3)" : "#0E2040" }}>
        <div className="w-4 h-4 rounded-full absolute top-0.5 transition-all" style={{ left: on ? 22 : 2, background: on ? "#00E5FF" : "#3A5A7A" }} />
      </button>
    </div>
  );
}

export default function TSSettings() {
  const [tab, setTab] = useState(0);
  const [saving, setSaving] = useState<"idle" | "saving" | "done">("idle");
  const [toggles, setToggles] = useState({ autoStart: true, paper: true, autoExec: false, scanLines: true, glow: true });

  const save = () => {
    setSaving("saving");
    setTimeout(() => { setSaving("done"); setTimeout(() => setSaving("idle"), 1500); }, 800);
  };

  const toggle = (key: keyof typeof toggles) => setToggles(p => ({ ...p, [key]: !p[key] }));

  return (
    <div className="space-y-5">
      <div>
        <span className="font-orbitron text-[9px] font-bold tracking-[0.2em] px-2 py-1 rounded" style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.2)" }}>CONFIGURATION</span>
        <h1 className="font-orbitron text-xl md:text-2xl font-bold mt-3" style={{ color: "#E8F4FF" }}>Settings</h1>
      </div>

      <div className="grid md:grid-cols-[200px_1fr] gap-4">
        <div className="rounded-lg overflow-hidden" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
          {TABS.map((t, i) => (
            <button key={t.label} onClick={() => setTab(i)} className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors" style={{ background: tab === i ? "rgba(0,229,255,0.08)" : "transparent", borderLeft: tab === i ? "2px solid #00E5FF" : "2px solid transparent", borderBottom: "1px solid #0E2040" }}>
              <t.icon size={16} style={{ color: tab === i ? "#00E5FF" : "#3A5A7A" }} />
              <span className="font-exo text-xs" style={{ color: tab === i ? "#E8F4FF" : "#7BA3CC" }}>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-lg p-5" style={{ background: "#0A1220", border: "1px solid #0E2040" }}>
          {tab === 0 && (
            <div className="space-y-4">
              <p className="font-orbitron text-[10px] font-bold tracking-[0.2em]" style={{ color: "#7BA3CC" }}>AGENT CONFIGURATION</p>
              <div>
                <label className="font-orbitron text-[9px] tracking-wider block mb-1" style={{ color: "#3A5A7A" }}>AGENT NAME</label>
                <input defaultValue="Astra-7" className="w-full py-2.5 px-3 rounded-lg font-mono text-sm" style={{ background: "#060B14", border: "1px solid #0E2040", color: "#00E5FF", outline: "none" }} />
              </div>
              <div>
                <label className="font-orbitron text-[9px] tracking-wider block mb-1" style={{ color: "#3A5A7A" }}>STRATEGY</label>
                <select className="w-full py-2.5 px-3 rounded-lg font-mono text-sm" style={{ background: "#060B14", border: "1px solid #0E2040", color: "#00E5FF", outline: "none" }}>
                  <option>Momentum</option><option>Mean Reversion</option><option>Breakout</option>
                </select>
              </div>
              <Toggle label="Auto-Start Agent" on={toggles.autoStart} onToggle={() => toggle("autoStart")} />
              <Toggle label="Paper Trading Mode" on={toggles.paper} onToggle={() => toggle("paper")} />
              <Toggle label="Auto-Execute Trades" on={toggles.autoExec} onToggle={() => toggle("autoExec")} />
              <div>
                <label className="font-orbitron text-[9px] tracking-wider block mb-2" style={{ color: "#3A5A7A" }}>CONFIDENCE THRESHOLD</label>
                <input type="range" min="50" max="95" defaultValue="75" className="w-full accent-cyan-400" />
                <div className="flex justify-between font-mono text-[10px]" style={{ color: "#3A5A7A" }}><span>50%</span><span>95%</span></div>
              </div>
            </div>
          )}
          {tab === 1 && (
            <div className="space-y-4">
              <p className="font-orbitron text-[10px] font-bold tracking-[0.2em]" style={{ color: "#7BA3CC" }}>APPEARANCE</p>
              <div className="grid grid-cols-3 gap-3">
                {[{ name: "Cyberpunk", bg: "#060B14", accent: "#00E5FF" }, { name: "Matrix", bg: "#020D04", accent: "#00FF88" }, { name: "Neon", bg: "#0A0014", accent: "#7B2FFF" }].map(t => (
                  <div key={t.name} className="rounded-lg p-3 cursor-pointer" style={{ background: t.bg, border: `1px solid ${t.accent}30` }}>
                    <div className="h-8 rounded mb-2" style={{ background: `${t.accent}20` }} />
                    <p className="font-orbitron text-[9px] text-center" style={{ color: t.accent }}>{t.name}</p>
                  </div>
                ))}
              </div>
              <p className="font-orbitron text-[9px] tracking-wider" style={{ color: "#3A5A7A" }}>ACCENT COLOR</p>
              <div className="flex gap-3">
                {["#00E5FF", "#00FF88", "#7B2FFF", "#FF2D55"].map(c => (
                  <div key={c} className="w-8 h-8 rounded-full cursor-pointer" style={{ background: c, boxShadow: `0 0 12px ${c}40` }} />
                ))}
              </div>
              <Toggle label="Scan Line Effects" on={toggles.scanLines} onToggle={() => toggle("scanLines")} />
              <Toggle label="Glow Effects" on={toggles.glow} onToggle={() => toggle("glow")} />
            </div>
          )}
          {tab === 2 && (
            <div className="space-y-4">
              <p className="font-orbitron text-[10px] font-bold tracking-[0.2em]" style={{ color: "#7BA3CC" }}>NETWORK</p>
              <div className="flex flex-col gap-3">
                {[{ label: "Cloud API", status: "CONNECTED", color: "#00FF88" }, { label: "PRISM Gateway", status: "CONNECTED", color: "#00FF88" }, { label: "Kraken WS", status: "SANDBOX", color: "#FFD600" }].map(s => (
                  <div key={s.label} className="flex items-center justify-between py-2">
                    <span className="font-exo text-sm" style={{ color: "#E8F4FF" }}>{s.label}</span>
                    <span className="font-orbitron text-[9px] font-bold px-2 py-1 rounded" style={{ background: `${s.color}15`, color: s.color }}>{s.status}</span>
                  </div>
                ))}
              </div>
              <div>
                <label className="font-orbitron text-[9px] tracking-wider block mb-1" style={{ color: "#3A5A7A" }}>BACKEND URL</label>
                <input defaultValue="https://api.apex.ai/v1" className="w-full py-2.5 px-3 rounded-lg font-mono text-sm" style={{ background: "#060B14", border: "1px solid #0E2040", color: "#7BA3CC", outline: "none" }} />
              </div>
              <div className="rounded-lg p-3" style={{ background: "#0D1628", borderLeft: "3px solid #FFD600" }}>
                <p className="font-exo text-xs" style={{ color: "#FFD600" }}>⚠ Simulator Mode — No Backend Connected</p>
              </div>
            </div>
          )}
          {tab > 2 && (
            <div className="flex items-center justify-center py-16">
              <p className="font-mono text-sm" style={{ color: "#3A5A7A" }}>&gt; SECTION COMING SOON<span style={{ borderRight: "2px solid #00E5FF", animation: "blinkCursor 1s infinite" }}>&nbsp;</span></p>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={save} className="px-6 py-3 rounded-lg font-orbitron text-xs font-bold tracking-wider transition-all" style={{ background: saving === "done" ? "rgba(0,255,136,0.15)" : "linear-gradient(90deg, #2979FF, #00E5FF)", color: saving === "done" ? "#00FF88" : "#060B14", boxShadow: "0 0 20px rgba(0,229,255,0.3)" }}>
          {saving === "saving" ? "SAVING..." : saving === "done" ? "✓ SAVED" : "SAVE CHANGES"}
        </button>
      </div>
    </div>
  );
}
