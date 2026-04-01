import { useState, useEffect, useCallback } from "react";
import { PAIRS, BASE_PRICES, randomWalk, generatePriceHistory } from "@/config/mockData";

export interface TickerItem {
  pair: string;
  price: number;
  change: number;
}

export function useTicker() {
  const [items, setItems] = useState<TickerItem[]>(() =>
    PAIRS.map((pair) => ({
      pair,
      price: BASE_PRICES[pair],
      change: +((Math.random() - 0.3) * 5).toFixed(2),
    }))
  );

  useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) =>
        prev.map((item) => {
          const newPrice = randomWalk(item.price, 0.001);
          return {
            ...item,
            price: +newPrice.toFixed(2),
            change: +(((newPrice - BASE_PRICES[item.pair]) / BASE_PRICES[item.pair]) * 100).toFixed(2),
          };
        })
      );
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return items;
}

export function useLiveChart(pair = "ETH/USDT") {
  const base = BASE_PRICES[pair];
  const [data, setData] = useState(() => generatePriceHistory(base, 60));

  useEffect(() => {
    const id = setInterval(() => {
      setData((prev) => {
        const next = [...prev.slice(1), randomWalk(prev[prev.length - 1])];
        return next;
      });
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return data;
}

export function useLatency() {
  const [value, setValue] = useState(14);
  const [history, setHistory] = useState<number[]>(() =>
    Array.from({ length: 30 }, () => 8 + Math.random() * 17)
  );

  useEffect(() => {
    const id = setInterval(() => {
      const v = 8 + Math.random() * 17;
      setValue(+v.toFixed(0));
      setHistory((prev) => [...prev.slice(1), v]);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return { value, history };
}

export function useClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}
