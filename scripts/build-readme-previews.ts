/**
 * Bakes the real spring engine's motion for a few icons into looping, CSS-animated SVG sheets
 * for the README. GitHub shows README images without running JavaScript, so the physics is
 * simulated here at 60fps and written out as keyframes.
 *
 *   bun run readme:previews
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { getIcon } from '../src/icons';
import { getRoleMotion } from '../src/engine/choreography';
import {
  MAX_ANIMATION_MS,
  advanceLayerPhysics,
  createLayerPhysics,
  isRestPose,
  layerPose,
  type LayerPose
} from '../src/engine/spring';
import { renderIconSvgMarkup } from '../src/engine/styles';
import type { IconDef, IconStyle } from '../src/types';

const OUT_DIR = join(import.meta.dir, '..', 'assets', 'readme');
const FRAME_MS = 1000 / 60;

interface LayerTrack {
  frames: LayerPose[];
  /** Frame indexes where a snapReset jumped the layer back to rest in a single frame. */
  jumps: Set<number>;
  origin?: [number, number];
}

interface IconTrack {
  layers: LayerTrack[];
  durationMs: number;
}

/** Runs the same per-frame physics as createSpringAnimator, with a steady 60fps clock. */
function simulate(icon: IconDef): IconTrack {
  const physics = icon.layers.map((layer) => {
    const motion = getRoleMotion(icon, layer.role, icon.spring);
    return { state: createLayerPhysics(motion), pivotOverride: motion.pivotOverride };
  });
  const tracks: LayerTrack[] = physics.map((p) => ({
    frames: [layerPose(p.state)],
    jumps: new Set<number>(),
    origin: p.pivotOverride
  }));

  let frame = 0;
  for (;;) {
    frame++;
    const elapsedMs = frame * FRAME_MS;
    let anyActive = false;
    physics.forEach((p, i) => {
      const wasPending = p.state.snapResetPending;
      if (advanceLayerPhysics(p.state, elapsedMs, FRAME_MS / 1000)) anyActive = true;
      tracks[i].frames.push(layerPose(p.state));
      if (wasPending && !p.state.snapResetPending) tracks[i].jumps.add(frame);
    });
    if (!anyActive || elapsedMs >= MAX_ANIMATION_MS) {
      return { layers: tracks, durationMs: elapsedMs };
    }
  }
}

const TOLERANCE: Record<keyof LayerPose, number> = {
  tx: 0.03,
  ty: 0.03,
  rot: 0.35,
  sx: 0.004,
  sy: 0.004,
  skewX: 0.35,
  op: 0.01
};
const CHANNELS = Object.keys(TOLERANCE) as Array<keyof LayerPose>;

/** Keeps only the frames that linear interpolation between neighbours cannot reproduce. */
function simplify(track: LayerTrack): number[] {
  const { frames, jumps } = track;
  const last = frames.length - 1;
  const kept = [0];
  let anchor = 0;
  for (let end = 2; end <= last; end++) {
    const forced = jumps.has(end - 1) || jumps.has(end);
    let fits = !forced;
    for (let mid = anchor + 1; fits && mid < end; mid++) {
      const t = (mid - anchor) / (end - anchor);
      for (const ch of CHANNELS) {
        const lerp = frames[anchor][ch] + (frames[end][ch] - frames[anchor][ch]) * t;
        if (Math.abs(lerp - frames[mid][ch]) > TOLERANCE[ch]) {
          fits = false;
          break;
        }
      }
    }
    if (!fits) {
      kept.push(end - 1);
      anchor = end - 1;
    }
  }
  if (kept[kept.length - 1] !== last) kept.push(last);
  return kept;
}

const n = (v: number, digits: number) => {
  const s = v.toFixed(digits).replace(/\.?0+$/, '');
  return s === '-0' ? '0' : s;
};

function transformOf(p: LayerPose): string {
  return `translate(${n(p.tx, 2)}px,${n(p.ty, 2)}px) rotate(${n(p.rot, 2)}deg) skewX(${n(p.skewX, 2)}deg) scale(${n(p.sx, 3)},${n(p.sy, 3)})`;
}

const REST: LayerPose = { tx: 0, ty: 0, rot: 0, sx: 1, sy: 1, skewX: 0, op: 1 };

function keyframesFor(name: string, track: LayerTrack, delayMs: number, durationMs: number, cycleMs: number): string | null {
  if (track.frames.every((p) => isRestPose(p) && p.op > 0.995)) return null;
  const withOpacity = track.frames.some((p) => p.op < 0.995);
  const pct = (ms: number) => n((ms / cycleMs) * 100, 3);
  const rule = (ms: number, p: LayerPose) =>
    `${pct(ms)}%{transform:${transformOf(p)}${withOpacity ? `;opacity:${n(p.op, 3)}` : ''}}`;

  const rules = [rule(0, REST)];
  for (const i of simplify(track)) {
    // A snapReset lands within one frame in the live engine, so it must not tween here.
    const ms = track.jumps.has(i) ? (i - 1) * FRAME_MS + 0.5 : i * FRAME_MS;
    rules.push(rule(delayMs + ms, track.frames[i]));
  }
  rules.push(rule(delayMs + durationMs + 0.5, REST));
  rules.push(rule(cycleMs, REST));
  return `@keyframes ${name}{${rules.join('')}}`;
}

