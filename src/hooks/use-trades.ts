import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useTrades(limit = 100) {
  return useQuery({
    queryKey: ["trades", limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("trades")
        .select("*")
        .order("executed_at", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return data;
    },
  });
}

export function useSignals(limit = 50) {
  return useQuery({
    queryKey: ["signals", limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("signals")
        .select("*")
        .order("generated_at", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return data;
    },
  });
}

export function useReputationLogs(limit = 20) {
  return useQuery({
    queryKey: ["reputation_logs", limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reputation_logs")
        .select("*")
        .order("calculated_at", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return data;
    },
  });
}

export function useAgentIdentity() {
  return useQuery({
    queryKey: ["agent_identity"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("agent_identity")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}
