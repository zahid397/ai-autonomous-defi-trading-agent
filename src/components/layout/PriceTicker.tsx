import { useTicker } from "@/hooks/useLiveData";

export function PriceTicker() {
  const items = useTicker();

  const renderItems = () =>
    items.map((item, i) => (
      <span key={i} className="inline-flex items-center gap-2 whitespace-nowrap">
        <span className="font-mono text-[11px] text-text-muted">{item.pair}</span>
        <span className="font-mono text-[11px] font-semibold text-foreground">${item.price.toLocaleString()}</span>
        <span className={`font-mono text-[11px] font-semibold ${item.change >= 0 ? "text-neon-green" : "text-red-alert"}`}>
          {item.change >= 0 ? "+" : ""}{item.change}%
        </span>
        <span className="text-text-dim mx-2">◆</span>
      </span>
    ));

  return (
    <div className="h-8 border-b border-border overflow-hidden flex items-center"
      style={{ background: "linear-gradient(90deg, hsl(var(--page)), hsl(var(--secondary)), hsl(var(--page)))" }}>
      <div className="flex whitespace-nowrap" style={{ animation: "tickerScroll 25s linear infinite" }}>
        {renderItems()}
        {renderItems()}
      </div>
    </div>
  );
}
