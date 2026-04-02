import { useState, useEffect, useCallback, useRef } from "react";

// ── Base prices ──
export const PAIRS = ["BTC", "ETH", "SOL", "ARB", "MATIC"] as const;
export type Pair = typeof PAIRS[number];

const BASE: Record<Pair, number> = { BTC: 67420, ETH: 3248, SOL: 148.3, ARB: 0.924, MATIC: 0.68 };

export function driftPrice(p: number) {
  return +(p * (1 + (Math.random() - 0.48) * 0.008)).toFixed(p > 100 ? 2 : p > 1 ? 4 : 6);
}

// ── Signals ──
export type Signal = "BUY" | "SELL" | "HOLD";
const SIGNAL_WEIGHTS: [Signal, number][] = [["BUY", 0.45], ["SELL", 0.75], ["HOLD", 1]];

export function randomSignal(): Signal {
  const r = Math.random();
  for (const [s, t] of SIGNAL_WEIGHTS) if (r < t) return s;
  return "HOLD";
}

export function randomConfidence() { return +(52 + Math.random() * 43).toFixed(1); }
export function randomRSI() { return +(25 + Math.random() * 50).toFixed(1); }
export function randomMACD() { return +(-200 + Math.random() * 400).toFixed(1); }

export interface SignalEntry {
  id: string; pair: Pair; signal: Signal; confidence: number;
  price: number; change: number; source: string; time: string; rsi: number; macd: number;
}

const SOURCES = ["PRISM", "Astra-7", "Nexus-9", "Kai-1", "ML-Core"];

export function makeSignalEntry(prices: Record<Pair, number>): SignalEntry {
  const pair = PAIRS[Math.floor(Math.random() * PAIRS.length)];
  const price = prices[pair];
  return {
    id: crypto.randomUUID(), pair, signal: randomSignal(),
    confidence: randomConfidence(), price,
    change: +((Math.random() - 0.45) * 6).toFixed(2),
    source: SOURCES[Math.floor(Math.random() * SOURCES.length)],
    time: new Date().toLocaleTimeString(), rsi: randomRSI(), macd: randomMACD(),
  };
}

// ── Trades ──
export interface TradeEntry {
  id: string; time: string; pair: Pair; action: Signal;
  price: number; size: number; status: "EXECUTED" | "BLOCKED";
  fees: number; risk: "LOW" | "MED" | "HIGH"; pnl: number;
}

export function makeTrade(prices: Record<Pair, number>, sig: SignalEntry): TradeEntry {
  const blocked = Math.random() < 0.08;
  const size = +(1 + Math.random() * 9).toFixed(2);
  return {
    id: crypto.randomUUID(), time: new Date().toLocaleTimeString(),
    pair: sig.pair, action: sig.signal === "HOLD" ? "BUY" : sig.signal,
    price: prices[sig.pair], size,
    status: blocked ? "BLOCKED" : "EXECUTED",
    fees: +(size * 0.001).toFixed(4),
    risk: Math.random() < 0.6 ? "LOW" : Math.random() < 0.85 ? "MED" : "HIGH",
    pnl: +((Math.random() - 0.35) * size * 50).toFixed(2),
  };
}

// ── Activity Log ──
const LOG_TEMPLATES = [
  (p: Pair) => `Agent Astra-7 executed BUY · ${p}/USD`,
  () => `Risk check passed · exposure: ${(10 + Math.random() * 30).toFixed(1)}/50`,
  (p: Pair) => `Signal generated · ${p} · ${randomSignal()} · ${randomConfidence()}%`,
  () => `ERC-8004 artifact recorded · Grade ${["A","A","A","B"][Math.floor(Math.random()*4)]}`,
  () => `Reputation updated · score: ${(75 + Math.random() * 20).toFixed(0)}/100`,
  (p: Pair) => `Nexus-9 monitoring ${p}/USDT · volatility normal`,
];

