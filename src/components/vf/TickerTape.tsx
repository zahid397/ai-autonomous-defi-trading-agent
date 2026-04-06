interface TickerItem {
  symbol: string;
  action: string;
  price?: number;
}

export function TickerTape({ items }: { items: TickerItem[] }) {
  const doubled = [...items, ...items];
  if (!items.length) return null;
  return (
    <div className="ticker-wrap" style={{ borderTop: "1px solid var(--vf-border)", borderBottom: "1px solid var(--vf-border)", padding: "8px 0", background: "var(--vf-surface)" }}>
      <div className="ticker-inner">
        {doubled.map((d, i) => (
          <span key={i} className="font-mono text-xs flex items-center gap-2.5 px-8" style={{ color: "var(--vf-text-sec)" }}>
            <span style={{ color: d.action === "BUY" ? "var(--vf-cyan)" : d.action === "SELL" ? "var(--vf-red)" : "var(--vf-amber)" }}>●</span>
            <span className="font-semibold" style={{ color: "var(--vf-text)" }}>{d.symbol}</span>
            <span style={{ color: d.action === "BUY" ? "var(--vf-cyan)" : d.action === "SELL" ? "var(--vf-red)" : "var(--vf-amber)" }}>{d.action}</span>
            {d.price && <span>${d.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>}
            <span style={{ color: "var(--vf-text-muted)" }}>|</span>
          </span>
        ))}
      </div>
    </div>
  );
}
