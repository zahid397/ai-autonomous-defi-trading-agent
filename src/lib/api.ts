import axios from "axios";

const BASE = "https://verififorge.onrender.com";

const api = axios.create({ baseURL: BASE, timeout: 4000 });

api.interceptors.request.use((config) => {
  const key = localStorage.getItem("vf_api_key");
  if (key) config.headers["X-API-Key"] = key;
  return config;
});

const MOCK_STATUS = {
  status: "running",
  agent_name: "VerifiForge AI",
  agent_active: true,
  prism_status: "active",
  dry_run: true,
  uptime_seconds: 14400,
  version: "1.0.0",
  agent_address: "0x742d35Cc6634C0532925a3b8D4C9b2E6d8f3C7B",
  chain_id: 84532,
  last_signal: "buy",
  symbol: "ETH",
  rpc_status: "online",
  reputation: 91,
  vault_pnl: 2847.32,
  win_rate: 68.4,
  total_trades: 127,
  uptime: "99.7%",
  pnl_history: Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    pnl: Math.round((Math.sin(i / 3) * 500 + Math.random() * 200) * 100) / 100,
  })),
};

const MOCK_DECISIONS = [
  { id: "d1", symbol: "ETH/USD", action: "BUY", risk_score: 34, momentum: 2.41, executed: true, reason: "PRISM momentum breakout confirmed. RSI oversold recovery above 200-day EMA.", price: 3412.88, amount_usd: 500, risk: "LOW", timestamp: new Date(Date.now() - 120000).toISOString(), tx_hash: "0x3f9a2c1b8e7d4f6a" },
  { id: "d2", symbol: "BTC/USD", action: "HOLD", risk_score: 51, momentum: -0.72, executed: false, reason: "Conflicting signals. PRISM confidence below threshold (0.43).", price: 67221.5, amount_usd: 0, risk: "MEDIUM", timestamp: new Date(Date.now() - 540000).toISOString() },
  { id: "d3", symbol: "ETH/USD", action: "SELL", risk_score: 78, momentum: -3.18, executed: true, reason: "Bearish divergence on 4H. Reducing exposure.", price: 3389.12, amount_usd: 300, risk: "HIGH", timestamp: new Date(Date.now() - 1800000).toISOString(), tx_hash: "0x7d9f2a1c8b5e3d0f" },
  { id: "d4", symbol: "SOL/USD", action: "BUY", risk_score: 29, momentum: 5.67, executed: true, reason: "Strong DeFi inflow signal. PRISM confidence 0.91.", price: 162.44, amount_usd: 200, risk: "LOW", timestamp: new Date(Date.now() - 3600000).toISOString(), tx_hash: "0xa1b2c3d4e5f6a7b8" },
];

const MOCK_ARTIFACTS = [
  { id: "a1", decision_id: "d1", type: "EIP-712 Proof", tx_hash: "0x3f9a2c1b8e7d4f6a0c5b2e9d1a8f3c7b4e0d9f2a", validation_hash: "0xab12cd34ef56gh78ij90kl12mn34op56", raw_data: { signal: "BUY", token: "ETH", amount: "0.05", nonce: 42, slippage_bps: 50 }, data: { grade: "A", score: 94, signature: "0x3f9a...2e9d" }, created_at: new Date(Date.now() - 120000).toISOString() },
  { id: "a2", decision_id: "d3", type: "Risk Assessment", tx_hash: null, validation_hash: "0xcd34ef56gh78ij90kl12mn34op56qr78", raw_data: { signal: "SELL", token: "ETH", amount: "0.03", nonce: 41, slippage_bps: 75 }, data: { grade: "B+", score: 88, exposure: "18.4%" }, created_at: new Date(Date.now() - 1800000).toISOString() },
  { id: "a3", decision_id: "d4", type: "EIP-712 Proof", tx_hash: "0x7d9f2a1c8b5e3d0f4a6c2b9e1d8f3c7b4e0d9f2a", validation_hash: "0xef56gh78ij90kl12mn34op56qr78st90", raw_data: { signal: "BUY", token: "SOL", amount: "1.2", nonce: 40, slippage_bps: 50 }, data: { grade: "A+", score: 97, signature: "0x7d9f...3c7b" }, created_at: new Date(Date.now() - 3600000).toISOString() },
];

