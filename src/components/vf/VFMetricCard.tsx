export function VFMetricCard({ label, value, sub, color, loading, delay = 0 }: {
  label: string; value?: string | number; sub?: string; color?: string; loading?: boolean; delay?: number;
}) {
  return (
    <div className="vf-card fade-up" style={{ padding: "18px 20px", animationDelay: `${delay}s` }}>
      <div className="text-[10px] uppercase tracking-[0.1em] mb-2 font-semibold" style={{ color: "var(--vf-text-muted)" }}>{label}</div>
      {loading ? (
        <div className="skeleton" style={{ height: 28, width: "60%" }} />
      ) : (
        <div className="text-2xl font-extrabold tracking-tight" style={{ color: color || "var(--vf-text)" }}>{value ?? "—"}</div>
      )}
      {sub && !loading && <div className="text-[11px] mt-1" style={{ color: "var(--vf-text-sec)" }}>{sub}</div>}
    </div>
  );
}
