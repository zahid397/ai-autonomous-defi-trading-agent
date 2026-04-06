import { useState, useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import { Wallet, Key, Save, Check, Eye, EyeOff, Wifi, WifiOff, Shield, Zap, AlertTriangle, Sliders, Palette } from "lucide-react";
import { VFMetricCard } from "@/components/vf/VFMetricCard";
import { LiveDot } from "@/components/vf/LiveDot";
import { StatusPill } from "@/components/vf/StatusPill";
import { triggerTrade } from "@/lib/api";

const THEME_SWATCHES = [
  { name: "Cyan", color: "#06B6D4" },
  { name: "Purple", color: "#8B5CF6" },
  { name: "Emerald", color: "#10B981" },
  { name: "Amber", color: "#F59E0B" },
];

export default function VFSettings() {
  const { apiKey, setApiKey, addLog, status } = useAppStore();
  const [localKey, setLocalKey] = useState(apiKey);
  const [saved, setSaved] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [backendStatus, setBackendStatus] = useState<"checking" | "online" | "offline">("checking");
  const [autonomousMode, setAutonomousMode] = useState(false);
  const [hfMode, setHfMode] = useState(false);
  const [riskThreshold, setRiskThreshold] = useState(65);
  const [accentColor, setAccentColor] = useState("#06B6D4");
  const [confirmModal, setConfirmModal] = useState<{ action: "BUY" | "SELL" } | null>(null);
  const [forcing, setForcing] = useState(false);

  useEffect(() => { checkBackend(); }, []);

  async function checkBackend() {
    setBackendStatus("checking");
    try {
      const res = await fetch("https://verififorge.onrender.com/api/status", { signal: AbortSignal.timeout(6000) });
      setBackendStatus(res.ok ? "online" : "offline");
    } catch {
      setBackendStatus("offline");
    }
  }

  function save() {
    setApiKey(localKey);
    setSaved(true);
    addLog("🔑 API Key saved successfully", "success");
    setTimeout(() => setSaved(false), 2000);
  }

  async function forceAction(action: "BUY" | "SELL") {
    setForcing(true);
    try {
      await triggerTrade("ETH/USD", action, 100);
      addLog(`⚡ Force ${action} executed on ETH/USD`, "success");
    } catch {
      addLog(`❌ Force ${action} failed`, "error");
    }
    setForcing(false);
    setConfirmModal(null);
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Agent Identity */}
      <div className="vf-card-glow p-5 fade-up">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Shield size={18} style={{ color: "var(--vf-cyan)" }} />
            <span className="font-semibold text-sm">Agent Identity</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <VFMetricCard label="Reputation" value={status?.reputation ?? 91} sub="/100" color="var(--vf-cyan)" />
            <VFMetricCard label="Total Trades" value={status?.total_trades ?? 127} color="var(--vf-green)" />
            <VFMetricCard label="Win Rate" value={`${status?.win_rate ?? 68.4}%`} color="var(--vf-purple)" />
          </div>
          <p className="font-mono text-xs mt-3" style={{ color: "var(--vf-text-sec)" }}>
            Address: <span style={{ color: "var(--vf-purple)" }}>{status?.agent_address ? `${status.agent_address.slice(0,6)}…${status.agent_address.slice(-4)}` : "0x742d…C7B"}</span>
          </p>
        </div>
      </div>

      {/* Agent Controls */}
      <div className="vf-card p-5 fade-up-2">
        <div className="flex items-center gap-2 mb-4">
          <Sliders size={18} style={{ color: "var(--vf-amber)" }} />
          <span className="font-semibold text-sm">Agent Controls</span>
        </div>
        <div className="space-y-5">
          {/* Toggle: Autonomous */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Autonomous Execution</p>
              <p className="text-xs" style={{ color: "var(--vf-text-sec)" }}>Allow agent to execute trades without manual approval</p>
            </div>
            <button onClick={() => { setAutonomousMode(!autonomousMode); addLog(autonomousMode ? "🔒 Autonomous mode disabled" : "🤖 Autonomous mode enabled", autonomousMode ? "warn" : "success"); }} className="w-12 h-6 rounded-full transition-all relative" style={{ background: autonomousMode ? "rgba(16,185,129,0.3)" : "var(--vf-border)" }}>
              <span className="absolute top-0.5 w-5 h-5 rounded-full transition-all" style={{ background: autonomousMode ? "var(--vf-green)" : "var(--vf-text-muted)", left: autonomousMode ? 26 : 2, boxShadow: autonomousMode ? "0 0 8px var(--vf-green)" : "none" }} />
            </button>
          </div>

          {/* Toggle: HF Mode */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">High-Frequency Mode</p>
              <p className="text-xs" style={{ color: "var(--vf-text-sec)" }}>Execute at 1-second intervals (increased risk)</p>
            </div>
            <button onClick={() => { setHfMode(!hfMode); addLog(hfMode ? "📉 HF mode disabled" : "⚡ HF mode activated", hfMode ? "info" : "warn"); }} className="w-12 h-6 rounded-full transition-all relative" style={{ background: hfMode ? "rgba(245,158,11,0.3)" : "var(--vf-border)" }}>
              <span className="absolute top-0.5 w-5 h-5 rounded-full transition-all" style={{ background: hfMode ? "var(--vf-amber)" : "var(--vf-text-muted)", left: hfMode ? 26 : 2, boxShadow: hfMode ? "0 0 8px var(--vf-amber)" : "none" }} />
            </button>
          </div>

          {/* HF Warning */}
          {hfMode && (
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs fade-in-scale" style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", color: "var(--vf-red)" }}>
              <AlertTriangle size={14} /> HF mode increases PnL volatility by ~3x. Monitor closely.
            </div>
          )}

          {/* Slider: Risk */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold">Risk Threshold</p>
              <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ color: riskThreshold > 80 ? "var(--vf-red)" : riskThreshold > 50 ? "var(--vf-amber)" : "var(--vf-green)", background: riskThreshold > 80 ? "rgba(239,68,68,0.1)" : riskThreshold > 50 ? "rgba(245,158,11,0.1)" : "rgba(16,185,129,0.1)" }}>{riskThreshold}</span>
            </div>
            <input type="range" min={0} max={100} value={riskThreshold} onChange={(e) => setRiskThreshold(Number(e.target.value))} className="w-full h-1.5 rounded-full appearance-none cursor-pointer" style={{ background: `linear-gradient(to right, var(--vf-green) 0%, var(--vf-amber) 50%, var(--vf-red) 100%)` }} />
            <div className="flex justify-between text-[9px] mt-1" style={{ color: "var(--vf-text-muted)" }}>
              <span>Conservative</span><span>Moderate</span><span>Aggressive</span>
            </div>
          </div>

          {/* Force Actions */}
          <div className="flex gap-3 pt-2">
            <button onClick={() => setConfirmModal({ action: "BUY" })} className="btn-ghost flex items-center gap-2 hover-glow" style={{ color: "var(--vf-green)", borderColor: "rgba(16,185,129,0.25)" }}>
              <Zap size={14} /> Force BUY
            </button>
            <button onClick={() => setConfirmModal({ action: "SELL" })} className="btn-ghost flex items-center gap-2 hover-glow" style={{ color: "var(--vf-red)", borderColor: "rgba(239,68,68,0.25)" }}>
              <Zap size={14} /> Force SELL
            </button>
          </div>
        </div>
      </div>

      {/* Vault */}
      <div className="vf-card p-5 fade-up-3 hover-lift">
        <div className="flex items-center gap-2 mb-4">
          <Wallet size={18} style={{ color: "var(--vf-green)" }} />
          <span className="font-semibold text-sm">Vault Balance</span>
        </div>
        <div className="font-mono text-3xl font-bold" style={{ color: "var(--vf-green)" }}>$12,847.32</div>
        <p className="text-xs mt-1" style={{ color: "var(--vf-text-sec)" }}>Simulated balance • Not real funds</p>
      </div>

      {/* API Key */}
      <div className="vf-card p-5 fade-up-3">
        <div className="flex items-center gap-2 mb-4">
          <Key size={18} style={{ color: "var(--vf-cyan)" }} />
          <span className="font-semibold text-sm">API Key</span>
        </div>
        <p className="text-xs mb-3" style={{ color: "var(--vf-text-sec)" }}>Stored locally. Sent as X-API-Key header.</p>
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input value={localKey} onChange={(e) => setLocalKey(e.target.value)} type={showKey ? "text" : "password"} placeholder="Enter your API key..." className="w-full px-4 py-3 rounded-lg text-sm font-mono outline-none pr-10" style={{ background: "var(--vf-bg)", border: "1px solid var(--vf-border)", color: "var(--vf-text)" }} />
            <button onClick={() => setShowKey(!showKey)} className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:text-white" style={{ color: "var(--vf-text-muted)" }}>
              {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          <button onClick={save} className="btn-primary flex items-center gap-2">
            {saved ? <Check size={14} /> : <Save size={14} />}
            {saved ? "Saved!" : "Save"}
          </button>
        </div>
      </div>

      {/* Theme Swatches */}
      <div className="vf-card p-5 fade-up-4">
        <div className="flex items-center gap-2 mb-3">
          <Palette size={14} style={{ color: "var(--vf-text-muted)" }} />
          <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--vf-text-muted)" }}>Accent Color</span>
        </div>
        <div className="flex gap-3">
          {THEME_SWATCHES.map((s) => (
            <button key={s.name} onClick={() => { setAccentColor(s.color); document.documentElement.style.setProperty("--vf-cyan", s.color); document.documentElement.style.setProperty("--vf-cyan-glow", `${s.color}26`); addLog(`🎨 Theme: ${s.name}`, "info"); }} className="flex flex-col items-center gap-1.5 group">
              <div className="w-9 h-9 rounded-full transition-all group-hover:scale-110" style={{ background: s.color, border: accentColor === s.color ? "2px solid var(--vf-text)" : "2px solid transparent", boxShadow: accentColor === s.color ? `0 0 16px ${s.color}50` : "none" }} />
              <span className="text-[9px] font-semibold" style={{ color: accentColor === s.color ? "var(--vf-text)" : "var(--vf-text-muted)" }}>{s.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Backend */}
      <div className="vf-card p-5 fade-up-5">
        <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--vf-text-muted)" }}>Backend Connection</span>
        <code className="block font-mono text-xs mt-2" style={{ color: "var(--vf-purple)" }}>https://verififorge.onrender.com</code>
        <div className="flex items-center gap-2 mt-3">
          {backendStatus === "checking" ? (
            <>
              <LiveDot color="var(--vf-amber)" />
              <span className="text-xs" style={{ color: "var(--vf-amber)" }}>Checking...</span>
            </>
          ) : backendStatus === "online" ? (
            <>
              <Wifi size={12} style={{ color: "var(--vf-green)" }} />
              <StatusPill status="ONLINE" />
            </>
          ) : (
            <>
              <WifiOff size={12} style={{ color: "var(--vf-amber)" }} />
              <StatusPill status="FALLBACK" />
              <span className="text-[10px]" style={{ color: "var(--vf-text-muted)" }}>Using mock engine</span>
            </>
          )}
          <button onClick={checkBackend} className="ml-auto btn-ghost text-[10px] py-1">Retry</button>
        </div>
      </div>

      {/* Confirm Modal */}
      {confirmModal && (
        <div className="modal-backdrop" onClick={() => !forcing && setConfirmModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-3">Confirm Force {confirmModal.action}</h3>
            <p className="text-sm mb-4" style={{ color: "var(--vf-text-sec)" }}>
              This will immediately execute a {confirmModal.action} order for ETH/USD ($100).
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmModal(null)} disabled={forcing} className="btn-ghost flex-1">Cancel</button>
              <button onClick={() => forceAction(confirmModal.action)} disabled={forcing} className="btn-primary flex-1 flex items-center justify-center gap-2" style={{ color: confirmModal.action === "BUY" ? "var(--vf-green)" : "var(--vf-red)", borderColor: confirmModal.action === "BUY" ? "var(--vf-green)" : "var(--vf-red)" }}>
                {forcing ? "Executing..." : `Force ${confirmModal.action}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
