<h1 align="center">Cute Icons</h1>

<p align="center">
  554 animated SVG icons whose parts move on real spring physics, in four styles, with optional spatial sound.
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
    <img alt="Sixteen animated icons, one from each category: bell, compass, paper plane, camera, folder, gift, storm cloud, robot, scissors, coffee cup, rocket, cat, alarm clock, basketball, atom and party popper" src="assets/readme/hero-light.svg" width="712">
  </picture>
</p>

> Cute Icons was called Springicons until December 2026. The components keep their `SpringIcon` names.

Every icon is drawn as separate layers (a bell's body and its clapper, a gift's box and its lid), and each layer has its own pivot point and spring. When you hover or click, the layers move through a short sequence (wind up, move, overshoot, settle), so a bell swings while its clapper lags behind and a gift lid pops off and lands back on.

## Four styles from one drawing

Each icon is drawn once. Outline, Solid, Duotone and Glass are generated from that drawing, and the motion is the same in every style.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/styles-dark.svg">
    <img alt="Heart, lock, trash can, envelope, light bulb and umbrella shown in the Outline, Solid, Duotone and Glass styles, animating together" src="assets/readme/styles-light.svg" width="574">
  </picture>
</p>

## Parts that move on their own

Up close: the bell's clapper trails the bell, the rocket's flame flares as it launches, the gift's lid pops, and the hourglass flips over.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/closeup-dark.svg">
    <img alt="Large animated bell, rocket, gift and hourglass" src="assets/readme/closeup-light.svg" width="712">
  </picture>
</p>

These previews loop on their own. In the playground (`bun run dev`) the icons play when you hover or click them, with sound.

## What's included

- **554 icons in 16 categories**: essentials, arrows and navigation, communication, media and audio, files, commerce, weather and nature, devices, tools, food and drink, travel, people and faces, home, sports and games, health and science, celebration
- **4 styles** generated from every icon: `outline`, `solid` (with cut-out negative space), `duotone` and `glass`
- **25 motion presets** (swing, lid pop, launch, shutter snap, pendulum, flip and more) driven by springs on 7 channels: move x, move y, rotate, scale x, scale y, skew and opacity
- **16 generated sound effects** made with Web Audio, panned left or right to match where the icon sits on screen
- **React and plain JavaScript APIs**
- **A playground** with search, category filters, a four-style sampler, live spring sliders, a pivot-point overlay and copyable code

## Quick start

```bash
bun install
bun run dev        # playground at http://localhost:5173
```

## Scripts

```bash
bun run dev               # Start the playground
bun run validate          # Check all 554 icon definitions and render each in all 4 styles
bun run build             # Type-check and build the production bundle
bun run readme:previews   # Regenerate the animated SVGs in assets/readme
```

## Usage

### React

```tsx
import { SpringIcon, getIcon } from './src';

const bell = getIcon('bell')!;

export function NotificationBell() {
  return <SpringIcon icon={bell} styleVariant="glass" size={28} trigger="both" sound />;
}
```

`trigger` is `'hover'`, `'click'`, `'both'` or `'manual'`. With `'manual'`, pass a `playRef` and call `playRef.current()` yourself.

### Plain JavaScript

```ts
import { mountSpringIcon, getIcon } from './src';

const handle = mountSpringIcon(document.querySelector('#bell')!, getIcon('bell')!, {
  style: 'duotone',
  size: 24,
  sound: true,
  trigger: 'both'
});

handle.play();     // play it from code
handle.destroy();  // remove listeners and markup
```

### Static SVG

```ts
import { renderIconSvgMarkup, getIcon } from './src';

const svg = renderIconSvgMarkup(getIcon('heart')!, 'solid', { size: 32 });
```

Icons use `currentColor`, so they take the text color of whatever they sit in.

## How the README previews are made

GitHub doesn't run JavaScript in a README, so [`scripts/build-readme-previews.ts`](scripts/build-readme-previews.ts) runs the same spring code the library uses at 60 frames per second and writes the result out as CSS keyframes inside each SVG. A light and a dark version of each image are generated, and GitHub picks the one that matches your theme.
