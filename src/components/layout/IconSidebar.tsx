import {
  LayoutDashboard, Clock, Terminal, User, BarChart2,
  TrendingUp, Settings, Shield, LogOut, Play
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { ApexLogo } from "@/components/brand/ApexLogo";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Clock, label: "History", path: "/history" },
  { icon: Terminal, label: "Signals", path: "/signals" },
  { icon: User, label: "Agent", path: "/identity" },
  { icon: BarChart2, label: "Trades", path: "/trades" },
  { icon: TrendingUp, label: "Analytics", path: "/reputation" },
  { icon: Shield, label: "Risk", path: "/risk" },
  { icon: Play, label: "Simulate", path: "/simulate" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function IconSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="w-[72px] shrink-0 flex flex-col items-center border-r border-border h-screen sticky top-0 z-30"
      style={{ background: "hsl(var(--sidebar-background))" }}>
      <div className="pt-4 pb-2">
        <ApexLogo size={38} />
      </div>
      <div className="w-12 h-px bg-border my-2" />

      <nav className="flex-1 flex flex-col items-center gap-1 py-2">
        {NAV_ITEMS.map(({ icon: Icon, label, path }) => {
          const active = location.pathname === path;
          return (
            <Tooltip key={path} delayDuration={100}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => navigate(path)}
                  className={`w-[52px] h-[52px] flex items-center justify-center rounded-[10px] transition-all duration-200 ${
                    active
                      ? "bg-cyan/[0.12] border border-cyan/20 text-cyan shadow-[0_0_12px_rgba(0,229,255,0.2)]"
                      : "text-text-muted hover:text-cyan hover:bg-cyan/[0.08]"
                  }`}
                >
                  <Icon size={22} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right" className="bg-card-elevated border-border text-foreground font-exo text-xs">
                {label}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </nav>

      <div className="pb-4">
        <Tooltip delayDuration={100}>
          <TooltipTrigger asChild>
            <button className="w-[52px] h-[52px] flex items-center justify-center rounded-[10px] text-text-muted hover:text-red-alert transition-colors">
              <LogOut size={22} />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="bg-card-elevated border-border text-foreground font-exo text-xs">
            Log Out
          </TooltipContent>
        </Tooltip>
      </div>
    </aside>
  );
}
