export function LiveDot({ color = "var(--vf-green)", pulse = true }: { color?: string; pulse?: boolean }) {
  return (
    <span className="relative inline-flex" style={{ width: 8, height: 8 }}>
      {pulse && (
        <span className="absolute inset-0 rounded-full" style={{ background: color, animation: "ringPulse 1.5s ease-out infinite" }} />
      )}
      <span className="block rounded-full" style={{ width: 8, height: 8, background: color }} />
    </span>
  );
}
