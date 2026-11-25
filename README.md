# Springicons

**554 handcrafted animated SVG icons (2,216 style variants)** powered by a pose-driven multi-stage spring physics engine, 4 automatic visual styles (**Outline**, **Solid**, **Duotone**, **Glass**), and procedural spatial Web Audio.

## Highlights

- **554 unique rigged icons** across **16 categories** (`100%` multi-layer rigged with semantic pivots)
- **4 visual styles** rendered automatically from every `IconDef`: `outline`, `solid` (with SVG `<mask>` negative-space cutouts), `duotone`, and `glass`
- **Pose-driven 7-DOF spring physics** (`tx`, `ty`, `rot`, `sx`, `sy`, `skewX`, `opacity`) with anticipation → action → follow-through → settle stages, grounded anchors, and zero-rewind symmetric rotations
- **16 procedural spatial Web Audio foley profiles** with stereo panning tied to viewport position and motion sweep
- **React & Vanilla JS APIs** plus an interactive Vite playground with search, category filtering, 4-style sampler, live spring sliders, rig pivot overlay, and code export

## Quick Start

```bash
bun install
bun run dev
```

## Scripts

```bash
bun run validate   # Validate all 554 icon definitions and 4-style SVG rendering
bun run build      # Type-check (tsc --noEmit) and build production bundle
bun run dev        # Launch interactive icon explorer at http://localhost:5173
```

## Library Usage

```tsx
import { SpringIcon, getIcon } from './src';

const bell = getIcon('bell')!;

export function NotificationBell() {
  return <SpringIcon icon={bell} styleVariant="glass" size={28} trigger="both" sound />;
}
```
