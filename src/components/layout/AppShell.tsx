import { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen w-full apex-grid-bg relative" style={{ background: "hsl(var(--page))" }}>
      <div className="apex-orb-tl" />
      <div className="apex-orb-br" />
      <div className="apex-orb-center" />
      <div className="relative z-10 flex min-h-screen w-full">{children}</div>
    </div>
  );
}
