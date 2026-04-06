

# VerifiForge AI — Premium Terminal Rebuild

## What This Does
Overhaul the entire UI into a premium quant-terminal with animated blob backgrounds, scanline effects, ticker tape, hero banner, and a fully working mock backend fallback — matching the screenshots and PDF you provided.

## Changes

### 1. Design Foundation (`src/index.css`)
- Replace current styles with the full design system from your code: Syne + DM Mono fonts, blob morph keyframes, scanline, grid move, pulse ring, glitch, shimmer, ticker animations
- Add all utility classes: `.card`, `.pill-*`, `.btn-primary`, `.btn-ghost`, `.nav-item`, `.table`, `.skeleton`, `.fade-up`, `.slide-in`, `.modal`, `.grid-bg`, `.ticker-wrap`
- CSS variables: `--bg: #060910`, `--surface: #0B0F1A`, `--card: #0D1320`, `--cyan`, `--green`, `--red`, `--amber`

### 2. Background & Layout Components
- **`src/components/vf/BlobBackground.tsx`** — fixed full-screen layer with 3 morphing gradient blobs + grid overlay + scanline
- **`src/components/vf/TickerTape.tsx`** — auto-scrolling horizontal ticker showing latest decisions with colored action dots
- **`src/components/vf/HeroBanner.tsx`** — hero section with internal blob, grid overlay, agent status, address, live dot, connection status
- **`src/components/vf/StatusPill.tsx`** — reusable pill for BUY/SELL/HOLD/RUNNING/ONLINE etc.
- **`src/components/vf/MetricCard.tsx`** — card with skeleton loading, fade-up animation, color accent
- **`src/components/vf/AlertBanner.tsx`** — degraded mode warning banner
- **`src/components/vf/CopyButton.tsx`** — clipboard copy with checkmark feedback

### 3. App Shell (`src/App.tsx`)
- Add `BlobBackground` as fixed layer behind everything
- Add `TickerTape` between top nav and content area, fed by decisions from store
- Upgrade sidebar nav items to use `.nav-item` class with left-border active state
- Add "Agent" tab (5th tab) for settings/agent config

### 4. Dashboard (`src/pages/VFDashboard.tsx`)
- Add `HeroBanner` at top with agent name, address, connection dot, status pills
- Add `AlertBanner` when backend is degraded
- Upgrade metric cards with skeleton loading states and staggered fade-up delays
- Add "Auto-scroll" toggle and "Export CSV" button to terminal footer
- All buttons (Engage/Halt, Sync PRISM, Run Backtest) remain functional with log feedback

### 5. Decisions (`src/pages/VFDecisions.tsx`)
- Add search/filter bar: symbol text input + BUY/SELL/HOLD filter pills
- Add "Analyze with AI" button on each decision card (switches to chat tab with pre-filled query)
- Add count badge in header + "last updated" timestamp

### 6. Artifacts — Scanner Effect
- Make artifact cards expandable (click to toggle detail view)
- On expand: show full hash, validation hash, raw_data fields, nonce, slippage
- Animate a glowing cyan scanline across the card on expansion
- Add "Verify On-Chain" and "Download JSON" buttons in expanded view

### 7. Chat (`src/pages/VFChat.tsx`)
- Add "Data Science Core" status bar at top (PRISM nodes synced, market sentiment pill)
- Ensure newline support in messages
- Quick action prompts upgraded with pill styling

### 8. Agent/Settings (`src/pages/VFSettings.tsx`)
- Identity card: agent address, reputation score, total trades
- Toggles: Autonomous Execution, High-Frequency Mode
- Slider: Risk Threshold (0-100)
- "Force Buy" / "Force Sell" buttons with confirm modal
- Theme swatches section: Cyan, Purple, Emerald, Amber (updates `--cyan` CSS variable)
- Dynamic PnL warning card when HF mode is on

### 9. Mock Backend (`src/lib/api.ts`)
- Already has fallback — enhance with the richer mock data from user's snippet (momentum, risk_score, reasoning fields on decisions; validation_hash, raw_data on artifacts)
- Add 4-second timeout race for all API calls
- Console warn on fallback activation

## Technical Details
- No new npm dependencies needed (Syne/DM Mono via Google Fonts CSS import)
- All animations via CSS keyframes in index.css
- Zustand store extended with `accentColor` field for theme swatches
- Blob animations use `border-radius` morphing + `filter: blur()` for organic feel
- Scanner effect: CSS pseudo-element with `translateY` animation on `.card-expanding` class

## Implementation Order
1. `index.css` — full design system replacement
2. Shared components (BlobBackground, TickerTape, HeroBanner, StatusPill, MetricCard, etc.)
3. `App.tsx` — shell with blob bg + ticker + 5-tab nav
4. Dashboard + Decisions pages
5. Artifacts (expandable + scanner) + Chat + Agent/Settings