interface Theme {
  name: 'light' | 'dark';
  card: string;
  border: string;
  fg: string;
  label: string;
}

const THEMES: Theme[] = [
  { name: 'light', card: '#ffffff', border: '#d1d9e0', fg: '#1f2328', label: '#59636e' },
  { name: 'dark', card: '#151b23', border: '#3d444d', fg: '#f0f6fc', label: '#9198a1' }
];

function hex(c: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as [number, number, number];
}
function mix(a: string, b: string, aWeight: number): string {
  const [x, y] = [hex(a), hex(b)];
  return `#${x.map((v, i) => Math.round(v * aWeight + y[i] * (1 - aWeight)).toString(16).padStart(2, '0')).join('')}`;
}

/** The same glass and cutout variables the playground derives from its theme. */
function themeVars(t: Theme): string {
  const [r, g, b] = hex(t.fg);
  return [
    `color:${t.fg}`,
    `--icon-cutout:${t.card}`,
    `--sg-dark-top:${mix(t.fg, t.card, 0.68)}`,
    `--sg-dark-bot:${t.fg}`,
    `--sg-frost-top:${mix(t.fg, t.card, 0.16)}`,
    `--sg-frost-bot:${mix(t.fg, t.card, 0.34)}`,
    `--sg-frost-edge:rgba(${r},${g},${b},0.25)`,
    `--sg-rim-top:#ffffff`,
    `--sg-cutout-stroke:${t.card}`
  ].join(';');
}

interface Cell {
  id: string;
  style: IconStyle;
  x: number;
  y: number;
  size: number;
  delayMs: number;
}

interface Sheet {
  file: string;
  title: string;
  width: number;
  height: number;
  cells: Cell[];
  labels?: Array<{ x: number; y: number; text: string }>;
  pauseMs: number;
}

const trackCache = new Map<string, IconTrack>();
function trackOf(icon: IconDef): IconTrack {
  let t = trackCache.get(icon.id);
  if (!t) {
    t = simulate(icon);
    trackCache.set(icon.id, t);
  }
  return t;
}

function requireIcon(id: string): IconDef {
  const icon = getIcon(id);
  if (!icon) throw new Error(`Unknown icon id "${id}"`);
  return icon;
}

function renderSheet(sheet: Sheet, theme: Theme): string {
  const cycleMs = Math.round(
    Math.max(...sheet.cells.map((c) => c.delayMs + trackOf(requireIcon(c.id)).durationMs)) + sheet.pauseMs
  );

  const css: string[] = [];
  const bodies: string[] = [];
  // Cells that share an icon and a start time move identically, whatever their style.
  const classByMotion = new Map<string, string | null>();

  sheet.cells.forEach((cell, ci) => {
    const icon = requireIcon(cell.id);
    const track = trackOf(icon);
    const markup = renderIconSvgMarkup(icon, cell.style, { size: cell.size, uid: `c${ci}` });
    const inner = markup.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');

    const groups = inner.replace(
      /<g data-rig-layer="(\d+)" data-rig-role="\w+" style="([^"]*)"/g,
      (_m, idxStr: string, style: string) => {
        const idx = Number(idxStr);
        const layer = track.layers[idx];
        let groupStyle = style;
        if (layer.origin) {
          groupStyle = style.replace(/transform-origin:[^;]+/, `transform-origin:${layer.origin[0]}px ${layer.origin[1]}px`);
        }
        const motionKey = `${icon.id}/${idx}/${cell.delayMs}`;
        if (!classByMotion.has(motionKey)) {
          const cls = `m${classByMotion.size}`;
          const kf = keyframesFor(`k${cls}`, layer, cell.delayMs, track.durationMs, cycleMs);
          if (kf) css.push(kf, `.${cls}{animation:k${cls} ${cycleMs}ms linear infinite}`);
          classByMotion.set(motionKey, kf ? cls : null);
        }
        const cls = classByMotion.get(motionKey);
        return cls ? `<g class="${cls}" style="${groupStyle}"` : `<g style="${groupStyle}"`;
      }
    );

    bodies.push(
      `<svg x="${cell.x}" y="${cell.y}" width="${cell.size}" height="${cell.size}" viewBox="0 0 24 24" overflow="visible" fill="none">${groups}</svg>`
    );
  });

  const labels = (sheet.labels ?? [])
    .map((l) => `<text x="${l.x}" y="${l.y}" class="label">${l.text}</text>`)
    .join('');

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${sheet.width}" height="${sheet.height}" viewBox="0 0 ${sheet.width} ${sheet.height}" role="img">`,
    `<title>${sheet.title}</title>`,
    `<style>`,
    `svg{${themeVars(theme)}}`,
    `.label{fill:${theme.label};font:600 13px -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;dominant-baseline:middle}`,
    ...css,
    `@media (prefers-reduced-motion:reduce){*{animation:none!important}}`,
    `</style>`,
    `<rect x="0.5" y="0.5" width="${sheet.width - 1}" height="${sheet.height - 1}" rx="14" fill="${theme.card}" stroke="${theme.border}"/>`,
    labels,
    ...bodies,
    `</svg>`
  ].join('\n');
}

