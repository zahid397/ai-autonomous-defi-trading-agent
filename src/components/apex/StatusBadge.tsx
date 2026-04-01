interface StatusBadgeProps {
  label: string;
  variant?: "active" | "inactive" | "warning" | "danger";
}

const VARIANTS = {
  active: { bg: "rgba(0,255,136,0.1)", border: "rgba(0,255,136,0.3)", text: "text-neon-green", dot: "bg-neon-green" },
  inactive: { bg: "rgba(58,90,122,0.1)", border: "rgba(58,90,122,0.3)", text: "text-text-muted", dot: "bg-text-muted" },
  warning: { bg: "rgba(255,214,0,0.1)", border: "rgba(255,214,0,0.3)", text: "text-gold", dot: "bg-gold" },
  danger: { bg: "rgba(255,45,85,0.1)", border: "rgba(255,45,85,0.3)", text: "text-red-alert", dot: "bg-red-alert" },
};

export function StatusBadge({ label, variant = "active" }: StatusBadgeProps) {
  const v = VARIANTS[variant];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-orbitron font-semibold text-[9px] tracking-[0.1em] ${v.text}`}
      style={{ background: v.bg, border: `1px solid ${v.border}` }}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${v.dot}`} style={{ animation: "pulseDot 2s infinite" }} />
      {label}
    </span>
  );
}
