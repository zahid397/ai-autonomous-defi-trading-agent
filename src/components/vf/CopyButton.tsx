import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
      className="font-mono text-[11px] px-1.5 py-0.5 rounded transition-colors"
      style={{ background: "none", border: "none", color: copied ? "var(--vf-green)" : "var(--vf-text-muted)", cursor: "pointer" }}
    >
      {copied ? "✓" : "⎘"}
    </button>
  );
}
