import type { IconDef } from '../../types';

export const ARROWS_NAV_ICONS: IconDef[] = [
  {
    id: 'arrow-up',
    name: 'Arrow Up',
    category: 'arrows-nav',
    tags: ['direction', 'north', 'top', 'rise', 'scroll'],
    sound: 'whoosh-launch',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 14],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 19.6, x2: 12, y2: 5.2 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 8],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '6.2,10.6 12,4.8 17.8,10.6' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 19.6],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 19.6, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'arrow-down',
    name: 'Arrow Down',
    category: 'arrows-nav',
    tags: ['direction', 'south', 'bottom', 'drop', 'scroll'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 10],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 4.4, x2: 12, y2: 18.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 16],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '6.2,13.4 12,19.2 17.8,13.4' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 4.4],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 4.4, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'arrow-left',
    name: 'Arrow Left',
    category: 'arrows-nav',
    tags: ['direction', 'west', 'back', 'previous', 'return'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [14, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 19.6, y1: 12, x2: 5.2, y2: 12 },
        ],
      },
      {
        role: 'primary',
        pivot: [8, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '10.6,6.2 4.8,12 10.6,17.8' },
        ],
      },
      {
        role: 'accent',
        pivot: [19.6, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 19.6, cy: 12, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'arrow-right',
    name: 'Arrow Right',
    category: 'arrows-nav',
    tags: ['direction', 'east', 'next', 'forward', 'continue'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [10, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 4.4, y1: 12, x2: 18.8, y2: 12 },
        ],
      },
      {
        role: 'primary',
        pivot: [16, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '13.4,6.2 19.2,12 13.4,17.8' },
        ],
      },
      {
        role: 'accent',
        pivot: [4.4, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 4.4, cy: 12, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'arrow-up-right',
    name: 'Arrow Up Right',
    category: 'arrows-nav',
    tags: ['diagonal', 'northeast', 'launch', 'growth', 'external'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'secondary',
        pivot: [10, 14],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 6.2, y1: 17.8, x2: 17.6, y2: 6.4 },
        ],
      },
      {
        role: 'primary',
        pivot: [16, 8],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '9.4,6.2 17.8,6.2 17.8,14.6' },
        ],
      },
      {
        role: 'accent',
        pivot: [6.2, 17.8],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 6.2, cy: 17.8, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'arrow-down-left',
    name: 'Arrow Down Left',
    category: 'arrows-nav',
    tags: ['diagonal', 'southwest', 'incoming', 'receive', 'return'],
    sound: 'soft-thud',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [14, 10],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 17.8, y1: 6.2, x2: 6.4, y2: 17.6 },
        ],
      },
      {
        role: 'primary',
        pivot: [8, 16],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '14.6,17.8 6.2,17.8 6.2,9.4' },
        ],
      },
      {
        role: 'accent',
        pivot: [17.8, 6.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 17.8, cy: 6.2, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'chevron-up',
    name: 'Chevron Up',
    category: 'arrows-nav',
    tags: ['collapse', 'caret', 'north', 'fold', 'up'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '5.5,14.8 12,8.3 18.5,14.8' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 16.4],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 16.4, r: 1.05, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'chevron-down',
    name: 'Chevron Down',
    category: 'arrows-nav',
    tags: ['expand', 'dropdown', 'caret', 'south', 'down'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '5.5,9.2 12,15.7 18.5,9.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 7.6],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 7.6, r: 1.05, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'chevron-left',
    name: 'Chevron Left',
    category: 'arrows-nav',
    tags: ['back', 'previous', 'caret', 'west', 'left'],
    sound: 'wood-tap',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [11, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '14.8,5.5 8.3,12 14.8,18.5' },
        ],
      },
      {
        role: 'accent',
        pivot: [16.4, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 16.4, cy: 12, r: 1.05, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'chevron-right',
    name: 'Chevron Right',
    category: 'arrows-nav',
    tags: ['next', 'forward', 'caret', 'east', 'right'],
    sound: 'wood-tap',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [13, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '9.2,5.5 15.7,12 9.2,18.5' },
        ],
      },
      {
        role: 'accent',
        pivot: [7.6, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 7.6, cy: 12, r: 1.05, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'chevrons-right',
    name: 'Chevrons Right',
    category: 'arrows-nav',
    tags: ['fast-forward', 'skip', 'double', 'advance', 'jump'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [8.5, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'polyline', points: '5.5,6.4 11.1,12 5.5,17.6' },
        ],
      },
      {
        role: 'primary',
        pivot: [15.5, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '12.5,6.4 18.1,12 12.5,17.6' },
        ],
      },
    ],
  },
  {
    id: 'corner-down-right',
    name: 'Corner Down Right',
    category: 'arrows-nav',
    tags: ['enter', 'reply', 'indent', 'subtask', 'turn'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [8, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5.2 5.0 L5.2 11.4 C5.2 13.6 6.8 15.2 9.0 15.2 L18.4 15.2',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [16, 15.2],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '14.4,11.2 18.8,15.2 14.4,19.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [5.2, 5.0],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 5.2, cy: 5.0, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'compass',
    name: 'Compass',
    category: 'arrows-nav',
    tags: ['explore', 'discover', 'safari', 'orientation', 'north'],
    sound: 'tick-mech',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 8.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        cutout: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M15.8 8.2 L13.7 13.7 L8.2 15.8 L10.3 10.3 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 0.95, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'map',
    name: 'Map',
    category: 'arrows-nav',
    tags: ['atlas', 'travel', 'guide', 'geography', 'fold'],
    sound: 'paper-rustle',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3.6 6.4 L9.2 4.3 L14.8 6.4 L19.6 4.6 C20.1 4.4 20.6 4.8 20.6 5.3 L20.6 17.6 L14.8 19.7 L9.2 17.6 L4.4 19.4 C3.9 19.6 3.4 19.2 3.4 18.7 L3.4 6.9 C3.4 6.7 3.5 6.5 3.6 6.4 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 9.2, y1: 4.5, x2: 9.2, y2: 17.4 },
          { type: 'line', x1: 14.8, y1: 6.6, x2: 14.8, y2: 19.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 11.4],
        fillable: true,
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 11.4, r: 1.15, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'map-pin',
    name: 'Map Pin',
    category: 'arrows-nav',
    tags: ['location', 'marker', 'place', 'gps', 'drop-pin'],
    sound: 'bubble-pop',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 20.8],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M8.0 20.6 Q12 21.6 16.0 20.6' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 19.6 C12 19.6 18.3 14.6 18.3 9.5 C18.3 6.0 15.5 3.2 12 3.2 C8.5 3.2 5.7 6.0 5.7 9.5 C5.7 14.6 12 19.6 12 19.6 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 9.5],
        fillable: true,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 9.5, r: 2.4 },
        ],
      },
    ],
  },
  {
    id: 'navigation',
    name: 'Navigation',
    category: 'arrows-nav',
    tags: ['gps', 'arrow', 'cursor', 'location', 'heading'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'secondary',
        pivot: [6.5, 17.5],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.2 15.8 C4.6 17.8 6.2 19.4 8.2 19.8',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M19.8 4.2 C20.3 4.0 20.8 4.5 20.6 5.0 L14.4 19.8 C14.1 20.4 13.2 20.3 13.0 19.7 L11.1 13.6 L5.0 11.7 C4.4 11.5 4.3 10.6 4.9 10.3 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [14.2, 9.8],
        fillable: true,
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 14.2, cy: 9.8, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'route',
    name: 'Route',
    category: 'arrows-nav',
    tags: ['path', 'directions', 'journey', 'waypoints', 'trip'],
    sound: 'bubble-pop',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M8.5 18.0 L13.4 18.0 C15.2 18.0 16.4 16.8 16.4 15.0 C16.4 13.2 15.2 12.0 13.4 12.0 L10.6 12.0 C8.8 12.0 7.6 10.8 7.6 9.0 C7.6 7.2 8.8 6.0 10.6 6.0 L15.5 6.0',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [6.0, 18.0],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 6.0, cy: 18.0, r: 2.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [18.0, 6.0],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 18.0, cy: 6.0, r: 2.5 },
        ],
      },
    ],
  },
  {
    id: 'signpost',
    name: 'Signpost',
    category: 'arrows-nav',
    tags: ['wayfinding', 'directions', 'trail', 'choice', 'boards'],
    sound: 'wood-tap',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 3.4, x2: 12, y2: 20.8 },
          { type: 'line', x1: 9.2, y1: 20.8, x2: 14.8, y2: 20.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 7.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6.0 5.2 L17.2 5.2 L19.8 7.4 L17.2 9.6 L6.0 9.6 C5.3 9.6 4.8 9.1 4.8 8.4 L4.8 6.4 C4.8 5.7 5.3 5.2 6.0 5.2 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M18.0 12.0 L6.8 12.0 L4.2 14.2 L6.8 16.4 L18.0 16.4 C18.7 16.4 19.2 15.9 19.2 15.2 L19.2 13.2 C19.2 12.5 18.7 12.0 18.0 12.0 Z',
          },
        ],
      },
    ],
  },
  {
    id: 'globe',
    name: 'Globe',
    category: 'arrows-nav',
    tags: ['world', 'earth', 'international', 'web', 'language'],
    sound: 'whoosh-launch',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 8.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'ellipse', cx: 12, cy: 12, rx: 3.8, ry: 8.7 },
          { type: 'line', x1: 3.5, y1: 12, x2: 20.5, y2: 12 },
          { type: 'path', d: 'M5.2 7.8 Q12 9.4 18.8 7.8' },
          { type: 'path', d: 'M5.2 16.2 Q12 14.6 18.8 16.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [19.4, 4.6],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 19.6, cy: 4.6, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'radar',
    name: 'Radar',
    category: 'arrows-nav',
    tags: ['scan', 'sonar', 'detect', 'nearby', 'signal'],
    sound: 'tick-mech',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 8.8 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 4.6 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 12, y1: 12, x2: 17.8, y2: 6.2 },
        ],
      },
      {
        role: 'accent',
        pivot: [15.8, 13.8],
        fillable: true,
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 15.6, cy: 14.0, r: 1.15, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'target',
    name: 'Target',
    category: 'arrows-nav',
    tags: ['bullseye', 'goal', 'focus', 'aim', 'objective'],
    sound: 'soft-thud',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 8.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 5.0 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 1.6, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'crosshair',
    name: 'Crosshair',
    category: 'arrows-nav',
    tags: ['locate', 'center', 'gps', 'reticle', 'precision'],
    sound: 'shutter-click',
    preset: 'shutter-snap',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 6.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 12, y1: 3.0, x2: 12, y2: 6.4 },
          { type: 'line', x1: 12, y1: 17.6, x2: 12, y2: 21.0 },
          { type: 'line', x1: 3.0, y1: 12, x2: 6.4, y2: 12 },
          { type: 'line', x1: 17.6, y1: 12, x2: 21.0, y2: 12 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 1.4, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'maximize',
    name: 'Maximize',
    category: 'arrows-nav',
    tags: ['expand', 'fullscreen', 'enlarge', 'zoom', 'scale'],
    sound: 'spring-boing',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '14.5,4.2 19.8,4.2 19.8,9.5' },
          { type: 'line', x1: 14.0, y1: 10.0, x2: 19.6, y2: 4.4 },
          { type: 'polyline', points: '9.5,19.8 4.2,19.8 4.2,14.5' },
          { type: 'line', x1: 10.0, y1: 14.0, x2: 4.4, y2: 19.6 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'polyline', points: '4.2,9.2 4.2,4.2 9.2,4.2' },
          { type: 'polyline', points: '19.8,14.8 19.8,19.8 14.8,19.8' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'minimize',
    name: 'Minimize',
    category: 'arrows-nav',
    tags: ['shrink', 'collapse', 'exit-fullscreen', 'compact', 'scale'],
    sound: 'shutter-click',
    preset: 'snip-clamp',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '14.2,5.0 14.2,9.8 19.0,9.8' },
          { type: 'line', x1: 19.8, y1: 4.2, x2: 14.4, y2: 9.6 },
          { type: 'polyline', points: '9.8,19.0 9.8,14.2 5.0,14.2' },
          { type: 'line', x1: 4.2, y1: 19.8, x2: 9.6, y2: 14.4 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'polyline', points: '9.5,4.4 9.5,9.5 4.4,9.5' },
          { type: 'polyline', points: '14.5,19.6 14.5,14.5 19.6,14.5' },
        ],
      },
    ],
  },
  {
    id: 'move',
    name: 'Move',
    category: 'arrows-nav',
    tags: ['drag', 'pan', 'reposition', 'four-way', 'arrange'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 4.0, x2: 12, y2: 20.0 },
          { type: 'line', x1: 4.0, y1: 12, x2: 20.0, y2: 12 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '9.4,6.4 12,3.8 14.6,6.4' },
          { type: 'polyline', points: '9.4,17.6 12,20.2 14.6,17.6' },
          { type: 'polyline', points: '6.4,9.4 3.8,12 6.4,14.6' },
          { type: 'polyline', points: '17.6,9.4 20.2,12 17.6,14.6' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 1.3, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'shuffle',
    name: 'Shuffle',
    category: 'arrows-nav',
    tags: ['random', 'mix', 'swap', 'reorder', 'cross'],
    sound: 'whoosh-launch',
    preset: 'flip-turn',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.0 17.4 L7.2 17.4 C8.8 17.4 10.0 16.4 10.9 14.8 L13.1 9.2 C14.0 7.6 15.2 6.6 16.8 6.6 L19.6 6.6',
          },
          { type: 'polyline', points: '16.6,4.0 19.8,6.6 16.6,9.2' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.0 6.6 L7.2 6.6 C8.8 6.6 10.0 7.6 10.9 9.2 L13.1 14.8 C14.0 16.4 15.2 17.4 16.8 17.4 L19.6 17.4',
          },
          { type: 'polyline', points: '16.6,14.8 19.8,17.4 16.6,20.0' },
        ],
      },
    ],
  },
  {
    id: 'repeat',
    name: 'Repeat',
    category: 'arrows-nav',
    tags: ['loop', 'cycle', 'replay', 'continuous', 'again'],
    sound: 'tick-mech',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 8],
        fillable: false,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.6 11.4 L4.6 9.8 C4.6 7.8 6.2 6.2 8.2 6.2 L19.0 6.2',
          },
          { type: 'polyline', points: '16.2,3.6 19.4,6.2 16.2,8.8' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 16],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M19.4 12.6 L19.4 14.2 C19.4 16.2 17.8 17.8 15.8 17.8 L5.0 17.8',
          },
          { type: 'polyline', points: '7.8,15.2 4.6,17.8 7.8,20.4' },
        ],
      },
    ],
  },
  {
    id: 'undo',
    name: 'Undo',
    category: 'arrows-nav',
    tags: ['back', 'revert', 'history', 'step-back', 'cancel'],
    sound: 'spring-boing',
    preset: 'flip-turn',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 13],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5.2 9.4 L13.4 9.4 C16.6 9.4 19.2 11.8 19.2 14.8 C19.2 17.4 17.1 19.2 14.4 19.2 L11.4 19.2',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [7.5, 9.4],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '9.0,5.6 4.8,9.4 9.0,13.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [11.4, 19.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 11.2, cy: 19.2, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'redo',
    name: 'Redo',
    category: 'arrows-nav',
    tags: ['forward', 'repeat', 'history', 'restore', 'advance'],
    sound: 'spring-boing',
    preset: 'flip-turn',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 13],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M18.8 9.4 L10.6 9.4 C7.4 9.4 4.8 11.8 4.8 14.8 C4.8 17.4 6.9 19.2 9.6 19.2 L12.6 19.2',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [16.5, 9.4],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '15.0,5.6 19.2,9.4 15.0,13.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [12.8, 19.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12.8, cy: 19.2, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'upload',
    name: 'Upload',
    category: 'arrows-nav',
    tags: ['export', 'publish', 'send', 'cloud', 'share'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 17.5],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.2 15.0 L4.2 17.4 C4.2 18.8 5.4 20.0 6.8 20.0 L17.2 20.0 C18.6 20.0 19.8 18.8 19.8 17.4 L19.8 15.0',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 10],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 12, y1: 15.4, x2: 12, y2: 4.8 },
          { type: 'polyline', points: '7.6,8.8 12,4.4 16.4,8.8' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 17.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 17.4, r: 0.95, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'download',
    name: 'Download',
    category: 'arrows-nav',
    tags: ['save', 'import', 'fetch', 'install', 'receive'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 17.5],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.2 15.0 L4.2 17.4 C4.2 18.8 5.4 20.0 6.8 20.0 L17.2 20.0 C18.6 20.0 19.8 18.8 19.8 17.4 L19.8 15.0',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 10],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 12, y1: 4.2, x2: 12, y2: 14.8 },
          { type: 'polyline', points: '7.6,10.8 12,15.2 16.4,10.8' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 17.6],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 17.6, r: 0.95, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'log-in',
    name: 'Log In',
    category: 'arrows-nav',
    tags: ['signin', 'enter', 'auth', 'door', 'access'],
    sound: 'lid-pop',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [16, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M13.6 4.4 L17.4 4.4 C18.8 4.4 19.8 5.4 19.8 6.8 L19.8 17.2 C19.8 18.6 18.8 19.6 17.4 19.6 L13.6 19.6',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [10, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 4.2, y1: 12, x2: 14.6, y2: 12 },
          { type: 'polyline', points: '10.6,8.0 14.8,12 10.6,16.0' },
        ],
      },
      {
        role: 'accent',
        pivot: [17.2, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 17.2, cy: 12, r: 0.95, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'log-out',
    name: 'Log Out',
    category: 'arrows-nav',
    tags: ['signout', 'exit', 'leave', 'door', 'disconnect'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'secondary',
        pivot: [8, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M10.4 4.4 L6.6 4.4 C5.2 4.4 4.2 5.4 4.2 6.8 L4.2 17.2 C4.2 18.6 5.2 19.6 6.6 19.6 L10.4 19.6',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [14, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 9.4, y1: 12, x2: 19.6, y2: 12 },
          { type: 'polyline', points: '15.6,8.0 19.8,12 15.6,16.0' },
        ],
      },
      {
        role: 'accent',
        pivot: [6.8, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 6.8, cy: 12, r: 0.95, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'panel-left',
    name: 'Panel Left',
    category: 'arrows-nav',
    tags: ['sidebar', 'layout', 'drawer', 'navigation', 'window'],
    sound: 'tick-mech',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.4, y: 4.4, width: 17.2, height: 15.2, rx: 3.0 },
        ],
      },
      {
        role: 'secondary',
        pivot: [9.4, 12],
        fillable: false,
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 9.4, y1: 4.6, x2: 9.4, y2: 19.4 },
        ],
      },
      {
        role: 'detail',
        pivot: [6.4, 11],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'line', x1: 5.6, y1: 8.8, x2: 7.4, y2: 8.8 },
          { type: 'line', x1: 5.6, y1: 12.0, x2: 7.4, y2: 12.0 },
          { type: 'line', x1: 5.6, y1: 15.2, x2: 7.0, y2: 15.2 },
        ],
      },
    ],
  },
];
