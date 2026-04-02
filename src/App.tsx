import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { IconSidebar, MobileBottomTabs, type Tab } from "@/components/layout/IconSidebar";
import { TopNav } from "@/components/layout/TopNav";
import { PriceTicker } from "@/components/layout/PriceTicker";
import TSDashboard from "@/pages/TSDashboard";
import TSSignals from "@/pages/TSSignals";
import TSTrade from "@/pages/TSTrade";
import TSRisk from "@/pages/TSRisk";
import TSReputation from "@/pages/TSReputation";
import TSAgent from "@/pages/TSAgent";
import TSHistory from "@/pages/TSHistory";
import TSSimulate from "@/pages/TSSimulate";
import TSSettings from "@/pages/TSSettings";

const queryClient = new QueryClient();

const PAGES: Record<Tab, React.FC> = {
  dashboard: TSDashboard, signals: TSSignals, trade: TSTrade,
  risk: TSRisk, reputation: TSReputation, agent: TSAgent,
  history: TSHistory, simulate: TSSimulate, settings: TSSettings,
};

export default function App() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const Page = PAGES[tab];

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex" style={{ background: "#060B14" }}>
          <IconSidebar active={tab} onChange={setTab} />
          <div className="flex-1 flex flex-col min-w-0 md:ml-[72px]">
            <TopNav />
            <PriceTicker />
            <main className="flex-1 overflow-auto p-4 md:p-5 pb-20 md:pb-5" style={{ position: "relative", zIndex: 1 }}>
              <div key={tab}>
                <Page />
              </div>
            </main>
          </div>
          <MobileBottomTabs active={tab} onChange={setTab} />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
