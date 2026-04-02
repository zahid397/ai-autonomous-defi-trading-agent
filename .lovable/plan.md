

# APEX AI — Complete Frontend Simulator Rebuild

## Overview
Full rewrite of the app into a self-running sci-fi trading dashboard simulator. Zero backend calls — all data generated via intervals and random walks. 9 pages, icon sidebar, topbar with live clock, auto-scrolling price ticker.

## What Changes

### Delete / Replace
- Remove all Supabase data fetching (`use-trades.ts` hooks)
- Replace `AppSidebar.tsx`, `StatusBar.tsx`, `MetricCard.tsx`, `NavLink.tsx`
- Replace all 7 existing pages
- Rewrite `App.tsx` — tab-based navigation (no react-router needed for main nav, but keep BrowserRouter for URL sync)
- Rewrite `index.css` and `tailwind.config.ts` with new design tokens

### New Files (~25 files)

**Core Engine:**
- `src/config/mockData.ts` — price random walk (3s), signal generator (6s weighted BUY 45/SELL 30/HOLD 25), auto-trade executor (8s), reputation calculator, risk checker. All exported as functions + React hooks with interval cleanup.

**Hooks:**
- `src/hooks/useCountUp.ts` — animate number 0→target
- `src/hooks/useTypewriter.ts` — character-by-character text
- `src/hooks/useLivePrices.ts` — price state with 3s drift intervals

**Brand + Layout (4 files):**
- `ApexLogo.tsx` — hexagon SVG with cyan gradient + glow filter
- `IconSidebar.tsx` — 72px fixed sidebar, 9 Lucide icons, tooltip on hover, active glow state, bottom agent status pill
- `TopNav.tsx` — 60px sticky bar with logo wordmark, system status pill (pulsing green), live clock (1s), bell+badge, avatar "J.REED"
- `PriceTicker.tsx` — 32px scrolling bar, 5 pairs, prices from useLivePrices, flash on update, seamless loop via duplicated content + CSS animation

**Pages (9 files):**
1. `TSDashboard.tsx` — System health: 6 metric cards (countUp), service health table, platform stats, activity terminal (auto-log every 5s, mac dots bar, max 20 lines)
2. `TSSignals.tsx` — 5 pair pills, hero signal (80px Orbitron, auto-changes 6s, glow pulse), confidence bar, RSI/MACD/TREND cards, live feed table (new row every 6s, max 12)
3. `TSTrade.tsx` — Left: intent generator with result card. Right: terminal-style execute panel with BUY/SELL toggle, inputs, execute button with mock 800ms animation
4. `TSRisk.tsx` — Connection status pills, "TRADING ACTIVE" hero with shield + pulse rings, 4 risk metrics (2x2), PRISM intelligence bars
5. `TSReputation.tsx` — SVG circle score ring (stroke-dasharray, countUp 0→82), "ELITE AGENT" gradient text, 4 metric cards, 20 trade history bars (green/red)
6. `TSAgent.tsx` — AI decision engine page (distinct from dashboard): pair selector, hero signal + chart (SVG random walk with stroke animation), AI reasoning panel, 3 agents, performance stats, execute button
7. `TSHistory.tsx` — Auto-populated trade log, limit pills, dark table with stagger entrance, empty state with blinking cursor
8. `TSSimulate.tsx` — Mission control: gradient launch button (always animating), typewriter terminal output (14 steps, timed), screen flash, 4 result cards slide up, auto-runs 1.5s after mount
9. `Settings.tsx` — Tab-based settings (agent config, appearance, network), toggles/sliders, save button with animation

### Design System
- **CSS Variables** in `index.css`: all colors as specified (#060B14 bg, #0A1220 panel, #00E5FF cyan, #00FF88 green, etc.)
- **Fonts**: Google Fonts import for Orbitron, JetBrains Mono, Exo 2
- **Background**: dot grid via radial-gradient, fixed glow orbs (pseudo-elements on body, pointer-events:none)
- **Keyframes**: scanLine, pulseCyan, pulseDot, hologram, typewriter, blinkCursor, tickerScroll, gridScroll, glowPulse, gradientShift
- **Tailwind config**: extend with apex color tokens, font families, animation utilities

### Critical Rules
- **No `bg-white` anywhere** — all panels use inline `style={{ background: "#0A1220", border: "1px solid #0E2040" }}`
- **No shadcn `<Card>` component** — plain `<div>` with inline dark styles
- **Dashboard ≠ Agent page**: Dashboard = system health metrics + terminal log. Agent = AI signal brain + chart + execute
- All intervals clean up on unmount via useEffect return

### App.tsx Architecture
- `useState<Tab>` for current page
- Render: `<TopNav>` + `<PriceTicker>` + `<IconSidebar>` + content area with `key={tab}` for remount transitions
- Mobile: sidebar becomes slide-out drawer, bottom tab bar for 5 main pages

## Implementation Order
Due to the massive scope (~25 files), implementation will proceed in batches:

1. **Foundation** — `index.css`, `tailwind.config.ts`, `mockData.ts`, hooks (countUp, typewriter, livePrices)
2. **Shell** — `ApexLogo`, `IconSidebar`, `TopNav`, `PriceTicker`, `App.tsx`
3. **Pages batch 1** — Dashboard, Signals, Agent (the 3 most visually complex)
4. **Pages batch 2** — Trade, Risk, Reputation
5. **Pages batch 3** — History, Simulate, Settings

## Technical Notes
- `recharts` already installed — can use for charts if needed, but SVG-based custom charts preferred for the sci-fi look
- `lucide-react` already installed for all icons
- No new npm dependencies needed
- Existing shadcn UI components (tooltip, etc.) can still be used for utility — just not Card

