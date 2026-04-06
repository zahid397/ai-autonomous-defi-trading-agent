import axios from "axios";

const BASE = "https://verififorge.onrender.com";

const api = axios.create({ baseURL: BASE });

api.interceptors.request.use((config) => {
  const key = localStorage.getItem("vf_api_key");
  if (key) config.headers["X-API-Key"] = key;
  return config;
});

export async function fetchStatus() {
  const { data } = await api.get("/api/status");
  return data;
}

export async function fetchDecisions() {
  const { data } = await api.get("/api/decisions");
  return data;
}

export async function fetchArtifacts() {
  const { data } = await api.get("/api/artifacts");
  return data;
}

export async function triggerTrade(symbol: string, action: string, amount_usd: number) {
  const { data } = await api.post("/api/trigger-trade", { symbol, action, amount_usd });
  return data;
}

export async function sendChat(message: string) {
  const { data } = await api.post("/api/chat", { message });
  return data;
}

export default api;
