import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_ICONS,
  CATEGORIES,
  SOUND_LABELS,
  SpringIcon,
  generateReactCode,
  generateSvgCode,
  generateVanillaCode,
  getChoreography,
  getIcon,
  searchIcons,
  spatialAudio,
  type CategoryId,
  type IconDef,
  type IconStyle
} from '../index';

const HERO_IDS = [
  'bell', 'heart', 'gift', 'rocket', 'message-circle', 'party-popper', 'umbrella', 'shopping-cart',
  'camera', 'key', 'music-double', 'trophy', 'lightbulb', 'party-balloon', 'ghost', 'megaphone'
];

const SAMPLER_IDS = [
  'heart', 'bell', 'camera', 'home', 'rocket', 'bookmark', 'message-circle', 'umbrella',
  'key', 'gift', 'sun', 'moon-crescent', 'star', 'mail', 'shopping-cart', 'trophy',
  'lightbulb', 'headphones', 'music-double', 'folder-open', 'wall-clock', 'paper-plane', 'party-popper', 'toggle-on',
  'feather', 'handshake', 'broom', 'pin', 'calculator', 'office-building', 'calendar-day', 'eyeglasses',
  'airplane', 'party-balloon', 'dog-bone', 'campfire', 'map', 'parachute', 'ghost', 'ladybug',
  'dumbbell', 'robot', 'eye', 'briefcase', 'globe', 'flashlight', 'dice-cube', 'laptop',
  'kick-scooter', 'smartphone', 'paint-palette', 'receipt', 'droplet', 'sailboat', 'eraser', 'table-fan',
  'utensils', 'smile-face', 'credit-card', 'bed-cozy', 'puzzle-piece', 'lock', 'diamond', 'lightning-bolt'
];

const STYLES: { id: IconStyle; label: string }[] = [
  { id: 'outline', label: 'Outline' },
  { id: 'solid', label: 'Solid' },
  { id: 'duotone', label: 'Duotone' },
  { id: 'glass', label: 'Glass' }
];

