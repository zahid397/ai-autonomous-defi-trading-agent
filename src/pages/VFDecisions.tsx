import { useEffect, useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { fetchDecisions, fetchArtifacts, triggerTrade } from "@/lib/api";
import { ArrowUpRight, ArrowDownRight, FileCode, Shield, Zap, Loader2, Search, ChevronDown, ChevronUp, ExternalLink, Download } from "lucide-react";
import { CopyButton } from "@/components/vf/CopyButton";
import { StatusPill } from "@/components/vf/StatusPill";

const SYMBOLS = ["ETH/USD", "BTC/USD", "SOL/USD", "AVAX/USD", "MATIC/USD"];

export default function VFDecisions() {
  const { decisions, setDecisions, artifacts, setArtifacts, addLog } = useAppStore();
  const [tab, setTab] = useState<"decisions" | "artifacts">("decisions");
  const [tradeSymbol, setTradeSymbol] = useState("ETH/USD");
  const [tradeAction, setTradeAction] = useState<"BUY" | "SELL">("BUY");
  const [tradeAmount, setTradeAmount] = useState("100");
  const [executing, setExecuting] = useState(false);
  const [tradeResult, setTradeResult] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterAction, setFilterAction] = useState<string | null>(null);
  const [expandedArtifact, setExpandedArtifact] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => { load(); }, []);

  async function load() {
    const [d, a] = await Promise.all([fetchDecisions(), fetchArtifacts()]);
    setDecisions(Array.isArray(d) ? d : d?.decisions || []);
    setArtifacts(Array.isArray(a) ? a : a?.artifacts || []);
    setLastUpdated(new Date());
  }

  async function handleTriggerTrade() {
    const amt = parseFloat(tradeAmount);
    if (!amt || amt <= 0) return;
    setExecuting(true);
    setTradeResult(null);
    const data = await triggerTrade(tradeSymbol, tradeAction, amt);
    setTradeResult(data);
    addLog(`✅ Trade executed: ${tradeAction} ${tradeSymbol} $${amt}`, "success");
    setExecuting(false);
    load();
  }

  const displayDecisions = (decisions.length ? decisions : []).filter((d: any) => {
    if (searchTerm && !d.symbol?.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (filterAction && d.action !== filterAction) return false;
    return true;
  });

  const displayArtifacts = artifacts.length ? artifacts : [];

  return (
    <div className="space-y-5">
      {/* Trigger Trade Panel */}
      <div className="vf-card p-5 fade-up">
        <div className="flex items-center gap-2 mb-4">
          <Zap size={16} style={{ color: "var(--vf-amber)" }} />
          <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--vf-text-muted)" }}>Trigger Trade</span>
        </div>
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[120px]">
            <label className="block text-[10px] uppercase tracking-wider mb-1.5" style={{ color: "var(--vf-text-muted)" }}>Symbol</label>
            <select value={tradeSymbol} onChange={(e) => setTradeSymbol(e.target.value)} className="w-full px-3 py-2.5 rounded-lg text-sm font-mono outline-none appearance-none" style={{ background: "var(--vf-bg)", border: "1px solid var(--vf-border)", color: "var(--vf-text)" }}>
              {SYMBOLS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider mb-1.5" style={{ color: "var(--vf-text-muted)" }}>Action</label>
            <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid var(--vf-border)" }}>
              {(["BUY", "SELL"] as const).map((a) => (
                <button key={a} onClick={() => setTradeAction(a)} className="px-4 py-2.5 text-xs font-bold transition-all" style={{
                  background: tradeAction === a ? (a === "BUY" ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)") : "var(--vf-bg)",
                  color: tradeAction === a ? (a === "BUY" ? "var(--vf-green)" : "var(--vf-red)") : "var(--vf-text-muted)",
                }}>{a}</button>
              ))}
            </div>
          </div>
          <div className="flex-1 min-w-[100px]">
            <label className="block text-[10px] uppercase tracking-wider mb-1.5" style={{ color: "var(--vf-text-muted)" }}>Amount (USD)</label>
            <input type="number" value={tradeAmount} onChange={(e) => setTradeAmount(e.target.value)} placeholder="100" className="w-full px-3 py-2.5 rounded-lg text-sm font-mono outline-none" style={{ background: "var(--vf-bg)", border: "1px solid var(--vf-border)", color: "var(--vf-text)" }} />
          </div>
          <button onClick={handleTriggerTrade} disabled={executing} className="btn-primary flex items-center gap-2 py-2.5">
            {executing ? <Loader2 size={14} className="animate-spin" /> : <Zap size={14} />}
            {executing ? "Executing..." : "Execute Trade"}
          </button>
        </div>
        {tradeResult && (
          <div className="mt-3 rounded-lg p-3 text-xs font-mono fade-up" style={{ background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.2)", color: "var(--vf-green)" }}>
            {tradeResult.mode === "simulated" ? "⚡ Simulated: " : "✅ "}
            {tradeResult.action} {tradeResult.symbol} — ${tradeResult.amount_usd} @ ${tradeResult.price?.toLocaleString()}
            {tradeResult.tx_hash && <span style={{ color: "var(--vf-purple)" }}> TX: {tradeResult.tx_hash}</span>}
          </div>
        )}
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2">
          {(["decisions", "artifacts"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`pill ${tab === t ? "pill-cyan" : ""} cursor-pointer transition-all`} style={tab !== t ? { background: "transparent", border: "1px solid var(--vf-border)", color: "var(--vf-text-sec)" } : {}}>
              {t === "decisions" ? <ArrowUpRight size={12} /> : <FileCode size={12} />}
              {t} {tab === "decisions" && t === "decisions" && <span className="text-[9px] ml-1 opacity-60">({displayDecisions.length})</span>}
            </button>
          ))}
        </div>

        {tab === "decisions" && (
          <div className="flex items-center gap-2 ml-auto flex-wrap">
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: "var(--vf-text-muted)" }} />
              <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search..." className="pl-7 pr-3 py-1.5 rounded-lg text-xs font-mono outline-none" style={{ background: "var(--vf-card)", border: "1px solid var(--vf-border)", color: "var(--vf-text)", width: 140 }} />
            </div>
            {["BUY", "SELL", "HOLD"].map(a => (
              <button key={a} onClick={() => setFilterAction(filterAction === a ? null : a)} className={`pill cursor-pointer text-[10px] ${filterAction === a ? (a === "BUY" ? "pill-cyan" : a === "SELL" ? "pill-red" : "pill-amber") : ""}`} style={filterAction !== a ? { background: "transparent", border: "1px solid var(--vf-border)", color: "var(--vf-text-muted)" } : {}}>
                {a}
              </button>
            ))}
          </div>
        )}

        {lastUpdated && (
          <span className="text-[9px] font-mono" style={{ color: "var(--vf-text-muted)" }}>
            Updated {lastUpdated.toLocaleTimeString()}
          </span>
        )}
      </div>

      {tab === "decisions" && (
        <div className="space-y-3">
          {displayDecisions.length === 0 && (
            <div className="vf-card p-8 text-center fade-up">
              <p className="text-sm" style={{ color: "var(--vf-text-muted)" }}>No decisions match your filter</p>
            </div>
          )}
          {displayDecisions.map((d: any, idx: number) => (
            <div key={d.id} className="vf-card p-4 fade-up" style={{ animationDelay: `${idx * 0.05}s` }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {d.action === "BUY" ? <ArrowUpRight size={16} style={{ color: "var(--vf-green)" }} /> : d.action === "SELL" ? <ArrowDownRight size={16} style={{ color: "var(--vf-red)" }} /> : <Shield size={16} style={{ color: "var(--vf-amber)" }} />}
                  <span className="font-semibold text-sm">{d.symbol}</span>
                  <StatusPill status={d.action} />
                </div>
                <div className="flex items-center gap-2">
                  <StatusPill status={d.risk || "LOW"} />
                  {d.risk_score !== undefined && (
                    <span className="font-mono text-[10px]" style={{ color: "var(--vf-text-muted)" }}>Risk: {d.risk_score}</span>
                  )}
                </div>
              </div>
              {d.reason && (
                <p className="text-xs mb-3" style={{ color: "var(--vf-text-sec)", lineHeight: 1.5 }}>{d.reason}</p>
              )}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div><span style={{ color: "var(--vf-text-muted)" }}>Price:</span> <span className="font-mono">${d.price?.toLocaleString()}</span></div>
                <div><span style={{ color: "var(--vf-text-muted)" }}>Amount:</span> <span className="font-mono">${d.amount_usd}</span></div>
                {d.momentum !== undefined && <div><span style={{ color: "var(--vf-text-muted)" }}>Momentum:</span> <span className="font-mono" style={{ color: d.momentum > 0 ? "var(--vf-green)" : "var(--vf-red)" }}>{d.momentum > 0 ? "+" : ""}{d.momentum}</span></div>}
                <div><span style={{ color: "var(--vf-text-muted)" }}>Time:</span> <span className="font-mono">{new Date(d.timestamp).toLocaleTimeString()}</span></div>
              </div>
              {d.tx_hash && (
                <div className="flex items-center gap-2 mt-3 pt-3" style={{ borderTop: "1px solid var(--vf-border)" }}>
                  <span className="text-[10px]" style={{ color: "var(--vf-text-muted)" }}>TX:</span>
                  <code className="font-mono text-[10px]" style={{ color: "var(--vf-purple)" }}>{d.tx_hash}</code>
                  <CopyButton text={d.tx_hash} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "artifacts" && (
        <div className="space-y-3">
          {displayArtifacts.length === 0 && (
            <div className="vf-card p-8 text-center fade-up">
              <p className="text-sm" style={{ color: "var(--vf-text-muted)" }}>No artifacts available</p>
            </div>
          )}
          {displayArtifacts.map((a: any, idx: number) => {
            const expanded = expandedArtifact === a.id;
            return (
              <div
                key={a.id}
                onClick={() => setExpandedArtifact(expanded ? null : a.id)}
                className={`vf-card p-4 cursor-pointer fade-up ${expanded ? "card-expanding" : ""}`}
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FileCode size={16} style={{ color: "var(--vf-purple)" }} />
                    <span className="font-semibold text-sm">{a.type}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px]" style={{ color: "var(--vf-text-muted)" }}>{a.id}</span>
                    {expanded ? <ChevronUp size={14} style={{ color: "var(--vf-text-muted)" }} /> : <ChevronDown size={14} style={{ color: "var(--vf-text-muted)" }} />}
                  </div>
                </div>

                {/* Basic data */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {a.data && Object.entries(a.data).map(([k, v]) => (
                    <div key={k}><span style={{ color: "var(--vf-text-muted)" }}>{k}:</span> <span className="font-mono">{String(v)}</span></div>
                  ))}
                </div>

                {/* Expanded detail */}
                {expanded && (
                  <div className="mt-4 pt-4 space-y-3 fade-up" style={{ borderTop: "1px solid var(--vf-border)" }}>
                    {a.tx_hash && (
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase" style={{ color: "var(--vf-text-muted)" }}>TX Hash:</span>
                        <code className="font-mono text-[10px]" style={{ color: "var(--vf-cyan)" }}>{a.tx_hash}</code>
                        <CopyButton text={a.tx_hash} />
                      </div>
                    )}
                    {a.validation_hash && (
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase" style={{ color: "var(--vf-text-muted)" }}>Validation:</span>
                        <code className="font-mono text-[10px]" style={{ color: "var(--vf-green)" }}>{a.validation_hash}</code>
                        <CopyButton text={a.validation_hash} />
                      </div>
                    )}
                    {a.raw_data && (
                      <div>
                        <span className="text-[10px] uppercase block mb-1" style={{ color: "var(--vf-text-muted)" }}>Raw Data:</span>
                        <pre className="font-mono text-[10px] p-3 rounded-lg overflow-x-auto" style={{ background: "var(--vf-bg)", border: "1px solid var(--vf-border)", color: "var(--vf-text-sec)" }}>
                          {JSON.stringify(a.raw_data, null, 2)}
                        </pre>
                      </div>
                    )}
                    <div className="flex gap-2 pt-2">
                      {a.tx_hash && (
                        <button onClick={(e) => { e.stopPropagation(); window.open(`https://sepolia.basescan.org/tx/${a.tx_hash}`, "_blank"); }} className="btn-ghost flex items-center gap-1.5 text-[10px]">
                          <ExternalLink size={10} /> Verify On-Chain
                        </button>
                      )}
                      <button onClick={(e) => { e.stopPropagation(); const blob = new Blob([JSON.stringify(a, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = `artifact-${a.id}.json`; link.click(); }} className="btn-ghost flex items-center gap-1.5 text-[10px]">
                        <Download size={10} /> Download JSON
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-3 pt-2 text-[10px] font-mono" style={{ borderTop: "1px solid var(--vf-border)", color: "var(--vf-text-muted)" }}>
                  {new Date(a.created_at).toLocaleString()}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
