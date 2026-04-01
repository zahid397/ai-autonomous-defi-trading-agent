export const PAIRS = ["BTC/USDT", "ETH/USDT", "SOL/USDT", "ARB/USDT", "MATIC/USDT"] as const;

export const BASE_PRICES: Record<string, number> = {
  "BTC/USDT": 67420,
  "ETH/USDT": 3215.1,
  "SOL/USDT": 148.72,
  "ARB/USDT": 1.24,
  "MATIC/USDT": 0.87,
};

export function randomWalk(base: number, volatility = 0.003): number {
  return base * (1 + (Math.random() - 0.5) * 2 * volatility);
}

export function generatePriceHistory(base: number, points = 60): number[] {
  const data: number[] = [base];
  for (let i = 1; i < points; i++) {
    data.push(randomWalk(data[i - 1]));
  }
  return data;
}

export interface MockTrade {
  id: number;
  time: string;
  pair: string;
  action: "BUY" | "SELL";
  price: number;
  size: number;
  status: "EXECUTED" | "BLOCKED";
  pnl: number;
  risk: "LOW" | "MEDIUM" | "HIGH";
}

export function generateTrades(count = 25): MockTrade[] {
  return Array.from({ length: count }, (_, i) => {
    const pair = PAIRS[Math.floor(Math.random() * PAIRS.length)];
    const action = Math.random() > 0.4 ? "BUY" as const : "SELL" as const;
    const base = BASE_PRICES[pair];
    const price = randomWalk(base, 0.01);
    const pnl = (Math.random() - 0.35) * base * 0.02;
    return {
      id: count - i,
      time: new Date(Date.now() - i * 300000).toISOString(),
      pair,
      action,
      price: +price.toFixed(2),
      size: +(Math.random() * 10 + 0.5).toFixed(2),
      status: Math.random() > 0.1 ? "EXECUTED" as const : "BLOCKED" as const,
      pnl: +pnl.toFixed(2),
      risk: pnl > 0 ? "LOW" as const : Math.random() > 0.5 ? "MEDIUM" as const : "HIGH" as const,
    };
  });
}

export interface MockSignal {
  id: number;
  pair: string;
  signal: "BUY" | "SELL" | "HOLD";
  confidence: number;
  price: number;
  change: number;
  source: string;
  time: string;
  rsi: number;
  macd: number;
}

export function generateSignals(count = 20): MockSignal[] {
  const sources = ["PRISM", "RSI", "MACD", "VWAP", "OBV"];
  return Array.from({ length: count }, (_, i) => {
    const pair = PAIRS[Math.floor(Math.random() * PAIRS.length)];
    const signals = ["BUY", "SELL", "HOLD"] as const;
    const signal = signals[Math.floor(Math.random() * 3)];
    return {
      id: count - i,
      pair,
      signal,
      confidence: +(60 + Math.random() * 35).toFixed(1),
      price: +randomWalk(BASE_PRICES[pair]).toFixed(2),
      change: +((Math.random() - 0.4) * 8).toFixed(2),
      source: sources[Math.floor(Math.random() * sources.length)],
      time: new Date(Date.now() - i * 60000).toISOString(),
      rsi: +(20 + Math.random() * 60).toFixed(1),
      macd: +((Math.random() - 0.5) * 300).toFixed(1),
    };
  });
}

export const AGENTS = [
  { name: "Astra-7", status: "ACTIVE", strategy: "Momentum", efficiency: 98 },
  { name: "Nexus-9", status: "ACTIVE", strategy: "Mean Reversion", efficiency: 96 },
  { name: "Kai-1", status: "ACTIVE", strategy: "Breakout", efficiency: 95 },
] as const;

export const PORTFOLIO = [
  { name: "BTC", pct: 35, color: "hsl(187,100%,50%)" },
  { name: "ETH", pct: 28, color: "hsl(219,100%,58%)" },
  { name: "SOL", pct: 20, color: "hsl(262,100%,59%)" },
  { name: "APX", pct: 17, color: "hsl(152,100%,50%)" },
];

export const PIPELINE_STEPS = [
  { delay: 0, text: "> APEX AI PIPELINE INITIATING...", color: "text-secondary" },
  { delay: 400, text: "> CONNECTING TO PRISM API...", color: "text-secondary" },
  { delay: 600, text: "[■■■■■■■■■■] 100% CONNECTED", color: "cyan" },
  { delay: 900, text: "> FETCHING MARKET SIGNAL: BTC/USDT", color: "text-secondary" },
  { delay: 1100, text: "  SIGNAL: BUY | CONF: 87% | RSI: 42.3 | MACD: +128.4", color: "neon-green" },
  { delay: 1400, text: "> GENERATING TRADE INTENT...", color: "text-secondary" },
  { delay: 1600, text: "  ENTRY: $67,420 | STOP: $65,397 | TARGET: $71,465 | SIZE: 7.4", color: "cyan" },
  { delay: 1900, text: "> RUNNING RISK ENGINE...", color: "text-secondary" },
  { delay: 2100, text: "  [✓] POSITION SIZE: OK", color: "neon-green" },
  { delay: 2200, text: "  [✓] EXPOSURE: 18.4/50 OK", color: "neon-green" },
  { delay: 2300, text: "  [✓] DRAWDOWN: OK", color: "neon-green" },
  { delay: 2400, text: "  STATUS: SAFE TO PROCEED", color: "neon-green" },
  { delay: 2500, text: "> SUBMITTING TRADE INTENT...", color: "text-secondary" },
  { delay: 2700, text: "> SIGNING EIP-712 ATTESTATION...", color: "text-secondary" },
  { delay: 2900, text: "  SIG: 0x2e009245a7b3f1c8d4e5f6a7b8c9d0e1f2a3b4c5...", color: "purple" },
  { delay: 3200, text: "> EXECUTING TRADE ON APEX AGENT...", color: "text-secondary" },
  { delay: 3600, text: "  ████████████████ 100%", color: "cyan" },
  { delay: 3700, text: "  [✓] TRADE EXECUTED SUCCESSFULLY", color: "neon-green" },
  { delay: 3800, text: "  SLIPPAGE: 0.14% | FEES: 0.007 | TIME: 94ms", color: "neon-green" },
  { delay: 4000, text: "> RECORDING VALIDATION ARTIFACT...", color: "text-secondary" },
  { delay: 4100, text: "> UPDATING REPUTATION REGISTRY...", color: "text-secondary" },
  { delay: 4300, text: "  ARTIFACT GRADE: A | SCORE: 94 | REPUTATION: 82/100 → 83/100", color: "gold" },
  { delay: 4500, text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", color: "cyan" },
  { delay: 4600, text: "  PIPELINE COMPLETE", color: "cyan" },
  { delay: 4700, text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", color: "cyan" },
];