export function App() {
  const [styleVariant, setStyleVariant] = useState<IconStyle>('outline');
  const [category, setCategory] = useState<CategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [iconSize, setIconSize] = useState(26);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [soundOn, setSoundOn] = useState(spatialAudio.isEnabled());
  const [audioUnlocked, setAudioUnlocked] = useState(spatialAudio.isUnlocked());
  const [selected, setSelected] = useState<IconDef | null>(null);
  const [showSampler, setShowSampler] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    return spatialAudio.subscribe(() => {
      setSoundOn(spatialAudio.isEnabled());
      setAudioUnlocked(spatialAudio.isUnlocked());
    });
  }, []);

  const heroIcons = useMemo(
    () => HERO_IDS.map((id) => getIcon(id)).filter((x): x is IconDef => Boolean(x)),
    []
  );

  const samplerIcons = useMemo(() => {
    const resolved = SAMPLER_IDS.map((id) => getIcon(id)).filter((x): x is IconDef => Boolean(x));
    if (resolved.length >= 64) return resolved.slice(0, 64);
    const seen = new Set(resolved.map((i) => i.id));
    for (const ic of ALL_ICONS) {
      if (resolved.length >= 64) break;
      if (!seen.has(ic.id)) {
        seen.add(ic.id);
        resolved.push(ic);
      }
    }
    return resolved;
  }, []);

  const filteredIcons = useMemo(() => searchIcons(query, category), [query, category]);

  const brandBell = useMemo(() => getIcon('bell') ?? ALL_ICONS[0], []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_ICONS.length };
    for (const ic of ALL_ICONS) {
      counts[ic.category] = (counts[ic.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="page">
      <header className="topbar">
        <button
          className="brand"
          onClick={() => spatialAudio.unlock()}
          title="Springicons"
        >
          <span className="brand-badge">
            {brandBell && (
              <SpringIcon icon={brandBell} styleVariant="solid" size={18} trigger="both" sound={soundOn} />
            )}
          </span>
          <span>Springicons</span>
        </button>

        <div className="topbar-actions">
          <button
            className={`pill-btn ${soundOn ? 'active' : ''}`}
            onClick={() => spatialAudio.toggle()}
          >
            {soundOn ? 'Sound on' : 'Sound muted'}
          </button>
          <button
            className="pill-btn"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-strip">
          {heroIcons.map((icon) => (
            <button
              key={icon.id}
              className="hero-icon-btn"
              title={`${icon.name} · ${SOUND_LABELS[icon.sound]}`}
              onClick={() => setSelected(icon)}
            >
              <SpringIcon icon={icon} styleVariant="duotone" size={24} trigger="both" sound={soundOn} />
            </button>
          ))}
        </div>

        <div className="hero-hint">
          <span className={`hero-hint-dot ${audioUnlocked ? '' : 'locked'}`} />
          <span>
            {audioUnlocked
              ? 'Spatial audio unlocked — glide across any icon to feel spring physics & stereo sound'
              : 'Click any icon once to unlock spatial Web Audio, then hover any icon to hear it'}
          </span>
        </div>

        <p className="hero-copy">
          <strong>Make every interface feel alive.</strong>{' '}
          <strong>{(ALL_ICONS.length * 4).toLocaleString()}</strong> animated SVG icon variants ({ALL_ICONS.length}{' '}
          handcrafted icons × 4 styles) powered by multi-part spring physics and procedural spatial Web Audio. A bell
          swings while its clapper lags behind, a heart double-thumps, a gift lid pops and settles, and a camera shutter
          snaps.
        </p>

        <div className="hero-stats">
          <span className="stat-chip">
            <strong>{ALL_ICONS.length}</strong> unique rigged icons
          </span>
          <span className="stat-chip">
            <strong>4</strong> styles: Outline · Solid · Duotone · Glass
          </span>
          <span className="stat-chip">
            <strong>25</strong> physics choreographies
          </span>
          <span className="stat-chip">
            <strong>16</strong> spatial foley sounds
          </span>
        </div>
      </section>

      {showSampler && (
        <section>
          <div className="section-head">
            <h2>Four-Style Sampler</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="section-meta">
                {samplerIcons.length} of {ALL_ICONS.length} · hover to play
              </span>
              <button className="pill-btn" onClick={() => setShowSampler(false)}>
                Hide sampler
              </button>
            </div>
          </div>

          <div className="sampler-grid">
            {STYLES.map((st) => (
              <div key={st.id} className="sampler-col">
                <div className="sampler-icons">
                  {samplerIcons.map((icon) => (
                    <button
                      key={`${st.id}-${icon.id}`}
                      className="sampler-cell"
                      title={`${icon.name} (${st.label}) · ${SOUND_LABELS[icon.sound]}`}
                      onClick={() => {
                        setStyleVariant(st.id);
                        setSelected(icon);
                      }}
                    >
                      <SpringIcon
                        icon={icon}
                        styleVariant={st.id}
                        size={21}
                        trigger="both"
                        sound={soundOn}
                      />
                    </button>
                  ))}
                </div>
                <div className="sampler-label">{st.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="toolbar">
          <div className="toolbar-row">
            <div className="search-wrap">
              <span className="search-icon">⌕</span>
              <input
                className="search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${ALL_ICONS.length} icons by name, tag, motion, or sound...`}
              />
            </div>

            <div className="segmented" role="tablist" aria-label="Icon style">
              {STYLES.map((st) => (
                <button
                  key={st.id}
                  role="tab"
                  aria-selected={styleVariant === st.id}
                  className={`seg-btn ${styleVariant === st.id ? 'active' : ''}`}
                  onClick={() => setStyleVariant(st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <label className="pill-btn" style={{ gap: 8 }}>
              <span>{iconSize}px</span>
              <input
                type="range"
                min={18}
                max={40}
                value={iconSize}
                onChange={(e) => setIconSize(Number(e.target.value))}
                style={{ width: 64, accentColor: 'var(--ink)' }}
              />
            </label>

            {!showSampler && (
              <button className="pill-btn" onClick={() => setShowSampler(true)}>
                Show 4-style sampler
              </button>
            )}
          </div>

          <div className="cat-bar">
            <button
              className={`cat-pill ${category === 'all' ? 'active' : ''}`}
              onClick={() => setCategory('all')}
            >
              All ({categoryCounts.all})
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                className={`cat-pill ${category === c.id ? 'active' : ''}`}
                onClick={() => setCategory(c.id)}
              >
                {c.label} ({categoryCounts[c.id] ?? 0})
              </button>
            ))}
          </div>
        </div>

        <div className="section-head">
          <h2>
            {category === 'all'
              ? 'Complete Library'
              : CATEGORIES.find((c) => c.id === category)?.label}
          </h2>
          <span className="section-meta">
            Showing {filteredIcons.length} icons · click any icon to inspect & copy code
          </span>
        </div>

        <div className="icon-grid">
          {filteredIcons.map((icon) => (
            <button
              key={icon.id}
              className={`icon-card ${selected?.id === icon.id ? 'selected' : ''}`}
              onClick={() => setSelected(icon)}
              title={`${icon.name} · ${icon.preset} · ${SOUND_LABELS[icon.sound]}`}
            >
              <SpringIcon
                icon={icon}
                styleVariant={styleVariant}
                size={iconSize}
                trigger="hover"
                sound={soundOn}
              />
              <span className="icon-card-name">{icon.name}</span>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <IconInspector
          icon={selected}
          initialStyle={styleVariant}
          soundOn={soundOn}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

function IconInspector({
  icon,
  initialStyle,
  soundOn,
  onClose
}: {
  icon: IconDef;
  initialStyle: IconStyle;
  soundOn: boolean;
  onClose: () => void;
}) {
  const [style, setStyle] = useState<IconStyle>(initialStyle);
  const [stiffness, setStiffness] = useState(icon.spring?.stiffness ?? 360);
  const [damping, setDamping] = useState(icon.spring?.damping ?? 11);
  const [mass, setMass] = useState(icon.spring?.mass ?? 1.0);
  const [showPivots, setShowPivots] = useState(false);
  const [codeTab, setCodeTab] = useState<'react' | 'svg' | 'vanilla'>('react');
  const [copied, setCopied] = useState(false);
  const playRef = useRef<(() => void) | null>(null);

  const springOverride = useMemo(() => ({ stiffness, damping, mass }), [stiffness, damping, mass]);

  const code = useMemo(() => {
    if (codeTab === 'react') return generateReactCode(icon, style);
    if (codeTab === 'svg') return generateSvgCode(icon, style, 24);
    return generateVanillaCode(icon, style);
  }, [icon, style, codeTab]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCopy = () => {
    void navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{icon.name}</h3>
            <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--muted)' }}>
              {getChoreography(icon).intent}
            </p>
            <div className="modal-sub">
              <span className="tag">{icon.id}</span>
              <span className="tag">rig: {icon.preset}</span>
              <span className="tag">audio: {SOUND_LABELS[icon.sound]}</span>
              <span className="tag">{icon.layers.length} layers</span>
            </div>
          </div>
          <button className="pill-btn" onClick={onClose}>
            Close ✕
          </button>
        </div>

        <div className="stage-row">
          <div className="stage-box" onClick={() => playRef.current?.()}>
            <SpringIcon
              icon={icon}
              styleVariant={style}
              size={96}
              trigger="both"
              sound={soundOn}
              springOverride={springOverride}
              showPivots={showPivots}
              playRef={playRef}
            />
          </div>

          <div>
            <div className="style-compare">
              {STYLES.map((st) => (
                <button
                  key={st.id}
                  className={`style-tile ${style === st.id ? 'active' : ''}`}
                  onClick={() => setStyle(st.id)}
                >
                  <SpringIcon
                    icon={icon}
                    styleVariant={st.id}
                    size={30}
                    trigger="both"
                    sound={soundOn}
                    springOverride={springOverride}
                  />
                  <span>{st.label}</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <button className="pill-btn active" onClick={() => playRef.current?.()}>
                Replay spring
              </button>
              <button
                className={`pill-btn ${showPivots ? 'active' : ''}`}
                onClick={() => setShowPivots((p) => !p)}
              >
                {showPivots ? 'Hide rig pivots' : 'Show rig pivots'}
              </button>
            </div>

            <div className="sliders">
              <label className="slider-field">
                <span>Stiffness: {stiffness}</span>
                <input
                  type="range"
                  min={120}
                  max={720}
                  value={stiffness}
                  onChange={(e) => {
                    setStiffness(Number(e.target.value));
                    playRef.current?.();
                  }}
                />
              </label>
              <label className="slider-field">
                <span>Damping: {damping}</span>
                <input
                  type="range"
                  min={4}
                  max={30}
                  value={damping}
                  onChange={(e) => {
                    setDamping(Number(e.target.value));
                    playRef.current?.();
                  }}
                />
              </label>
              <label className="slider-field">
                <span>Mass: {mass.toFixed(1)}</span>
                <input
                  type="range"
                  min={0.5}
                  max={2.2}
                  step={0.1}
                  value={mass}
                  onChange={(e) => {
                    setMass(Number(e.target.value));
                    playRef.current?.();
                  }}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="code-panel">
          <div className="code-tabs">
            <div className="segmented">
              <button
                className={`seg-btn ${codeTab === 'react' ? 'active' : ''}`}
                onClick={() => setCodeTab('react')}
              >
                React TSX
              </button>
              <button
                className={`seg-btn ${codeTab === 'svg' ? 'active' : ''}`}
                onClick={() => setCodeTab('svg')}
              >
                SVG Markup
              </button>
              <button
                className={`seg-btn ${codeTab === 'vanilla' ? 'active' : ''}`}
                onClick={() => setCodeTab('vanilla')}
              >
                Vanilla JS
              </button>
            </div>
            <button className="pill-btn" onClick={handleCopy}>
              {copied ? 'Copied ✓' : 'Copy snippet'}
            </button>
          </div>
          <pre className="code-pre">
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
