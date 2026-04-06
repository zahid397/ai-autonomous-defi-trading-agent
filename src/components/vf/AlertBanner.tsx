export function AlertBanner({ message, type = "amber" }: { message: string; type?: "amber" | "red" | "green" }) {
  const colorMap = { amber: "var(--vf-amber)", red: "var(--vf-red)", green: "var(--vf-green)" };
  const rgbMap = { amber: "245,158,11", red: "239,68,68", green: "16,185,129" };
  const c = colorMap[type];
  return (
    <div className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-[13px]" style={{ background: `rgba(${rgbMap[type]},0.08)`, border: `1px solid rgba(${rgbMap[type]},0.2)`, color: c }}>
      <span>⚠</span><span>{message}</span>
    </div>
  );
}
