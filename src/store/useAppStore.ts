import { create } from "zustand";

interface Trade {
  id: string;
  symbol: string;
  action: string;
  price: number;
  amount_usd: number;
  risk: string;
  timestamp: string;
  tx_hash?: string;
}

interface Artifact {
  id: string;
  type: string;
  data: any;
  created_at: string;
}

interface LogEntry {
  id: string;
  message: string;
  level: "info" | "warn" | "error" | "success";
  timestamp: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface SystemStatus {
  agent_active: boolean;
  reputation: number;
  vault_pnl: number;
  win_rate: number;
  total_trades: number;
  uptime: string;
  pnl_history: { time: string; pnl: number }[];
  agent_address?: string;
  dry_run?: boolean;
  rpc_status?: string;
  version?: string;
  [key: string]: any;
}

interface AppState {
  apiKey: string;
  setApiKey: (key: string) => void;
  agentActive: boolean;
  setAgentActive: (v: boolean) => void;
  status: SystemStatus | null;
  setStatus: (s: SystemStatus) => void;
  decisions: Trade[];
  setDecisions: (d: Trade[]) => void;
  artifacts: Artifact[];
  setArtifacts: (a: Artifact[]) => void;
  logs: LogEntry[];
  addLog: (msg: string, level?: LogEntry["level"]) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (msg: ChatMessage) => void;
}

export const useAppStore = create<AppState>((set) => ({
  apiKey: localStorage.getItem("vf_api_key") || "",
  setApiKey: (key) => {
    localStorage.setItem("vf_api_key", key);
    set({ apiKey: key });
  },
  agentActive: false,
  setAgentActive: (v) => set({ agentActive: v }),
  status: null,
  setStatus: (s) => set({ status: s }),
  decisions: [],
  setDecisions: (d) => set({ decisions: d }),
  artifacts: [],
  setArtifacts: (a) => set({ artifacts: a }),
  logs: [],
  addLog: (msg, level = "info") =>
    set((s) => ({
      logs: [
        { id: crypto.randomUUID(), message: msg, level, timestamp: new Date().toISOString() },
        ...s.logs,
      ].slice(0, 100),
    })),
  chatMessages: [],
  addChatMessage: (msg) => set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
}));
