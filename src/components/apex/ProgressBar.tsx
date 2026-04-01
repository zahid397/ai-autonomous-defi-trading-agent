interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  height?: number;
}

export function ProgressBar({ value, max = 100, color, height = 10 }: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="w-full rounded-full overflow-hidden" style={{ height, background: "hsl(214,63%,15%)" }}>
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{
          width: `${pct}%`,
          background: color || "linear-gradient(90deg, hsl(187,100%,50%), hsl(152,100%,50%))",
          boxShadow: "0 0 8px rgba(0,229,255,0.4)",
        }}
      />
    </div>
  );
}
