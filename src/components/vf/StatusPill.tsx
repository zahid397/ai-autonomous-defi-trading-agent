const PILL_MAP: Record<string, string> = {
  BUY: "pill-cyan", SELL: "pill-red", HOLD: "pill-amber",
  RUNNING: "pill-green", STOPPED: "pill-red",
  ONLINE: "pill-green", OFFLINE: "pill-red", DEGRADED: "pill-amber",
  ACTIVE: "pill-green", FALLBACK: "pill-amber",
  "DRY RUN": "pill-amber", LOW: "pill-green", MEDIUM: "pill-amber", HIGH: "pill-red",
};

export function StatusPill({ status }: { status: string }) {
  const key = (status || "").toUpperCase().replace(/_/g, " ");
  return <span className={`pill ${PILL_MAP[key] || "pill-amber"}`}>{key}</span>;
}
