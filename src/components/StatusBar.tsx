import { Circle } from "lucide-react";

interface StatusIndicatorProps {
  label: string;
  connected: boolean;
}

function StatusIndicator({ label, connected }: StatusIndicatorProps) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <Circle
        className={`h-2 w-2 fill-current ${connected ? "text-profit" : "text-loss"}`}
      />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}

export function StatusBar() {
  return (
    <div className="flex items-center gap-4 px-4 py-2 border-b bg-card/50">
      <StatusIndicator label="Cloud" connected={true} />
      <StatusIndicator label="PRISM" connected={false} />
      <StatusIndicator label="Kraken" connected={false} />
      <div className="ml-auto text-xs text-muted-foreground font-mono">
        {new Date().toLocaleTimeString()}
      </div>
    </div>
  );
}
