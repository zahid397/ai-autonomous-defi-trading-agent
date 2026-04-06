import { useEffect, useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { fetchDecisions, fetchArtifacts } from "@/lib/api";
import { Copy, Check, ArrowUpRight, ArrowDownRight, FileCode, Shield } from "lucide-react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }
  return (
    <button onClick={copy} className="p-1 rounded transition-colors hover:bg-white/5">
      {copied ? <Check size={12} style={{ color: "#10B981" }} /> : <Copy size={12} style={{ color: "#6B7B8D" }} />}
    </button>
  );
}

export default function VFDecisions() {
  const { decisions, setDecisions, artifacts, setArtifacts, addLog } = useAppStore();
  const [tab, setTab] = useState<"decisions" | "artifacts">("decisions");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const [d, a] = await Promise.all([fetchDecisions(), fetchArtifacts()]);
      setDecisions(Array.isArray(d) ? d : d.decisions || []);
      setArtifacts(Array.isArray(a) ? a : a.artifacts || []);
    } catch {
      addLog("Failed to fetch decisions/artifacts", "error");
    }
  }

  const mockDecisions = decisions.length ? decisions : [
    { id: "d-001", symbol: "ETH/USD", action: "BUY", price: 3248.50, amount_usd: 500, risk: "LOW", timestamp: new Date().toISOString(), tx_hash: "0x2e009245...a8f3" },
    { id: "d-002", symbol: "BTC/USD", action: "SELL", price: 67420.00, amount_usd: 1000, risk: "MEDIUM", timestamp: new Date(Date.now() - 3600000).toISOString(), tx_hash: "0x8b3f4c21...d7e1" },
    { id: "d-003", symbol: "SOL/USD", action: "BUY", price: 148.32, amount_usd: 250, risk: "LOW", timestamp: new Date(Date.now() - 7200000).toISOString() },
  ];

  const mockArtifacts = artifacts.length ? artifacts : [
    { id: "art-001", type: "EIP-712 Proof", data: { grade: "A", score: 94, signature: "0x2e009245abcdef..." }, created_at: new Date().toISOString() },
    { id: "art-002", type: "Risk Assessment", data: { grade: "B+", score: 88, exposure: "18.4%" }, created_at: new Date(Date.now() - 1800000).toISOString() },
  ];

  return (
    <div className="space-y-5">
      {/* Tab toggle */}
      <div className="flex gap-2">
        {(["decisions", "artifacts"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className="px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all" style={{
            background: tab === t ? "rgba(6,182,212,0.12)" : "transparent",
            border: `1px solid ${tab === t ? "#06B6D440" : "#1C2333"}`,
            color: tab === t ? "#06B6D4" : "#6B7B8D",
          }}>
            {t === "decisions" ? <ArrowUpRight size={12} className="inline mr-1.5" /> : <FileCode size={12} className="inline mr-1.5" />}
            {t}
          </button>
        ))}
      </div>

      {tab === "decisions" && (
        <div className="space-y-3">
          {mockDecisions.map((d: any) => (
            <div key={d.id} className="rounded-xl p-4 animate-slide-up" style={{ background: "#0D1117", border: "1px solid #1C2333" }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {d.action === "BUY" ? <ArrowUpRight size={16} style={{ color: "#10B981" }} /> : <ArrowDownRight size={16} style={{ color: "#EF4444" }} />}
                  <span className="font-semibold text-sm">{d.symbol}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold" style={{
                    background: d.action === "BUY" ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
                    color: d.action === "BUY" ? "#10B981" : "#EF4444",
                  }}>{d.action}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Shield size={12} style={{ color: d.risk === "LOW" ? "#10B981" : d.risk === "MEDIUM" ? "#F59E0B" : "#EF4444" }} />
                  <span className="text-[10px] font-mono" style={{ color: "#6B7B8D" }}>{d.risk}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div><span style={{ color: "#6B7B8D" }}>Price:</span> <span className="font-mono">${d.price?.toLocaleString()}</span></div>
                <div><span style={{ color: "#6B7B8D" }}>Amount:</span> <span className="font-mono">${d.amount_usd}</span></div>
              </div>
              {d.tx_hash && (
                <div className="flex items-center gap-2 mt-3 pt-3" style={{ borderTop: "1px solid #1C2333" }}>
                  <span className="text-[10px]" style={{ color: "#6B7B8D" }}>TX:</span>
                  <code className="font-mono text-[10px]" style={{ color: "#8B5CF6" }}>{d.tx_hash}</code>
                  <CopyButton text={d.tx_hash} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "artifacts" && (
        <div className="space-y-3">
          {mockArtifacts.map((a: any) => (
            <div key={a.id} className="rounded-xl p-4 animate-slide-up" style={{ background: "#0D1117", border: "1px solid #1C2333" }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <FileCode size={16} style={{ color: "#8B5CF6" }} />
                  <span className="font-semibold text-sm">{a.type}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-mono text-[10px]" style={{ color: "#6B7B8D" }}>{a.id}</span>
                  <CopyButton text={a.id} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {Object.entries(a.data || {}).map(([k, v]) => (
                  <div key={k}><span style={{ color: "#6B7B8D" }}>{k}:</span> <span className="font-mono">{String(v)}</span></div>
                ))}
              </div>
              <div className="mt-3 pt-2 text-[10px] font-mono" style={{ borderTop: "1px solid #1C2333", color: "#4A5568" }}>
                {new Date(a.created_at).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
