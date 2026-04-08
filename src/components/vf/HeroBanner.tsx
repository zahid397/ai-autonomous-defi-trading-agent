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

export function HeroBanner({ agentName = "AI Autonomous DeFi Trading Agent", address = "0x742d35Cc6634C0532925a3b8D4C9b2E6d8f3C7B", status = "RUNNING", dryRun = true, backendOnline = false }: HeroBannerProps) {
  const shortAddr = address ? `${address.slice(0, 6)}…${address.slice(-4)}` : "—";
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden vf-card-glow" style={{ padding: "44px 40px 40px", marginBottom: 24 }}>
      {/* Single subtle ambient blob */}
      <div className="absolute pointer-events-none rounded-full" style={{ width: 400, height: 400, top: -80, right: -60, background: "radial-gradient(circle, rgba(6,182,212,0.10) 0%, transparent 65%)", animation: "blobDrift1 25s ease-in-out infinite", filter: "blur(40px)" }} />

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />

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

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2" style={{ color: "var(--vf-text)" }}>
          {agentName}
        </h1>
        <p className="font-mono text-xs" style={{ color: "var(--vf-text-sec)" }}>
          Agent: <span style={{ color: "var(--vf-purple)" }}>{shortAddr}</span> • Base L2 (Chain 84532) • <span style={{ color: "var(--vf-cyan)" }}>PRISM Active</span>
        </p>
      </div>
    </div>
  );
}
