import { useState, useEffect } from "react";
import { Bell, Search } from "lucide-react";
import { ApexLogo } from "@/components/brand/ApexLogo";

export function TopNav() {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const iv = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(iv); }, []);

  const formatted = time.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }).toUpperCase()
    + " | " + time.toLocaleTimeString("en-US", { hour12: false, timeZone: "UTC" }) + " UTC";

  return (
    <div className="sticky top-0 z-30 flex items-center px-4 md:px-6 gap-4" style={{ height: 60, background: "rgba(6,11,20,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid #0E2040" }}>
      <div className="hidden md:flex items-center gap-2">
        <ApexLogo size={28} />
        <span className="font-orbitron text-sm font-bold" style={{ color: "#E8F4FF" }}>Apex<span style={{ color: "#00E5FF" }}>.AI</span></span>
      </div>

      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-md" style={{ background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.25)" }}>
          <span className="font-orbitron text-[10px] font-bold tracking-[0.15em]" style={{ color: "#7BA3CC" }}>SYSTEM STATUS:</span>
          <span className="font-orbitron text-[10px] font-bold" style={{ color: "#00FF88" }}>OPERATIONAL</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden sm:block font-mono text-xs" style={{ color: "#7BA3CC" }}>{formatted}</span>
        <button className="p-1.5"><Search size={16} style={{ color: "#7BA3CC" }} /></button>
        <div className="relative p-1.5">
          <Bell size={16} style={{ color: "#7BA3CC" }} />
          <span className="absolute -top-0.5 -right-0.5 text-[9px] font-bold rounded-full px-1" style={{ background: "#FF2D55", color: "#fff", minWidth: 14, textAlign: "center" }}>3</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 pl-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center font-orbitron text-[10px] font-bold" style={{ background: "linear-gradient(135deg, #2979FF, #00E5FF)", color: "#060B14", border: "1.5px solid #00E5FF" }}>JR</div>
          <div className="leading-none">
            <div className="font-exo text-xs font-semibold" style={{ color: "#E8F4FF" }}>J. REED</div>
            <div className="font-exo text-[9px]" style={{ color: "#7BA3CC" }}>(AI ARCHITECT)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
