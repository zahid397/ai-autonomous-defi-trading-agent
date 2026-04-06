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

  return (
    <div className="relative rounded-2xl overflow-hidden fade-up" style={{ background: "var(--vf-surface)", border: "1px solid var(--vf-border)", padding: "40px 40px 36px", marginBottom: 24 }}>
      {/* Internal blob */}
      <div className="absolute pointer-events-none" style={{ width: 400, height: 400, top: -80, right: -60, background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 65%)", animation: "blobMorph1 12s ease-in-out infinite", filter: "blur(20px)" }} />
      <div className="absolute pointer-events-none" style={{ width: 250, height: 250, bottom: -60, right: "30%", background: "radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 65%)", animation: "blobMorph3 9s ease-in-out infinite", filter: "blur(15px)" }} />
      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <LiveDot color="var(--vf-green)" />
          <StatusPill status={status} />
          {dryRun && <StatusPill status="DRY RUN" />}
          <StatusPill status={backendOnline ? "ONLINE" : "FALLBACK"} />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2" style={{ color: "var(--vf-text)" }}>{agentName}</h1>
        <p className="font-mono text-xs" style={{ color: "var(--vf-text-sec)" }}>
          Agent: <span style={{ color: "var(--vf-purple)" }}>{shortAddr}</span> • Base L2 (Chain 84532)
        </p>
      </div>
    </div>
  );
}
