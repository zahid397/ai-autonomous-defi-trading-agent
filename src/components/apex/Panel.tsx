import { ReactNode } from "react";
import { MoreHorizontal } from "lucide-react";

interface PanelProps {
  title: string;
  badge?: string;
  children: ReactNode;
  className?: string;
}

export function Panel({ title, badge, children, className = "" }: PanelProps) {
  return (
    <div className={`relative overflow-hidden rounded-lg border border-border bg-panel panel-scan panel-glow ${className}`}>
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="font-orbitron font-bold text-[10px] text-text-secondary tracking-[0.2em] uppercase">
            {title}
          </span>
          {badge && (
            <span className="font-orbitron font-semibold text-[9px] px-2 py-0.5 rounded border text-cyan"
              style={{ background: "rgba(0,229,255,0.1)", borderColor: "rgba(0,229,255,0.25)" }}>
              {badge}
            </span>
          )}
        </div>
        <MoreHorizontal size={14} className="text-text-muted" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
