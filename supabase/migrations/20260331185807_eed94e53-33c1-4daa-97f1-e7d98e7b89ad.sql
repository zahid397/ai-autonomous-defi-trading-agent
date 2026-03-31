
-- Create trades table
CREATE TABLE public.trades (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  action TEXT NOT NULL CHECK (action IN ('BUY', 'SELL')),
  pair TEXT NOT NULL,
  size NUMERIC NOT NULL,
  entry_price NUMERIC,
  stop_loss NUMERIC,
  take_profit NUMERIC,
  reason TEXT,
  status TEXT NOT NULL DEFAULT 'EXECUTED',
  slippage NUMERIC,
  execution_time TEXT,
  fees NUMERIC,
  executed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  kraken_response JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.trades ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Trades are publicly readable" ON public.trades FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert trades" ON public.trades FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update trades" ON public.trades FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete trades" ON public.trades FOR DELETE TO authenticated USING (true);

-- Create signals table
CREATE TABLE public.signals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  pair TEXT NOT NULL,
  signal TEXT NOT NULL CHECK (signal IN ('BUY', 'SELL', 'HOLD')),
  confidence NUMERIC,
  source TEXT,
  price NUMERIC,
  generated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.signals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Signals are publicly readable" ON public.signals FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert signals" ON public.signals FOR INSERT TO authenticated WITH CHECK (true);

-- Create reputation_logs table
CREATE TABLE public.reputation_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  win_rate NUMERIC,
  drawdown NUMERIC,
  profit_factor NUMERIC,
  sharpe_ratio NUMERIC,
  score NUMERIC,
  total_trades INTEGER DEFAULT 0,
  status TEXT DEFAULT 'NO_DATA',
  calculated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.reputation_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Reputation logs are publicly readable" ON public.reputation_logs FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert reputation logs" ON public.reputation_logs FOR INSERT TO authenticated WITH CHECK (true);

-- Create agent_identity table
CREATE TABLE public.agent_identity (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  address TEXT NOT NULL UNIQUE,
  name TEXT,
  metadata JSONB,
  registered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.agent_identity ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Agent identity is publicly readable" ON public.agent_identity FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert agent identity" ON public.agent_identity FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update agent identity" ON public.agent_identity FOR UPDATE TO authenticated USING (true);
