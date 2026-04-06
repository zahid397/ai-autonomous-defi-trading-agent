import { useState, useRef, useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import { sendChat } from "@/lib/api";
import { Send, Bot, User, Sparkles, Wifi, WifiOff } from "lucide-react";
import ReactMarkdown from "react-markdown";

const QUICK_ACTIONS = [
  "What's the current market sentiment?",
  "Show my best trade today",
  "Explain my risk exposure",
  "What signals are active?",
];

export default function VFChat() {
  const { chatMessages, addChatMessage, addLog } = useAppStore();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastMode, setLastMode] = useState<"live" | "fallback" | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  async function send(msg?: string) {
    const text = msg || input.trim();
    if (!text || loading) return;
    setInput("");
    addChatMessage({ role: "user", content: text });
    setLoading(true);
    try {
      const data = await sendChat(text);
      addChatMessage({ role: "assistant", content: data.response });
      setLastMode(data.mode);
    } catch {
      addChatMessage({ role: "assistant", content: "⚠️ Failed to reach AI backend." });
      addLog("Chat request failed", "error");
    }
    setLoading(false);
  }

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      {/* Status Bar */}
      <div className="flex items-center justify-between px-1 pb-3 mb-3" style={{ borderBottom: "1px solid var(--vf-border)" }}>
        <div className="flex items-center gap-2">
          <Bot size={16} style={{ color: "var(--vf-cyan)" }} />
          <span className="text-xs font-semibold" style={{ color: "var(--vf-text)" }}>Data Science Core</span>
        </div>
        <div className="flex items-center gap-2">
          {lastMode === "live" ? (
            <span className="pill pill-green text-[9px]"><Wifi size={10} /> Live AI</span>
          ) : lastMode === "fallback" ? (
            <span className="pill pill-amber text-[9px]"><WifiOff size={10} /> Fallback</span>
          ) : null}
          <span className="pill pill-cyan text-[9px]">PRISM 4/4</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-thin space-y-4 pb-4">
        {chatMessages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-4 text-center fade-up">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "var(--vf-cyan-glow)", border: "1px solid rgba(6,182,212,0.25)" }}>
              <Bot size={28} style={{ color: "var(--vf-cyan)" }} />
            </div>
            <div>
              <p className="font-semibold text-sm">VerifiForge AI Assistant</p>
              <p className="text-xs mt-1" style={{ color: "var(--vf-text-sec)" }}>Ask about markets, trades, signals, or risk</p>
            </div>
          </div>
        )}
        {chatMessages.map((m, i) => (
          <div key={i} className={`flex gap-3 fade-up ${m.role === "user" ? "justify-end" : ""}`}>
            {m.role === "assistant" && (
              <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-1" style={{ background: "var(--vf-cyan-glow)" }}>
                <Bot size={14} style={{ color: "var(--vf-cyan)" }} />
              </div>
            )}
            <div className="max-w-[80%] rounded-xl px-4 py-3 text-sm" style={{
              background: m.role === "user" ? "rgba(6,182,212,0.1)" : "var(--vf-card)",
              border: `1px solid ${m.role === "user" ? "rgba(6,182,212,0.2)" : "var(--vf-border)"}`,
            }}>
              {m.role === "assistant" ? (
                <div className="prose prose-invert prose-sm max-w-none [&_p]:my-1 [&_code]:text-cyan-400 [&_code]:bg-transparent [&_strong]:text-[#F0F6FF] [&_li]:text-[#c9d1d9]">
                  <ReactMarkdown>{m.content}</ReactMarkdown>
                </div>
              ) : (
                <p>{m.content}</p>
              )}
            </div>
            {m.role === "user" && (
              <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-1" style={{ background: "rgba(139,92,246,0.12)" }}>
                <User size={14} style={{ color: "var(--vf-purple)" }} />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex gap-3 fade-up">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--vf-cyan-glow)" }}>
              <Bot size={14} style={{ color: "var(--vf-cyan)" }} />
            </div>
            <div className="rounded-xl px-4 py-3 vf-card">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: "var(--vf-cyan)", animationDelay: "0ms" }} />
                <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: "var(--vf-cyan)", animationDelay: "150ms" }} />
                <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: "var(--vf-cyan)", animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2 py-3">
        {QUICK_ACTIONS.map((q) => (
          <button key={q} onClick={() => send(q)} className="pill pill-cyan text-[11px] transition-all hover:scale-[1.02] active:scale-[0.97] cursor-pointer">
            <Sparkles size={10} />{q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask VerifiForge AI..."
          className="flex-1 px-4 py-3 rounded-xl text-sm outline-none font-mono"
          style={{ background: "var(--vf-card)", border: "1px solid var(--vf-border)", color: "var(--vf-text)" }}
        />
        <button onClick={() => send()} disabled={loading} className="btn-primary px-4 rounded-xl">
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
