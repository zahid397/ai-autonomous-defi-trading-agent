import { useLivePrices, PAIRS, type Pair } from "@/config/mockData";
import { useEffect, useRef, useState } from "react";

export function PriceTicker() {
  const { prices, changes } = useLivePrices();
  const [flashing, setFlashing] = useState<Set<Pair>>(new Set());
  const prevPrices = useRef(prices);

  useEffect(() => {
    const changed = PAIRS.filter(p => prices[p] !== prevPrices.current[p]);
    if (changed.length) {
      setFlashing(new Set(changed));
      const t = setTimeout(() => setFlashing(new Set()), 500);
      prevPrices.current = prices;
      return () => clearTimeout(t);
    }
  }, [prices]);

  const fmt = (p: Pair) => prices[p] > 100 ? prices[p].toLocaleString("en", { minimumFractionDigits: 2 }) : prices[p].toFixed(4);

  const items = PAIRS.map(p => (
    <span key={p} className="flex items-center gap-2 px-4">
      <span className="font-mono text-[11px]" style={{ color: "#3A5A7A" }}>{p}/USDT</span>
      <span className="font-mono text-[11px] font-semibold transition-colors duration-300" style={{ color: flashing.has(p) ? "#00E5FF" : "#E8F4FF" }}>${fmt(p)}</span>
      <span className="font-mono text-[11px] font-semibold" style={{ color: changes[p] >= 0 ? "#00FF88" : "#FF2D55" }}>{changes[p] >= 0 ? "+" : ""}{changes[p]}%</span>
      <span className="text-[11px]" style={{ color: "#1E3A5A" }}>◆</span>
    </span>
  ));

  return (
    <div className="overflow-hidden" style={{ height: 32, background: "#080F1A", borderBottom: "1px solid #0E2040" }}>
      <div className="flex items-center h-full whitespace-nowrap" style={{ animation: "tickerScroll 25s linear infinite" }}>
        {items}{items}
      </div>
    </div>
  );
}
