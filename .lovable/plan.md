

# APEX AI — Futuristic Trading Dashboard Rebuild

This is a complete UI overhaul: replacing the current Strykr dashboard with a sci-fi "APEX AI" simulator using all mock data, no backend calls.

## Scope

**Full rewrite** of: index.css, tailwind.config.ts, App.tsx, all pages (8 total), sidebar, top nav, and ~15 new components. Remove all Supabase data fetching — everything is mock/animated.

## Architecture

### New Files to Create

**Config & Hooks:**
- `src/config/mockData.ts` — all mock data generators (trades, signals, prices, agents, portfolio)
- `src/hooks/useCountUp.ts` — animated number counter
- `src/hooks/useTypewriter.ts` — typewriter text effect
- `src/hooks/useLiveData.ts` — intervals for live-updating mock data (chart ticks, latency, signals)

**Brand:**
- `src/components/brand/ApexLogo.tsx` — SVG logo with gradient + glow filter

**Layout:**
- `src/components/layout/AppShell.tsx` — root layout with grid bg, glow orbs, scan lines
- `src/components/layout/IconSidebar.tsx` — 72px icon-only sidebar with tooltips, active glow states
- `src/components/layout/TopNav.tsx` — system status pill, clock, user profile, search/bell icons
- `src/components/layout/PriceTicker.tsx` — scrolling crypto ticker bar

**UI Primitives:**
- `src/components/apex/Panel.tsx` — base panel with scan line, top cyan glow line, header
- `src/components/apex/MetricCard.tsx` — glowing metric card with icon, value, sparkline
- `src/components/apex/Sparkline.tsx` — tiny SVG line chart
- `src/components/apex/DonutChart.tsx` — animated SVG donut with segments
- `src/components/apex/AreaChart.tsx` — main SVG area chart with tooltip, live updates
- `src/components/apex/ProgressBar.tsx` — cyan gradient progress bar
- `src/components/apex/GlowButton.tsx` — gradient button with glow effects
- `src/components/apex/HexButton.tsx` — hexagonal symbol selector
- `src/components/apex/TerminalText.tsx` — typewriter terminal output
- `src/components/apex/StatusBadge.tsx` — pulsing status pill

**Pages (8):**
1. `Dashboard.tsx` — 4 metric cards + main chart + agents table + portfolio/security/latency panels
2. `Signals.tsx` — symbol cards, hero signal with hologram, live feed table
3. `Trades.tsx` — trade intent generator + execute terminal
4. `RiskMonitor.tsx` — status pills, hero banner, 4 risk metrics, PRISM intelligence bars
5. `Reputation.tsx` — hexagonal score viz, 4 metrics, trade history bars
6. `AgentIdentity.tsx` — holographic ID card, registry panels, validation artifacts
7. `History.tsx` — terminal-style trade log table with filters
8. `Simulate.tsx` — mission control pipeline with launch button, step-by-step terminal output, results

### Files to Rewrite
- `src/index.css` — full design system (colors, fonts, animations, grid bg, glow orbs)
- `tailwind.config.ts` — new color tokens, fonts (Orbitron, Exo 2, JetBrains Mono), animations
- `src/App.tsx` — new shell with IconSidebar + TopNav + PriceTicker + page routes (8 pages)

### Files to Remove/Replace
- `src/components/AppSidebar.tsx` → replaced by IconSidebar
- `src/components/StatusBar.tsx` → replaced by TopNav
- `src/components/MetricCard.tsx` → replaced by apex/MetricCard
- `src/hooks/use-trades.ts` → replaced by useLiveData (no Supabase)

## Design System

- **Background**: #060B14 with animated grid lines and 3 ambient glow orbs
- **Panels**: #0A1220 with scan line animation, top cyan glow line
- **Colors**: Cyan #00E5FF primary, Green #00FF88 positive, Red #FF2D55 alert, Purple #7B2FFF accent
- **Fonts**: Orbitron (display/labels), JetBrains Mono (data), Exo 2 (body)
- **All animations**: scanLine, pulseCyan, pulseDot, hologram, typewriter, countUp, barGrow, ringDraw, tickerScroll, gridScroll

## Key Behaviors
- All data is mock — random walks, intervals, no API calls
- Chart updates every 2s, latency every 1s, signals every 5s
- Numbers animate with countUp on mount
- Simulate page auto-runs 1.5s after load with step-by-step terminal
- Ticker scrolls continuously with 5 crypto pairs

## Responsive
- Desktop: full layout with 72px sidebar
- Tablet: sidebar collapses to 56px
- Mobile (<768px): single column, reduced chart heights

## Implementation Order
1. Design system (CSS + Tailwind config + fonts)
2. Brand + layout components (logo, sidebar, topnav, ticker, panel)
3. UI primitives (sparkline, donut, area chart, progress, buttons)
4. Hooks (countUp, typewriter, liveData, mockData)
5. Dashboard page (most complex — chart + agents + 3 bottom panels)
6. Remaining 7 pages
7. App.tsx routing update

