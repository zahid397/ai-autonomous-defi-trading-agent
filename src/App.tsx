import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppShell } from "@/components/layout/AppShell";
import { IconSidebar } from "@/components/layout/IconSidebar";
import { TopNav } from "@/components/layout/TopNav";
import { PriceTicker } from "@/components/layout/PriceTicker";
import Dashboard from "./pages/Dashboard";
import Signals from "./pages/Signals";
import Trades from "./pages/Trades";
import Risk from "./pages/Risk";
import Reputation from "./pages/Reputation";
import Identity from "./pages/Identity";
import History from "./pages/History";
import Simulate from "./pages/Simulate";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function AppRoutes() {
  const location = useLocation();
  return (
    <Routes key={location.pathname}>
      <Route path="/" element={<Dashboard />} />
      <Route path="/signals" element={<Signals />} />
      <Route path="/trades" element={<Trades />} />
      <Route path="/risk" element={<Risk />} />
      <Route path="/reputation" element={<Reputation />} />
      <Route path="/identity" element={<Identity />} />
      <Route path="/history" element={<History />} />
      <Route path="/simulate" element={<Simulate />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppShell>
          <IconSidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <TopNav />
            <PriceTicker />
            <main className="flex-1 p-4 md:p-5 overflow-auto">
              <AppRoutes />
            </main>
          </div>
        </AppShell>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
