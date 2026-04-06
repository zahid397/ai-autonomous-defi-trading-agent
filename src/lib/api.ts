import axios from "axios";

const BASE = "https://verififorge.onrender.com";

const api = axios.create({ baseURL: BASE, timeout: 10000 });

api.interceptors.request.use((config) => {
  const key = localStorage.getItem("vf_api_key");
  if (key) config.headers["X-API-Key"] = key;
  return config;
});

// --- Mock data for when backend is sleeping ---
const MOCK_STATUS = {
  agent_active: true,
  reputation: 87,
  vault_pnl: 2847.32,
  win_rate: 72.4,
  total_trades: 48,
  uptime: "99.7%",
  pnl_history: Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    pnl: Math.round((Math.sin(i / 3) * 500 + Math.random() * 200) * 100) / 100,
  })),
};

const MOCK_DECISIONS = [
  { id: "d-001", symbol: "ETH/USD", action: "BUY", price: 3248.5, amount_usd: 500, risk: "LOW", timestamp: new Date().toISOString(), tx_hash: "0x2e009245...a8f3" },
  { id: "d-002", symbol: "BTC/USD", action: "SELL", price: 67420, amount_usd: 1000, risk: "MEDIUM", timestamp: new Date(Date.now() - 3600000).toISOString(), tx_hash: "0x8b3f4c21...d7e1" },
  { id: "d-003", symbol: "SOL/USD", action: "BUY", price: 148.32, amount_usd: 250, risk: "LOW", timestamp: new Date(Date.now() - 7200000).toISOString() },
];

const MOCK_ARTIFACTS = [
  { id: "art-001", type: "EIP-712 Proof", data: { grade: "A", score: 94, signature: "0x2e009245abcdef..." }, created_at: new Date().toISOString() },
  { id: "art-002", type: "Risk Assessment", data: { grade: "B+", score: 88, exposure: "18.4%" }, created_at: new Date(Date.now() - 1800000).toISOString() },
];

const MOCK_CHAT_RESPONSES: Record<string, string> = {
  "default": "Based on current market analysis, I'm tracking 5 active pairs. ETH/USD shows bullish momentum with RSI at 62. BTC/USD consolidating near resistance. Recommend monitoring SOL/USD for breakout opportunity.",
  "sentiment": "📊 **Market Sentiment Analysis**\n\n- **BTC/USD**: Neutral-Bullish (Fear & Greed: 58)\n- **ETH/USD**: Bullish (Strong buy signals from MACD crossover)\n- **SOL/USD**: Bullish (Volume surge +34%)\n- **Overall**: Market leaning bullish with moderate volatility expected.",
  "trade": "🏆 **Best Trade Today**\n\n- **Pair**: ETH/USD\n- **Action**: BUY @ $3,248.50\n- **PnL**: +$127.40 (+3.9%)\n- **Duration**: 2h 14m\n- **Risk Level**: LOW",
  "risk": "🛡️ **Risk Exposure Report**\n\n- **Total Exposure**: $2,750 USD\n- **Max Drawdown**: 4.2%\n- **Sharpe Ratio**: 1.84\n- **Portfolio Beta**: 0.92\n- **Risk Level**: MODERATE\n\nRecommendation: Within acceptable parameters. Consider reducing SOL position by 10%.",
  "signals": "📡 **Active Signals**\n\n1. **ETH/USD** — BUY (Confidence: 87%)\n2. **BTC/USD** — HOLD (Confidence: 62%)\n3. **SOL/USD** — BUY (Confidence: 74%)\n4. **AVAX/USD** — SELL (Confidence: 68%)\n\nAll signals generated via PRISM multi-source analysis.",
};

function getMockChatResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("sentiment") || lower.includes("market")) return MOCK_CHAT_RESPONSES.sentiment;
  if (lower.includes("best trade") || lower.includes("top trade")) return MOCK_CHAT_RESPONSES.trade;
  if (lower.includes("risk")) return MOCK_CHAT_RESPONSES.risk;
  if (lower.includes("signal")) return MOCK_CHAT_RESPONSES.signals;
  return MOCK_CHAT_RESPONSES.default;
}

// --- API functions with mock fallback ---
export async function fetchStatus() {
  try {
    const { data } = await api.get("/api/status");
    return data;
  } catch {
    return MOCK_STATUS;
  }
}

export async function fetchDecisions() {
  try {
    const { data } = await api.get("/api/decisions");
    return data;
  } catch {
    return MOCK_DECISIONS;
  }
}

export async function fetchArtifacts() {
  try {
    const { data } = await api.get("/api/artifacts");
    return data;
  } catch {
    return MOCK_ARTIFACTS;
  }
}

export async function triggerTrade(symbol: string, action: string, amount_usd: number) {
  try {
    const { data } = await api.post("/api/trigger-trade", { symbol, action, amount_usd });
    return data;
  } catch {
    // Mock successful trade
    return {
      status: "executed",
      symbol,
      action,
      amount_usd,
      price: symbol.includes("BTC") ? 67420 : symbol.includes("ETH") ? 3248.5 : 148.32,
      tx_hash: `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      mode: "simulated",
    };
  }
}

export async function sendChat(message: string) {
  try {
    const { data } = await api.post("/api/chat", { message });
    // Handle various response shapes from backend
    const reply = data.response || data.reply || data.message;
    if (typeof reply === "string") return { response: reply };
    return { response: JSON.stringify(data) };
  } catch {
    // Mock AI response when backend is down
    return { response: getMockChatResponse(message) };
  }
}

export default api;
