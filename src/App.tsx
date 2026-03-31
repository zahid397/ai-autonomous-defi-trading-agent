import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { StatusBar } from "@/components/StatusBar";
import Index from "./pages/Index";
import Trades from "./pages/Trades";
import Signals from "./pages/Signals";
import Risk from "./pages/Risk";
import Reputation from "./pages/Reputation";
import Identity from "./pages/Identity";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SidebarProvider>
          <div className="min-h-screen flex w-full">
            <AppSidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <header className="flex items-center border-b bg-card/30">
                <SidebarTrigger className="ml-2" />
                <StatusBar />
              </header>
              <main className="flex-1 p-4 md:p-6 overflow-auto">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/trades" element={<Trades />} />
                  <Route path="/signals" element={<Signals />} />
                  <Route path="/risk" element={<Risk />} />
                  <Route path="/reputation" element={<Reputation />} />
                  <Route path="/identity" element={<Identity />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