const MOCK_CHAT_RESPONSES: Record<string, string> = {
  default: "Based on current market analysis, I'm tracking 5 active pairs. ETH/USD shows bullish momentum with RSI at 62. BTC/USD is consolidating near resistance, while SOL/USD remains the strongest breakout candidate.",
  sentiment: "📊 **Market Sentiment Analysis**\n\n- **BTC/USD**: Neutral-bullish\n- **ETH/USD**: Bullish momentum building\n- **SOL/USD**: Strongest upside strength\n- **Overall**: Market bias is cautiously bullish with moderate volatility.",
  trade: "🏆 **Best Trade Today**\n\n- **Pair**: ETH/USD\n- **Action**: BUY @ $3,412.88\n- **PnL**: +$127.40 (+3.9%)\n- **Risk**: LOW\n- **Reason**: Momentum confirmation + favorable volume profile.",
  risk: "🛡️ **Risk Exposure Report**\n\n- **Total Exposure**: $2,750\n- **Max Drawdown**: 4.2%\n- **Sharpe Ratio**: 1.84\n- **Risk Level**: MODERATE\n\nRecommendation: keep sizing stable and avoid overexposure.",
  signals: "📡 **Active Signals**\n\n1. **ETH/USD** — BUY (87%)\n2. **BTC/USD** — HOLD (62%)\n3. **SOL/USD** — BUY (74%)\n4. **AVAX/USD** — SELL (68%)\n\nSimulated fallback signals — live engine unavailable.",
};

function getMockChatResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("sentiment") || lower.includes("market")) return MOCK_CHAT_RESPONSES.sentiment;
  if (lower.includes("best trade") || lower.includes("top trade")) return MOCK_CHAT_RESPONSES.trade;
  if (lower.includes("risk")) return MOCK_CHAT_RESPONSES.risk;
  if (lower.includes("signal")) return MOCK_CHAT_RESPONSES.signals;
  return MOCK_CHAT_RESPONSES.default;
}

function isUnavailableReply(reply: string) {
  const lower = reply.toLowerCase();
  return lower.includes("currently unavailable") || lower.includes("try again shortly") || lower.includes("service unavailable") || lower.includes("temporarily unavailable");
}

export async function fetchStatus() {
  try {
    const { data } = await api.get("/api/status");
    return { ...MOCK_STATUS, ...(data || {}) };
  } catch {
    console.warn("[MockBackend] Using mock status");
    return MOCK_STATUS;
  }
}

export async function fetchDecisions() {
  try {
    const { data } = await api.get("/api/decisions");
    return Array.isArray(data) ? data : data?.decisions || MOCK_DECISIONS;
  } catch {
    console.warn("[MockBackend] Using mock decisions");
    return MOCK_DECISIONS;
  }
}

export async function fetchArtifacts() {
  try {
    const { data } = await api.get("/api/artifacts");
    return Array.isArray(data) ? data : data?.artifacts || MOCK_ARTIFACTS;
  } catch {
    console.warn("[MockBackend] Using mock artifacts");
    return MOCK_ARTIFACTS;
  }
}

export async function triggerTrade(symbol: string, action: string, amount_usd: number) {
  try {
    const { data } = await api.post("/api/trigger-trade", { symbol, action, amount_usd });
    return data;
  } catch {
    console.warn("[MockBackend] Simulating trade");
    return {
      status: "executed", symbol, action, amount_usd,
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
    const reply = data?.response || data?.reply || data?.message;
    if (typeof reply === "string" && !isUnavailableReply(reply)) {
      return { response: reply, mode: "live" as const };
    }
    return { response: getMockChatResponse(message), mode: "fallback" as const };
  } catch {
    return { response: getMockChatResponse(message), mode: "fallback" as const };
  }
}

export default api;
