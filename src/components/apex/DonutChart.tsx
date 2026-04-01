import { useEffect, useState } from "react";

interface Segment {
  name: string;
  pct: number;
  color: string;
}

interface DonutChartProps {
  segments: Segment[];
  size?: number;
  strokeWidth?: number;
}

export function DonutChart({ segments, size = 120, strokeWidth = 14 }: DonutChartProps) {
  const [progress, setProgress] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  useEffect(() => {
    const id = requestAnimationFrame(() => setProgress(1));
    return () => cancelAnimationFrame(id);
  }, []);

  let offset = 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={center} cy={center} r={radius} fill="none" stroke="hsl(214,63%,15%)" strokeWidth={strokeWidth} />
      {segments.map((seg) => {
        const segLen = (seg.pct / 100) * circumference * progress;
        const segOffset = circumference - offset * circumference / 100;
        const dash = `${segLen} ${circumference - segLen}`;
        const el = (
          <circle
            key={seg.name}
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={strokeWidth}
            strokeDasharray={dash}
            strokeDashoffset={segOffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${center} ${center})`}
            style={{ transition: "stroke-dasharray 1.5s ease-out" }}
          />
        );
        offset += seg.pct;
        return el;
      })}
    </svg>
  );
}
