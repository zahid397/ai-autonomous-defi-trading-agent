

# Strykr AI Agent — Full-Stack Plan

## 1. Supabase Database Schema
Create tables via migrations:
- **trades** — action, pair, size, entry_price, stop_loss, take_profit, reason, status, slippage, execution_time, fees, executed_at, kraken_response
- **signals** — pair, signal (BUY/SELL/HOLD), confidence, source, price, generated_at
- **reputation_logs** — win_rate, drawdown, profit_factor, sharpe_ratio, score, status, calculated_at
- **agent_identity** — address, name, metadata, registered_at (for ERC-8004)
- RLS policies for authenticated access

## 2. Frontend Dashboard (React)
### Pages:
- **Dashboard** — Overview with key metrics cards (total trades, win rate, reputation score, risk level), recent trades table, latest signal badge, and a mini P&L chart
- **Trades** — Full trade history table with filters (pair, action, status), trade detail modal, and "Execute Trade" button (calls backend API)
- **Signals** — Latest signal display with confidence gauge, signal history list, and "Generate Signal" trigger
- **Risk Monitor** — Current exposure bar, active positions count, risk level indicator (LOW/MEDIUM/HIGH), and overtrading warnings
- **Reputation** — Score gauge (0-100), breakdown of win rate / drawdown / Sharpe / profit factor, historical reputation chart
- **Agent Identity** — ERC-8004 agent registration status, wallet address display

### Layout:
- Sidebar navigation with icons (dark theme, trading-terminal aesthetic)
- Top bar with connection status indicator (Supabase, PRISM, Kraken)
- Responsive — works on mobile with collapsible sidebar

### Data Flow:
- Frontend fetches from Supabase directly for reads (trades, signals, reputation)
- Action buttons (execute trade, generate signal) call the Fastify backend API endpoints

## 3. Backend Files (Downloadable)
- Generate all Fastify backend files from your spec as a downloadable ZIP
- Includes: server.js, routes, services, repositories, config, utils, seed data, render.yaml

## Design
- Dark theme with accent colors: green for BUY/profit, red for SELL/loss, blue for primary actions
- Trading terminal aesthetic with monospace numbers
- Cards with subtle borders and glass-morphism effects