export function makeLogEntry(): { id: string; text: string; type: string; time: string } {
  const p = PAIRS[Math.floor(Math.random() * PAIRS.length)];
  const idx = Math.floor(Math.random() * LOG_TEMPLATES.length);
  const types = ["trade", "risk", "signal", "artifact", "reputation", "monitor"];
  return { id: crypto.randomUUID(), text: LOG_TEMPLATES[idx](p), type: types[idx], time: new Date().toLocaleTimeString() };
}

// ── Hooks ──
export function useLivePrices() {
  const [prices, setPrices] = useState<Record<Pair, number>>({ ...BASE });
  const [changes, setChanges] = useState<Record<Pair, number>>(Object.fromEntries(PAIRS.map(p => [p, 0])) as Record<Pair, number>);
  useEffect(() => {
    const iv = setInterval(() => {
      setPrices(prev => {
        const next = { ...prev };
        const ch: Record<string, number> = {};
        for (const p of PAIRS) {
          const old = next[p]; next[p] = driftPrice(old);
          ch[p] = +((next[p] - old) / old * 100).toFixed(2);
        }
        setChanges(ch as Record<Pair, number>);
        return next;
      });
    }, 3000);
    return () => clearInterval(iv);
  }, []);
  return { prices, changes };
}

export function useAutoSignals(prices: Record<Pair, number>) {
  const [signals, setSignals] = useState<SignalEntry[]>([]);
  const [hero, setHero] = useState<SignalEntry | null>(null);
  const pricesRef = useRef(prices);
  pricesRef.current = prices;
  useEffect(() => {
    const add = () => {
      const s = makeSignalEntry(pricesRef.current);
      setHero(s);
      setSignals(prev => [s, ...prev].slice(0, 12));
    };
    add();
    const iv = setInterval(add, 6000);
    return () => clearInterval(iv);
  }, []);
  return { signals, hero };
}

export function useAutoTrades(prices: Record<Pair, number>, hero: SignalEntry | null) {
  const [trades, setTrades] = useState<TradeEntry[]>([]);
  const ref = useRef({ prices, hero });
  ref.current = { prices, hero };
  useEffect(() => {
    const iv = setInterval(() => {
      const { prices: p, hero: h } = ref.current;
      if (!h) return;
      const t = makeTrade(p, h);
      setTrades(prev => [t, ...prev].slice(0, 50));
    }, 8000);
    return () => clearInterval(iv);
  }, []);
  return { trades, setTrades };
}

export function useActivityLog() {
  const [logs, setLogs] = useState<ReturnType<typeof makeLogEntry>[]>([]);
  useEffect(() => {
    const add = () => setLogs(prev => [makeLogEntry(), ...prev].slice(0, 20));
    add(); add(); add();
    const iv = setInterval(add, 5000);
    return () => clearInterval(iv);
  }, []);
  return logs;
}

// ── Reputation ──
export function calcReputation(trades: TradeEntry[]) {
  const executed = trades.filter(t => t.status === "EXECUTED");
  const wins = executed.filter(t => t.pnl > 0);
  const winRate = executed.length ? +(wins.length / executed.length * 100).toFixed(1) : 0;
  const totalPnl = executed.reduce((s, t) => s + t.pnl, 0);
  const drawdown = +(Math.random() * 8).toFixed(1);
  const profitFactor = totalPnl > 0 ? +((wins.reduce((s, t) => s + t.pnl, 0)) / Math.abs(executed.filter(t => t.pnl <= 0).reduce((s, t) => s + t.pnl, 0) || 1)).toFixed(2) : 0;
  const sharpe = +(0.8 + Math.random() * 1.8).toFixed(2);
  const score = Math.min(100, Math.round(winRate * 0.4 + (10 - drawdown) * 3 + sharpe * 10));
  return { winRate, drawdown, profitFactor, sharpe, score, totalPnl: +totalPnl.toFixed(2) };
}

// ── Chart data ──
export function generateChartData(points = 60, base = 67420) {
  const data: number[] = [base];
  for (let i = 1; i < points; i++) data.push(driftPrice(data[i - 1]));
  return data;
}
