import { Search, Bell, Settings, ChevronDown } from "lucide-react";
import { ApexLogo } from "@/components/brand/ApexLogo";
import { useClock } from "@/hooks/useLiveData";

export function TopNav() {
  const time = useClock();
  const dateStr = time.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }).toUpperCase();
  const timeStr = time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "UTC" });

  return (
    <header
      className="h-[60px] flex items-center px-6 border-b border-border backdrop-blur-[20px] sticky top-0 z-20"
      style={{ background: "hsla(var(--page), 0.95)" }}
    >
      {/* Left: logo + wordmark */}
      <div className="hidden md:flex items-center gap-2 mr-6">
        <ApexLogo size={28} />
        <span className="font-orbitron font-bold text-sm text-foreground tracking-wide">
          Apex<span className="font-black text-cyan">AI</span>
        </span>
      </div>

      {/* Center: system status */}
      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-md border"
          style={{
            background: "rgba(0,255,136,0.08)",
            borderColor: "rgba(0,255,136,0.25)",
          }}>
          <span className="font-orbitron font-bold text-[10px] text-text-secondary tracking-[0.15em]">
            SYSTEM STATUS:
          </span>
          <span className="font-orbitron font-bold text-[10px] text-neon-green tracking-[0.15em]"
            style={{ animation: "glowPulse 2s ease-in-out infinite" }}>
            OPERATIONAL
          </span>
        </div>
      </div>

      {/* Right: clock + icons + profile */}
      <div className="flex items-center gap-4">
        <span className="font-orbitron text-xs text-text-secondary hidden lg:block">
          {dateStr} | {timeStr} UTC
        </span>
        <button className="text-text-muted hover:text-cyan transition-colors"><Search size={18} /></button>
        <div className="relative">
          <Bell size={18} className="text-text-muted hover:text-cyan transition-colors cursor-pointer" />
          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-alert text-[9px] font-bold flex items-center justify-center text-white">3</span>
        </div>
        <button className="text-text-muted hover:text-cyan transition-colors"><Settings size={18} /></button>

        <div className="flex items-center gap-2 pl-3 border-l border-border cursor-pointer">
          <div className="w-8 h-8 rounded-full border border-cyan/40 flex items-center justify-center font-orbitron text-xs font-bold text-cyan"
            style={{ background: "linear-gradient(135deg, hsl(219,100%,58%,0.3), hsl(187,100%,50%,0.2))" }}>
            JR
          </div>
          <div className="hidden xl:block">
            <div className="font-exo font-semibold text-[13px] text-foreground leading-tight">J. REED</div>
            <div className="font-exo text-[10px] text-text-secondary leading-tight">(AI ARCHITECT)</div>
          </div>
          <ChevronDown size={14} className="text-text-muted" />
        </div>
      </div>
    </header>
  );
}
