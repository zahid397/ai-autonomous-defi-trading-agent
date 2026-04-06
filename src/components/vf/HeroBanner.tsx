import { useEffect, useState } from "react";
import { LiveDot } from "./LiveDot";
import { StatusPill } from "./StatusPill";

interface HeroBannerProps {
  agentName?: string;
  address?: string;
  status?: string;
  dryRun?: boolean;
  backendOnline?: boolean;
}

export function HeroBanner({ agentName = "VerifiForge AI", address = "0x742d35Cc6634C0532925a3b8D4C9b2E6d8f3C7B", status = "RUNNING", dryRun = true, backendOnline = false }: HeroBannerProps) {
  const shortAddr = address ? `${address.slice(0, 6)}…${address.slice(-4)}` : "—";
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden fade-up vf-card-glow" style={{ padding: "44px 40px 40px", marginBottom: 24 }}>
      {/* Internal morphing blobs */}
      <div className="absolute pointer-events-none" style={{ width: 450, height: 450, top: -100, right: -80, background: "radial-gradient(circle, rgba(6,182,212,0.14) 0%, transparent 65%)", animation: "blobMorph1 12s ease-in-out infinite", filter: "blur(25px)" }} />
      <div className="absolute pointer-events-none" style={{ width: 300, height: 300, bottom: -80, right: "25%", background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 65%)", animation: "blobMorph3 9s ease-in-out infinite", filter: "blur(18px)" }} />
      <div className="absolute pointer-events-none" style={{ width: 200, height: 200, top: "30%", left: "10%", background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 65%)", animation: "blobMorph4 16s ease-in-out infinite", filter: "blur(20px)" }} />

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />

      {/* Orbit rings (bird.marketing style) */}
      <div className="orbit-container">
        <div className="orbit-ring-el orbit-ring" style={{ width: 280, height: 280, opacity: 0.5 }}>
          <div className="orbit-dot" />
        </div>
        <div className="orbit-ring-el orbit-ring-reverse" style={{ width: 200, height: 200, borderColor: "rgba(139,92,246,0.08)", opacity: 0.4 }}>
          <div className="orbit-dot" style={{ background: "var(--vf-purple)", boxShadow: "0 0 8px var(--vf-purple)" }} />
        </div>
      </div>

      {/* Floating particles inside banner */}
      <div className="particle particle-1" style={{ top: "20%", left: "60%", width: 2, height: 2 }} />
      <div className="particle particle-2" style={{ top: "70%", left: "30%", width: 2, height: 2, background: "var(--vf-purple)" }} />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <LiveDot color="var(--vf-green)" />
          <StatusPill status={status} />
          {dryRun && <StatusPill status="DRY RUN" />}
          <StatusPill status={backendOnline ? "ONLINE" : "FALLBACK"} />
          <span className="font-mono text-[10px] ml-auto" style={{ color: "var(--vf-text-muted)" }}>
            UPTIME {Math.floor(tick / 3600)}h {Math.floor((tick % 3600) / 60)}m {tick % 60}s
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2 glitch-text" style={{ color: "var(--vf-text)" }}>
          {agentName}
        </h1>
        <p className="font-mono text-xs" style={{ color: "var(--vf-text-sec)" }}>
          Agent: <span style={{ color: "var(--vf-purple)" }}>{shortAddr}</span> • Base L2 (Chain 84532) • <span style={{ color: "var(--vf-cyan)" }}>PRISM Active</span>
        </p>

        {/* Wave divider */}
        <div className="wave-divider mt-4" />
      </div>
    </div>
  );
}
