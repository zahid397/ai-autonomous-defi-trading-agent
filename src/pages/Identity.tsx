import { Panel } from "@/components/apex/Panel";
import { ApexLogo } from "@/components/brand/ApexLogo";
import { StatusBadge } from "@/components/apex/StatusBadge";
import { Copy } from "lucide-react";
import { useState } from "react";

const ADDRESS = "0xApexAgent001D7e4F2c8A9b3E5f1C6d8A0b2E4F6A8BFABC";

const REGISTRIES = [
  { name: "ERC-8004 Registry", status: "REGISTERED", metric: "Agent #1247" },
  { name: "PRISM Network", status: "VERIFIED", metric: "Score: 94" },
  { name: "Reputation DAO", status: "ACTIVE", metric: "Rank: 12" },
];

const ARTIFACTS = [
  { txn: "TXN-17748A3F...", grade: "A", score: 94, time: "2m ago" },
  { txn: "TXN-16B92E1C...", grade: "A", score: 91, time: "18m ago" },
  { txn: "TXN-15DA7F04...", grade: "B+", score: 87, time: "1h ago" },
  { txn: "TXN-14C83D9E...", grade: "A", score: 93, time: "3h ago" },
];

export default function AgentIdentity() {
  const [copied, setCopied] = useState(false);

  const copyAddr = () => {
    navigator.clipboard.writeText(ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4" style={{ animation: "fadeIn 0.4s ease-out" }}>
      <div className="max-w-lg mx-auto rounded-xl p-8 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, hsl(214,50%,8%), hsl(216,50%,10%))",
          boxShadow: "0 0 0 1px rgba(0,229,255,0.3), 0 0 30px rgba(0,229,255,0.1), inset 0 0 30px rgba(0,229,255,0.03)",
        }}>
        <div className="flex justify-center mb-4">
          <ApexLogo size={80} />
        </div>
        <h2 className="font-orbitron font-black text-2xl text-foreground">APEX AI</h2>
        <div className="mt-4 flex items-center justify-center gap-2 bg-page border border-border rounded-lg px-4 py-2.5 mx-auto max-w-sm">
          <span className="font-mono text-[13px] text-cyan truncate">{ADDRESS}</span>
          <button onClick={copyAddr} className="text-text-muted hover:text-cyan transition-colors shrink-0">
            <Copy size={14} />
          </button>
        </div>
        {copied && <span className="text-neon-green text-xs font-mono mt-1 block">Copied!</span>}
        <p className="font-orbitron text-[11px] text-text-secondary tracking-[0.2em] mt-3">
          BASE L2 · CHAIN 8453
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        {REGISTRIES.map((r) => (
          <Panel key={r.name} title={r.name}>
            <div className="p-4 space-y-2">
              <StatusBadge label={r.status} />
              <p className="font-orbitron font-bold text-lg text-cyan">{r.metric}</p>
              <span className="inline-block px-2 py-0.5 rounded text-[9px] font-orbitron font-semibold text-neon-green"
                style={{ background: "rgba(0,255,136,0.1)", border: "1px solid rgba(0,255,136,0.25)" }}>
                ON-CHAIN
              </span>
            </div>
          </Panel>
        ))}
      </div>

      <Panel title="VALIDATION ARTIFACTS">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {["TXN", "GRADE", "SCORE", "TIME"].map((h) => (
                  <th key={h} className="px-4 py-2 text-left font-orbitron font-semibold text-[9px] text-text-muted tracking-[0.15em]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ARTIFACTS.map((a, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-cyan/[0.04]">
                  <td className="px-4 py-2.5 font-mono text-xs text-foreground">{a.txn}</td>
                  <td className="px-4 py-2.5"><span className="font-orbitron font-bold text-xs text-neon-green">{a.grade}</span></td>
                  <td className="px-4 py-2.5 font-mono text-xs text-cyan">{a.score}</td>
                  <td className="px-4 py-2.5 font-mono text-[10px] text-text-muted">{a.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
