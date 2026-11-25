import { ALL_ICONS, getIcon, getChoreography, SOUND_LABELS, renderIconSvgMarkup } from '../src/index';
import type { IconDef, IconStyle } from '../src/types';
import type { ChoreographySpec } from '../src/engine/choreography';

const SHOWCASE_IDS = [
  'bell', 'heart', 'gift', 'rocket', 'camera', 'umbrella', 'key', 'lock',
  'home', 'mail', 'message-circle', 'megaphone', 'music-double', 'headphones', 'vinyl-record', 'trophy',
  'sun', 'moon-crescent', 'cloud-lightning', 'campfire', 'flame', 'snowflake', 'rainbow', 'robot',
  'lightbulb', 'laptop', 'gamepad', 'scissors', 'gear-cog', 'trash', 'hourglass', 'coffee-cup',
  'compass', 'airplane', 'sailboat', 'hot-air-balloon', 'ufo-saucer', 'smile-face', 'ghost', 'cat-face',
  'wall-clock', 'table-fan', 'dice-cube', 'chemistry-flask', 'saturn-planet', 'party-popper', 'magic-wand', 'crown'
];

const seen = new Set<string>();
const icons: IconDef[] = [];
for (const id of SHOWCASE_IDS) {
  if (seen.has(id)) continue;
  const ic = getIcon(id);
  if (ic) {
    seen.add(id);
    icons.push(ic);
  }
}
const chosen = icons.slice(0, 48);

const preRendered: Record<string, Record<IconStyle, string>> = {};
const resolvedChoreos: Record<string, ChoreographySpec> = {};

for (const ic of chosen) {
  preRendered[ic.id] = {
    outline: renderIconSvgMarkup(ic, 'outline', { size: 24, uid: `sc-${ic.id}-o` }),
    solid: renderIconSvgMarkup(ic, 'solid', { size: 24, uid: `sc-${ic.id}-s` }),
    duotone: renderIconSvgMarkup(ic, 'duotone', { size: 24, uid: `sc-${ic.id}-d` }),
    glass: renderIconSvgMarkup(ic, 'glass', { size: 24, uid: `sc-${ic.id}-g` })
  };
  resolvedChoreos[ic.id] = getChoreography(ic);
}

