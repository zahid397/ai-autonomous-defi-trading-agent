

# Fix Animations — Smooth & Subtle, Not Overwhelming

## Problem
The current UI has too many competing animations running simultaneously: morphing blobs, orbiting rings, glitch text, particles drifting, grid moving, scanlines sweeping, wave dividers pulsing, and elements floating. This creates visual chaos instead of a premium feel.

## Approach
Reduce and refine — keep the dark sci-fi aesthetic but make animations subtle, smooth, and purposeful. Only one or two ambient effects in the background; page content uses simple fade-in on mount only (not continuously looping).

## Changes

### 1. `src/index.css` — Tone Down Animations
- **Slow down blob morphs** — increase durations to 30-40s, reduce scale variation to ±2% (currently ±10%)
- **Remove grid movement** — make `.grid-bg` static (remove `gridMove` animation), reduce opacity to 0.15
- **Remove glitch text** — replace `.glitch-text` with no animation (just the text)
- **Simplify scanline** — slow to 12s, reduce opacity to 0.08
- **Remove orbit ring animations** — they compete with blobs
- **Remove particle drift** — too many moving elements
- **Simplify `fadeUp`** — reduce distance from 32px to 16px, keep 0.5s duration
- **Remove `float`, `floatSlow`, `breathe`** animations from utility classes
- **Keep `shimmer`** for skeleton loading (functional)
- **Keep `ticker`** for price tape (functional)
- **Simplify `ringPulse`** — reduce max scale from 2.5 to 1.8
- **Remove `.vf-card-glow::before` borderGlow animation** — use a static subtle gradient border instead
- **Remove hover transforms** on `.nav-item` (the translateX) — keep only color/bg change
- **Remove `.hover-lift` translateY** — keep just subtle box-shadow on hover

### 2. `src/components/vf/BlobBackground.tsx` — Fewer Elements
- Keep only 2 blobs (cyan + indigo), remove green and purple blobs
- Remove all 5 floating particles
- Keep scanline but with reduced opacity
- Keep static grid (no animation)

### 3. `src/components/vf/HeroBanner.tsx` — Clean & Still
- Remove orbit rings container entirely
- Remove floating particles inside banner
- Remove glitch-text class from heading
- Keep 1 subtle blob inside (cyan only), remove other 2
- Remove wave-divider

### 4. Touch-up Pages
- In `VFDashboard.tsx`, `VFChat.tsx`, `VFDecisions.tsx`, `VFSettings.tsx`: ensure fade-up classes only trigger once on mount (they already use `both` fill-mode, which is correct). No continuous looping animations on content elements.

## Result
- Background: 2 slow-morphing blobs + faint static grid + very subtle scanline
- Content: single smooth fade-in on mount, no looping animations on text/cards
- Interactions: simple color transitions on hover, no translateY lifts
- Functional animations preserved: ticker tape, skeleton shimmer, progress bars

