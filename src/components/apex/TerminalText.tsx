import { useState, useEffect } from "react";

interface Step {
  delay: number;
  text: string;
  color: string;
}

interface TerminalTextProps {
  steps: Step[];
  running: boolean;
  onComplete?: () => void;
}

const COLOR_MAP: Record<string, string> = {
  "cyan": "text-cyan",
  "neon-green": "text-neon-green",
  "purple": "text-purple",
  "gold": "text-gold",
  "text-secondary": "text-text-secondary",
};

export function TerminalText({ steps, running, onComplete }: TerminalTextProps) {
  const [visible, setVisible] = useState<number>(0);

  useEffect(() => {
    if (!running) {
      setVisible(0);
      return;
    }
    const timers: NodeJS.Timeout[] = [];
    steps.forEach((step, i) => {
      timers.push(setTimeout(() => {
        setVisible(i + 1);
        if (i === steps.length - 1) onComplete?.();
      }, step.delay));
    });
    return () => timers.forEach(clearTimeout);
  }, [running, steps, onComplete]);

  return (
    <div className="font-mono text-[13px] leading-relaxed space-y-0.5">
      {steps.slice(0, visible).map((step, i) => (
        <div key={i} className={COLOR_MAP[step.color] || "text-text-secondary"} style={{ animation: "fadeIn 0.3s ease-out" }}>
          {step.text}
        </div>
      ))}
      {running && visible < steps.length && (
        <span className="inline-block w-2 h-4 bg-cyan" style={{ animation: "blinkCursor 1s infinite" }} />
      )}
    </div>
  );
}
