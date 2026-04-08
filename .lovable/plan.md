

# Animation Cleanup + Hover Glow + Loading Skeleton

## Problem
Multiple CSS classes are referenced in components but never defined in `index.css`: `hover-lift`, `hover-glow`, `breathe`, `float-anim`, `orbit-ring`, `glitch-text`, `fade-in-scale`, `slide-in-right`, `animate-slide-up`, `card-expanding`. These cause dead/broken styling. Additionally, metric cards need a subtle hover glow and the dashboard needs a skeleton loading state.

## Changes

### 1. `src/index.css` — Add missing classes as clean, subtle effects
- `.hover-glow` — on hover, add a faint `box-shadow` glow using `--vf-cyan-glow` (no movement)
- `.fade-in-scale` — simple `fadeIn 0.3s` (no scale bounce)
- Remove references to `breathe`, `float-anim`, `orbit-ring`, `glitch-text`, `slide-in-right`, `hover-lift`, `animate-slide-up`, `card-expanding` — do NOT define them; instead remove them from components
- Add `.vf-card:hover` subtle glow: `box-shadow: 0 0 20px rgba(6,182,212,0.06)` for metric cards

### 2. `src/pages/VFChat.tsx` — Remove dead animation classes
- Remove `breathe` class from Bot icon container
- Remove `float-anim` class from empty state Bot icon
- Remove `orbit-ring` div entirely (the dashed ring around Bot icon)
- Remove `glitch-text` class from heading — just plain text
- Change `slide-in-right` to `fade-up` for user messages
- Remove `hover-lift` from message bubbles
- Remove `hover-glow` from quick action buttons (keep the inline `hover:scale-[1.03]`)

### 3. `src/pages/VFDashboard.tsx` — Remove dead classes + add skeleton
- Remove `hover-lift` from master switch div
- Remove `hover-glow` from quick action buttons
- Add a proper skeleton loading state: when `loading` is true, show skeleton placeholders for HeroBanner, metric cards, and chart area instead of the real content

### 4. `src/pages/VFSettings.tsx` — Remove dead classes
- Remove `hover-lift` from vault card
- Remove `hover-glow` from Force BUY/SELL buttons
- Change `fade-in-scale` to `fade-up` for HF warning

### 5. `src/pages/VFDecisions.tsx` — Remove dead class
- Remove `card-expanding` class reference from artifact cards

### 6. `src/components/vf/VFMetricCard.tsx` — Add hover glow
- Add subtle hover glow effect via inline style or by using the `.vf-card` class which will get the new hover glow

## Result
- Zero undefined CSS classes in the codebase
- All animations are clean, single-trigger, purposeful
- Metric cards get a subtle cyan glow on hover
- Dashboard shows skeleton placeholders during initial load
- No looping/distracting animations on content elements

