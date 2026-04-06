import { useState, useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import { Wallet, Key, Save, Check, Eye, EyeOff, Wifi, WifiOff } from "lucide-react";

export default function VFSettings() {
  const { apiKey, setApiKey } = useAppStore();
  const [localKey, setLocalKey] = useState(apiKey);
  const [saved, setSaved] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [backendStatus, setBackendStatus] = useState<"checking" | "online" | "offline">("checking");

  useEffect(() => {
    checkBackend();
  }, []);

  async function checkBackend() {
    setBackendStatus("checking");
    try {
      const res = await fetch("https://verififorge.onrender.com/api/status", { signal: AbortSignal.timeout(8000) });
      setBackendStatus(res.ok ? "online" : "offline");
    } catch {
      setBackendStatus("offline");
    }
  }

  function save() {
    setApiKey(localKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6 max-w-xl">
      {/* Vault */}
      <div className="rounded-xl p-5" style={{ background: "#0D1117", border: "1px solid #1C2333" }}>
        <div className="flex items-center gap-2 mb-4">
          <Wallet size={18} style={{ color: "#10B981" }} />
          <span className="font-semibold text-sm">Vault Balance</span>
        </div>
        <div className="font-mono text-3xl font-bold" style={{ color: "#10B981" }}>$12,847.32</div>
        <p className="text-xs mt-1" style={{ color: "#6B7B8D" }}>Simulated balance • Not real funds</p>
      </div>

      {/* API Key */}
      <div className="rounded-xl p-5" style={{ background: "#0D1117", border: "1px solid #1C2333" }}>
        <div className="flex items-center gap-2 mb-4">
          <Key size={18} style={{ color: "#06B6D4" }} />
          <span className="font-semibold text-sm">API Key</span>
        </div>
        <p className="text-xs mb-3" style={{ color: "#6B7B8D" }}>Your key is stored locally and sent as X-API-Key header with all POST requests.</p>
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              value={localKey}
              onChange={(e) => setLocalKey(e.target.value)}
              type={showKey ? "text" : "password"}
              placeholder="Enter your API key..."
              className="w-full px-4 py-3 rounded-lg text-sm font-mono outline-none pr-10"
              style={{ background: "#080B14", border: "1px solid #1C2333", color: "#E5E7EB" }}
            />
            <button onClick={() => setShowKey(!showKey)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "#6B7B8D" }}>
              {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          <button onClick={save} className="px-4 rounded-lg flex items-center gap-2 text-xs font-semibold transition-all hover:scale-[1.02] active:scale-[0.97]" style={{
            background: saved ? "rgba(16,185,129,0.15)" : "rgba(6,182,212,0.15)",
            border: `1px solid ${saved ? "#10B98140" : "#06B6D440"}`,
            color: saved ? "#10B981" : "#06B6D4",
          }}>
            {saved ? <Check size={14} /> : <Save size={14} />}
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      {/* Connection Info */}
      <div className="rounded-xl p-5" style={{ background: "#0D1117", border: "1px solid #1C2333" }}>
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#6B7B8D" }}>Backend</span>
        <code className="block font-mono text-xs mt-2" style={{ color: "#8B5CF6" }}>https://verififorge.onrender.com</code>
        <div className="flex items-center gap-2 mt-3">
          {backendStatus === "checking" ? (
            <>
              <span className="w-2 h-2 rounded-full" style={{ background: "#F59E0B", animation: "pulse-glow 1s infinite" }} />
              <span className="text-xs" style={{ color: "#F59E0B" }}>Checking...</span>
            </>
          ) : backendStatus === "online" ? (
            <>
              <Wifi size={12} style={{ color: "#10B981" }} />
              <span className="text-xs" style={{ color: "#10B981" }}>Connected</span>
            </>
          ) : (
            <>
              <WifiOff size={12} style={{ color: "#F59E0B" }} />
              <span className="text-xs" style={{ color: "#F59E0B" }}>Backend sleeping — using mock engine</span>
            </>
          )}
          <button onClick={checkBackend} className="ml-auto text-[10px] px-2 py-1 rounded transition-all hover:scale-[1.05] active:scale-[0.95]" style={{ background: "rgba(6,182,212,0.1)", border: "1px solid #1C233380", color: "#06B6D4" }}>
            Retry
          </button>
        </div>
      </div>
    </div>
  );
}