function grid(
  ids: string[],
  opts: { cols: number; cell: number; size: number; left: number; top: number; style: IconStyle; stagger: (col: number, row: number) => number }
): Cell[] {
  return ids.map((id, i) => {
    const col = i % opts.cols;
    const row = Math.floor(i / opts.cols);
    return {
      id,
      style: opts.style,
      x: opts.left + col * opts.cell + (opts.cell - opts.size) / 2,
      y: opts.top + row * opts.cell + (opts.cell - opts.size) / 2,
      size: opts.size,
      delayMs: opts.stagger(col, row)
    };
  });
}

// One icon from each of the 16 categories.
const HERO_IDS = [
  'bell', 'compass', 'paper-plane', 'camera', 'folder', 'gift', 'cloud-lightning', 'robot',
  'scissors', 'coffee-cup', 'rocket', 'cat-face', 'alarm-clock', 'basketball', 'atom-orbit', 'party-popper'
];
const STYLE_IDS = ['heart', 'lock', 'trash', 'mail', 'lightbulb', 'umbrella'];
const STYLES: Array<{ style: IconStyle; label: string }> = [
  { style: 'outline', label: 'Outline' },
  { style: 'solid', label: 'Solid' },
  { style: 'duotone', label: 'Duotone' },
  { style: 'glass', label: 'Glass' }
];
const CLOSEUP_IDS = ['bell', 'rocket', 'gift', 'hourglass'];

const HERO_CELL = 84;
const STYLE_CELL = 76;
const STYLE_LABEL_W = 112;
const CLOSEUP_CELL = 168;

const sheets: Sheet[] = [
  {
    file: 'hero',
    title: 'Cute Icons: one animated icon from each of the 16 categories',
    width: 8 * HERO_CELL + 40,
    height: 2 * HERO_CELL + 32,
    cells: grid(HERO_IDS, {
      cols: 8,
      cell: HERO_CELL,
      size: 40,
      left: 20,
      top: 16,
      style: 'duotone',
      stagger: (col, row) => col * 150 + row * 75
    }),
    pauseMs: 1200
  },
  {
    file: 'styles',
    title: 'The same six icons in the Outline, Solid, Duotone and Glass styles',
    width: STYLE_LABEL_W + STYLE_IDS.length * STYLE_CELL + 20,
    height: STYLES.length * STYLE_CELL + 24,
    cells: STYLES.flatMap((s, row) =>
      grid(STYLE_IDS, {
        cols: STYLE_IDS.length,
        cell: STYLE_CELL,
        size: 34,
        left: STYLE_LABEL_W,
        top: 12 + row * STYLE_CELL,
        style: s.style,
        stagger: (col) => col * 260
      })
    ),
    labels: STYLES.map((s, row) => ({ x: 28, y: 12 + row * STYLE_CELL + STYLE_CELL / 2, text: s.label })),
    pauseMs: 1000
  },
  {
    file: 'closeup',
    title: 'Close-up of four icons whose parts move separately',
    width: CLOSEUP_IDS.length * CLOSEUP_CELL + 40,
    height: CLOSEUP_CELL + 24,
    cells: grid(CLOSEUP_IDS, {
      cols: CLOSEUP_IDS.length,
      cell: CLOSEUP_CELL,
      size: 96,
      left: 20,
      top: 12,
      style: 'outline',
      stagger: (col) => col * 700
    }),
    pauseMs: 900
  }
];

mkdirSync(OUT_DIR, { recursive: true });
for (const sheet of sheets) {
  for (const theme of THEMES) {
    const svg = renderSheet(sheet, theme);
    const path = join(OUT_DIR, `${sheet.file}-${theme.name}.svg`);
    writeFileSync(path, svg + '\n');
    console.log(`${path.replace(join(import.meta.dir, '..') + '/', '')}  ${(svg.length / 1024).toFixed(1)} KB`);
  }
}
for (const [id, t] of trackCache) console.log(`  ${id.padEnd(16)} ${Math.round(t.durationMs)} ms`);