const iconMeta = chosen.map((ic) => ({
  id: ic.id,
  name: ic.name,
  category: ic.category,
  preset: ic.preset,
  sound: ic.sound,
  soundLabel: SOUND_LABELS[ic.sound],
  intent: resolvedChoreos[ic.id].intent
}));

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  :root {
    --icon-cutout: var(--card);
    --sg-dark-top: color-mix(in srgb, var(--foreground) 68%, var(--background));
    --sg-dark-bot: var(--foreground);
    --sg-frost-top: color-mix(in srgb, var(--foreground) 16%, var(--card));
    --sg-frost-bot: color-mix(in srgb, var(--foreground) 34%, var(--card));
    --sg-frost-edge: color-mix(in srgb, var(--foreground) 25%, transparent);
    --sg-rim-top: #ffffff;
    --sg-cutout-stroke: var(--card);
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, sans-serif);
    color: var(--foreground);
  }
  .wrap {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .tabs {
    display: inline-flex;
    gap: 2px;
    padding: 3px;
    border-radius: var(--radius, 10px);
    background: var(--secondary);
    border: 1px solid var(--border);
  }
  .tab {
    border: none;
    background: transparent;
    color: var(--muted-foreground);
    font: 500 12px/1 var(--font-sans, sans-serif);
    padding: 6px 10px;
    border-radius: calc(var(--radius, 10px) - 3px);
    cursor: pointer;
    transition: all 0.12s ease;
  }
  .tab.active {
    background: var(--card);
    color: var(--foreground);
  }
  .right-meta {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .sound-btn {
    border: 1px solid var(--border);
    background: var(--card);
    color: var(--foreground);
    font: 500 12px/1 var(--font-sans, sans-serif);
    padding: 6px 10px;
    border-radius: 999px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .dot {
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: var(--success, #22c55e);
  }
  .dot.muted { background: var(--muted-foreground); }
  .intent-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 8px 12px;
    border-radius: var(--radius, 10px);
    background: var(--secondary);
    border: 1px solid var(--border);
    font-size: 12px;
  }
  .intent-name {
    font-weight: 600;
    color: var(--foreground);
    white-space: nowrap;
  }
  .intent-desc {
    color: var(--muted-foreground);
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .intent-sound {
    font-family: var(--font-mono, monospace);
    font-size: 11px;
    color: var(--muted-foreground);
    white-space: nowrap;
  }
  .grid-single {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 6px;
    padding: 16px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--radius, 12px);
  }
  @media (max-width: 520px) {
    .grid-single { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
  .cell {
    border: 1px solid transparent;
    background: transparent;
    color: var(--foreground);
    border-radius: 10px;
    padding: 10px 4px 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    transition: background 0.12s ease, border-color 0.12s ease;
  }
  .cell:hover {
    background: var(--secondary);
    border-color: var(--border);
  }
  .cell svg {
    width: 26px;
    height: 26px;
    display: block;
    overflow: visible;
  }
  .cell-lbl {
    font-size: 10px;
    color: var(--muted-foreground);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
  .compare-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
  }
  @media (max-width: 580px) {
    .compare-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  .compare-col {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--radius, 12px);
    padding: 12px 10px 10px;
  }
  .compare-icons {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 4px;
  }
  .mini-cell {
    border: none;
    background: transparent;
    color: var(--foreground);
    height: 36px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    cursor: pointer;
    padding: 0;
  }
  .mini-cell:hover { background: var(--secondary); }
  .mini-cell svg { width: 22px; height: 22px; display: block; overflow: visible; }
  .compare-lbl {
    text-align: center;
    font-size: 11px;
    font-weight: 500;
    color: var(--muted-foreground);
    margin-top: 8px;
  }
</style>
</head>
<body>
<div class="wrap">
  <div class="bar">
    <div class="tabs" id="modeTabs">
      <button class="tab active" data-mode="outline">Outline (48)</button>
      <button class="tab" data-mode="duotone">Duotone</button>
      <button class="tab" data-mode="solid">Solid</button>
      <button class="tab" data-mode="glass">Glass</button>
      <button class="tab" data-mode="compare">Compare 4 Styles</button>
    </div>
    <div class="right-meta">
      <button class="sound-btn" id="soundBtn"><span class="dot" id="soundDot"></span><span id="soundLbl">Sound on</span></button>
    </div>
  </div>
  <div class="intent-bar">
    <span class="intent-name" id="intentName">Bell</span>
    <span class="intent-desc" id="intentDesc">${resolvedChoreos.bell.intent}</span>
    <span class="intent-sound" id="intentSound">Brass chime</span>
  </div>
  <div id="stage"></div>
</div>
<script>
const ICONS = ${JSON.stringify(iconMeta)};
const SVGS = ${JSON.stringify(preRendered)};
const CHOREOS = ${JSON.stringify(resolvedChoreos)};
const STYLES = ['outline','solid','duotone','glass'];
const LABELS = { outline: 'Outline', solid: 'Solid', duotone: 'Duotone', glass: 'Glass' };

let currentMode = 'outline';
let soundOn = true;
let audioCtx = null;
let noiseBuf = null;
let lastSoundAt = 0;

function unlockAudio() {
  if (!soundOn) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function getNoise(ctx) {
  if (noiseBuf) return noiseBuf;
  const b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.4), ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  noiseBuf = b;
  return b;
}

function playSound(profile, el, sweep, fromClick) {
  if (!soundOn) return;
  if (fromClick) unlockAudio();
  if (!audioCtx || audioCtx.state !== 'running') return;
  const now = performance.now();
  if (now - lastSoundAt < 28) return;
  lastSoundAt = now;

  const ctx = audioCtx;
  const t = ctx.currentTime + 0.004;
  const j = 0.96 + Math.random() * 0.08;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.2, t);
  let pan = 0;
  if (el && window.innerWidth) {
    const r = el.getBoundingClientRect();
    pan = Math.max(-0.85, Math.min(0.85, ((r.left + r.width / 2) / window.innerWidth) * 2 - 1));
  }
  if (ctx.createStereoPanner) {
    const p = ctx.createStereoPanner();
    p.pan.setValueAtTime(pan, t);
    if (sweep) {
      p.pan.linearRampToValueAtTime(Math.max(-0.9, Math.min(0.9, pan + sweep)), t + 0.14);
      p.pan.linearRampToValueAtTime(pan, t + 0.34);
    }
    master.connect(p);
    p.connect(ctx.destination);
  } else {
    master.connect(ctx.destination);
  }
  const tone = (type, f0, f1, dl, dur, pk) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0 * j, t + dl);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1 * j), t + dl + dur);
    g.gain.setValueAtTime(0.0001, t + dl);
    g.gain.linearRampToValueAtTime(pk, t + dl + Math.min(0.012, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dl + dur);
    o.connect(g); g.connect(master);
    o.start(t + dl); o.stop(t + dl + dur + 0.02);
  };
  const noise = (ft, f0, f1, q, dl, dur, pk) => {
    const s = ctx.createBufferSource(); s.buffer = getNoise(ctx);
    const fl = ctx.createBiquadFilter(); fl.type = ft; fl.Q.setValueAtTime(q, t + dl);
    fl.frequency.setValueAtTime(f0 * j, t + dl);
    if (f1 !== f0) fl.frequency.exponentialRampToValueAtTime(Math.max(80, f1 * j), t + dl + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t + dl);
    g.gain.linearRampToValueAtTime(pk, t + dl + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dl + dur);
    s.connect(fl); fl.connect(g); g.connect(master);
    s.start(t + dl); s.stop(t + dl + dur + 0.02);
  };
  if (profile === 'brass-chime') { tone('sine',1320,1312,0,0.38,0.34); tone('sine',2645,2630,0,0.24,0.14); }
  else if (profile === 'double-thump') { tone('sine',135,52,0,0.12,0.8); tone('sine',155,58,0.16,0.14,0.65); }
  else if (profile === 'lid-pop') { tone('sine',260,740,0.06,0.075,0.52); tone('triangle',340,210,0.3,0.07,0.28); }
  else if (profile === 'bubble-pop' || profile === 'water-drop') { tone('sine',360,1040,0,0.085,0.5); }
  else if (profile === 'shutter-click' || profile === 'tick-mech') { noise('highpass',2600,3600,2,0,0.024,0.42); noise('bandpass',3000,1800,2.5,0.09,0.024,0.3); }
  else if (profile === 'metal-clink') { tone('sine',2180,2160,0,0.22,0.28); tone('sine',3410,3390,0,0.16,0.18); }
  else if (profile === 'whoosh-launch') { noise('bandpass',380,2500,1.4,0.04,0.22,0.38); tone('sine',240,660,0.06,0.14,0.24); }
  else if (profile === 'sparkle-chime') { tone('sine',1568,1568,0,0.2,0.22); tone('sine',2093,2093,0.05,0.22,0.2); tone('sine',2637,2637,0.1,0.24,0.18); }
  else if (profile === 'spring-boing') { tone('sine',210,540,0,0.1,0.42); tone('sine',540,320,0.1,0.12,0.28); }
  else if (profile === 'music-note') { tone('triangle',587,586,0,0.28,0.36); tone('triangle',880,878,0.14,0.24,0.24); }
  else if (profile === 'electric-zap') { tone('sawtooth',760,240,0,0.06,0.18); tone('sine',1760,2200,0.03,0.11,0.2); }
  else if (profile === 'paper-rustle') { noise('bandpass',2400,3400,1.2,0,0.1,0.28); }
  else { tone('sine',480,380,0,0.065,0.5); }
}

const animators = new WeakMap();

function stepAxis(a, k, c, m, dt) {
  a.v += ((-k * (a.p - a.t) - c * a.v) / m) * dt;
  a.p += a.v * dt;
  if (Math.abs(a.p - a.t) < 0.004 && Math.abs(a.v) < 0.025) {
    a.p = a.t;
    a.v = 0;
    return true;
  }
  return false;
}

function triggerSpring(btn, icon, fromClick) {
  const svg = btn.querySelector('svg');
  if (!svg) return;
  const spec = CHOREOS[icon.id];
  document.getElementById('intentName').textContent = icon.name;
  document.getElementById('intentDesc').textContent = spec.intent;
  document.getElementById('intentSound').textContent = icon.soundLabel;
  playSound(icon.sound, btn, spec.panSweep || 0, fromClick);

  let state = animators.get(svg);
  if (!state) {
    state = { raf: 0, running: false, layers: [] };
    animators.set(svg, state);
  }
  const nodes = svg.querySelectorAll('[data-rig-layer]');
  const prevMap = new Map(state.layers.map(l => [l.el, l]));
  state.layers = Array.from(nodes).map(el => {
    const role = el.getAttribute('data-rig-role') || 'primary';
    const rm = spec[role] || spec.primary;
    const prev = prevMap.get(el);
    const baseOrigin = prev ? prev.baseOrigin : el.style.transformOrigin;
    if (rm.pivotOverride) {
      el.style.transformOrigin = rm.pivotOverride[0] + 'px ' + rm.pivotOverride[1] + 'px';
    } else {
      el.style.transformOrigin = baseOrigin;
    }
    return {
      el,
      baseOrigin,
      k: rm.spring.stiffness, c: rm.spring.damping, m: rm.spring.mass,
      tx: prev ? {...prev.tx, t:0} : {p:0,v:0,t:0},
      ty: prev ? {...prev.ty, t:0} : {p:0,v:0,t:0},
      rot: prev ? {...prev.rot, t:0} : {p:0,v:0,t:0},
      sx: prev ? {...prev.sx, t:1} : {p:1,v:0,t:1},
      sy: prev ? {...prev.sy, t:1} : {p:1,v:0,t:1},
      skewX: prev ? {...prev.skewX, t:0} : {p:0,v:0,t:0},
      op: prev ? {...prev.op, t:1} : {p:1,v:0,t:1},
      stages: rm.stages.map(s => ({...s, done:false})),
      snapReset: false
    };
  });
  state.start = performance.now();
  state.last = state.start;

  if (!state.running) {
    state.running = true;
    const tick = (now) => {
      const rawDt = Math.min(0.04, Math.max(0.001, (now - state.last) / 1000));
      state.last = now;
      const elMs = now - state.start;
      let active = false;

      for (const ls of state.layers) {
        let pending = false;
        for (const st of ls.stages) {
          if (!st.done && elMs >= st.atMs) {
            st.done = true;
            if (st.tx !== undefined) ls.tx.t = st.tx;
            if (st.ty !== undefined) ls.ty.t = st.ty;
            if (st.rot !== undefined) ls.rot.t = st.rot;
            if (st.sx !== undefined) ls.sx.t = st.sx;
            if (st.sy !== undefined) ls.sy.t = st.sy;
            if (st.skewX !== undefined) ls.skewX.t = st.skewX;
            if (st.op !== undefined) ls.op.t = st.op;
            if (st.vx) ls.tx.v += st.vx;
            if (st.vy) ls.ty.v += st.vy;
            if (st.vrot) ls.rot.v += st.vrot;
            if (st.spring) {
              if (st.spring.stiffness) ls.k = st.spring.stiffness;
              if (st.spring.damping) ls.c = st.spring.damping;
              if (st.spring.mass) ls.m = st.spring.mass;
            }
            if (st.snapReset) ls.snapReset = true;
          }
          if (!st.done) pending = true;
        }
        const steps = Math.max(1, Math.ceil(rawDt / (1/240)));
        const h = rawDt / steps;
        let settled = true;
        for (let i = 0; i < steps; i++) {
          settled = stepAxis(ls.tx, ls.k, ls.c, ls.m, h)
            & stepAxis(ls.ty, ls.k, ls.c, ls.m, h)
            & stepAxis(ls.rot, ls.k, ls.c, ls.m, h)
            & stepAxis(ls.sx, ls.k, ls.c, ls.m, h)
            & stepAxis(ls.sy, ls.k, ls.c, ls.m, h)
            & stepAxis(ls.skewX, ls.k, ls.c, ls.m, h)
            & stepAxis(ls.op, ls.k, ls.c, ls.m, h);
        }
        if (settled && !pending && ls.snapReset) {
          ls.tx = {p:0,v:0,t:0}; ls.ty = {p:0,v:0,t:0}; ls.rot = {p:0,v:0,t:0};
          ls.sx = {p:1,v:0,t:1}; ls.sy = {p:1,v:0,t:1}; ls.skewX = {p:0,v:0,t:0}; ls.op = {p:1,v:0,t:1};
          ls.snapReset = false;
        }
        if (!settled || pending) active = true;
        const sx = Math.max(0.08, Math.min(2.2, ls.sx.p));
        const sy = Math.max(0.08, Math.min(2.2, ls.sy.p));
        const op = Math.max(0.05, Math.min(1, ls.op.p));
        const id = Math.abs(ls.tx.p)<0.002 && Math.abs(ls.ty.p)<0.002 && Math.abs(ls.rot.p)<0.01 && Math.abs(sx-1)<0.002 && Math.abs(sy-1)<0.002 && Math.abs(ls.skewX.p)<0.01;
        ls.el.style.transform = id ? '' : \`translate(\${ls.tx.p.toFixed(2)}px,\${ls.ty.p.toFixed(2)}px) rotate(\${ls.rot.p.toFixed(2)}deg) skewX(\${ls.skewX.p.toFixed(2)}deg) scale(\${sx.toFixed(3)},\${sy.toFixed(3)})\`;
        ls.el.style.opacity = Math.abs(op - 1) < 0.005 ? '' : op.toFixed(3);
      }

      if (active && elMs < 3800) state.raf = requestAnimationFrame(tick);
      else {
        state.running = false;
        state.layers.forEach(l => { l.el.style.transform = ''; l.el.style.opacity = ''; });
      }
    };
    state.raf = requestAnimationFrame(tick);
  }
}

function renderStage() {
  const stage = document.getElementById('stage');
  stage.innerHTML = '';
  if (currentMode === 'compare') {
    const grid = document.createElement('div');
    grid.className = 'compare-grid';
    const sample = ICONS.slice(0, 20);
    for (const st of STYLES) {
      const col = document.createElement('div');
      col.className = 'compare-col';
      const inner = document.createElement('div');
      inner.className = 'compare-icons';
      for (const ic of sample) {
        const b = document.createElement('button');
        b.className = 'mini-cell';
        b.title = ic.name + ' — ' + ic.intent;
        b.innerHTML = SVGS[ic.id][st];
        b.addEventListener('mouseenter', () => triggerSpring(b, ic, false));
        b.addEventListener('click', () => triggerSpring(b, ic, true));
        inner.appendChild(b);
      }
      const lbl = document.createElement('div');
      lbl.className = 'compare-lbl';
      lbl.textContent = LABELS[st];
      col.appendChild(inner);
      col.appendChild(lbl);
      grid.appendChild(col);
    }
    stage.appendChild(grid);
  } else {
    const grid = document.createElement('div');
    grid.className = 'grid-single';
    for (const ic of ICONS) {
      const b = document.createElement('button');
      b.className = 'cell';
      b.title = ic.name + ' — ' + ic.intent;
      b.innerHTML = SVGS[ic.id][currentMode] + '<span class="cell-lbl">' + ic.name + '</span>';
      b.addEventListener('mouseenter', () => triggerSpring(b, ic, false));
      b.addEventListener('click', () => triggerSpring(b, ic, true));
      grid.appendChild(b);
    }
    stage.appendChild(grid);
  }
}

document.getElementById('modeTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.tab');
  if (!btn) return;
  currentMode = btn.dataset.mode;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t === btn));
  renderStage();
});

document.getElementById('soundBtn').addEventListener('click', () => {
  soundOn = !soundOn;
  if (soundOn) unlockAudio();
  document.getElementById('soundDot').classList.toggle('muted', !soundOn);
  document.getElementById('soundLbl').textContent = soundOn ? 'Sound on' : 'Sound muted';
});

renderStage();
</script>
</body>
</html>`;

await Bun.write('/Users/charleszheng/.t3/scratch/2026-11-25-i-really-love-the-icons-b5fb4c89/showcase.html', html);
console.log(`Wrote showcase.html (${html.length} bytes) with ${chosen.length} intentionally rigged icons.`);
