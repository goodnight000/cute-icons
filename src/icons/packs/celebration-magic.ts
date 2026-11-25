import type { IconDef } from '../../types';

export const CELEBRATION_MAGIC_ICONS: IconDef[] = [
  {
    id: 'party-popper',
    name: 'Party Popper',
    category: 'celebration-magic',
    tags: ['tada', 'celebrate', 'confetti', 'birthday', 'congrats', 'launch'],
    sound: 'lid-pop',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [7, 17],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M 4.4 18.5 L 8.2 10.2 A 1.2 1.2 0 0 1 10.1 9.8 L 14.2 13.9 A 1.2 1.2 0 0 1 13.8 15.8 L 5.5 19.6 A 1 1 0 0 1 4.4 18.5 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [8.6, 15.4],
        cutout: true,
        shapes: [
          { type: 'line', x1: 6.8, y1: 13.5, x2: 10.5, y2: 17.2 },
        ],
      },
      {
        role: 'accent',
        pivot: [14, 10],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 12.8 8.8 Q 14.6 5.2 18 4.2' },
          { type: 'path', d: 'M 15.2 11.2 Q 18.2 10.2 20.5 11.8' },
          { type: 'line', x1: 12.5, y1: 5.4, x2: 13.8, y2: 3.3 },
          { type: 'circle', cx: 19.2, cy: 7.4, r: 0.95, fillDot: true },
          { type: 'circle', cx: 16.5, cy: 15, r: 0.9, fillDot: true },
          { type: 'circle', cx: 9.2, cy: 5.4, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'confetti-burst',
    name: 'Confetti Burst',
    category: 'celebration-magic',
    tags: ['party', 'streamers', 'festive', 'joy', 'sparkle', 'celebration'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 10.2 10.2 Q 6.5 8 4.4 4.5' },
          { type: 'path', d: 'M 13.8 10.2 Q 17.2 7.5 19.8 5.2' },
          { type: 'path', d: 'M 10.2 14 Q 6.8 16.5 4.2 19.2' },
          { type: 'path', d: 'M 14 14 Q 17.6 15.5 20.2 18.8' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 12 8.2 L 13.1 10.9 L 15.8 12 L 13.1 13.1 L 12 15.8 L 10.9 13.1 L 8.2 12 L 10.9 10.9 Z' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 4.2, r: 1, fillDot: true },
          { type: 'circle', cx: 20.2, cy: 11.8, r: 0.95, fillDot: true },
          { type: 'circle', cx: 12, cy: 19.8, r: 1, fillDot: true },
          { type: 'circle', cx: 3.8, cy: 12.2, r: 0.95, fillDot: true },
          { type: 'circle', cx: 8, cy: 6.2, r: 0.7, fillDot: true },
          { type: 'circle', cx: 16.8, cy: 18.2, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'party-balloon',
    name: 'Party Balloon',
    category: 'celebration-magic',
    tags: ['helium', 'float', 'birthday', 'event', 'festival', 'fun'],
    sound: 'bubble-pop',
    preset: 'float-bob',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 17.5],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 10.8 17.8 L 12 16.6 L 13.2 17.8 Z' },
          { type: 'path', d: 'M 12 17.8 C 10.4 18.9 13.6 19.9 12 21.3' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 9.8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12 3 C 8.1 3 5.5 6 5.5 9.8 C 5.5 13.2 8.4 16.4 12 16.8 C 15.6 16.4 18.5 13.2 18.5 9.8 C 18.5 6 15.9 3 12 3 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [9.8, 7.2],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M 8.6 8.8 C 8.6 6.8 9.8 5.6 11.2 5.4' },
        ],
      },
    ],
  },
  {
    id: 'fireworks',
    name: 'Fireworks',
    category: 'celebration-magic',
    tags: ['new-year', 'pyrotechnics', 'burst', 'night', 'festival', 'celebration'],
    sound: 'lid-pop',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 12, y1: 8.2, x2: 12, y2: 3.8 },
          { type: 'line', x1: 12, y1: 13.8, x2: 12, y2: 18.2 },
          { type: 'line', x1: 9.2, y1: 11, x2: 4.8, y2: 11 },
          { type: 'line', x1: 14.8, y1: 11, x2: 19.2, y2: 11 },
          { type: 'line', x1: 10, y1: 9, x2: 6.8, y2: 5.8 },
          { type: 'line', x1: 14, y1: 9, x2: 17.2, y2: 5.8 },
          { type: 'line', x1: 10, y1: 13, x2: 6.8, y2: 16.2 },
          { type: 'line', x1: 14, y1: 13, x2: 17.2, y2: 16.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 11],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 11, r: 1.7, fillDot: true },
          { type: 'path', d: 'M 12 21.2 Q 11.8 19.8 12 19' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 11],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 8.8, cy: 3.6, r: 0.85, fillDot: true },
          { type: 'circle', cx: 15.2, cy: 3.6, r: 0.85, fillDot: true },
          { type: 'circle', cx: 19.6, cy: 8, r: 0.85, fillDot: true },
          { type: 'circle', cx: 19.6, cy: 14, r: 0.85, fillDot: true },
          { type: 'circle', cx: 4.4, cy: 8, r: 0.85, fillDot: true },
          { type: 'circle', cx: 4.4, cy: 14, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'sparkler-stick',
    name: 'Sparkler Stick',
    category: 'celebration-magic',
    tags: ['sparkle', 'firework', 'holiday', 'glow', 'party', 'light'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'secondary',
        pivot: [6, 18],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 4, y1: 20, x2: 14.5, y2: 9.5 },
        ],
      },
      {
        role: 'primary',
        pivot: [14.5, 9.5],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 14.5, y1: 3.5, x2: 14.5, y2: 6.5 },
          { type: 'line', x1: 14.5, y1: 12.5, x2: 14.5, y2: 15.5 },
          { type: 'line', x1: 8.5, y1: 9.5, x2: 11.5, y2: 9.5 },
          { type: 'line', x1: 17.5, y1: 9.5, x2: 20.5, y2: 9.5 },
          { type: 'line', x1: 10.5, y1: 5.5, x2: 12.5, y2: 7.5 },
          { type: 'line', x1: 16.5, y1: 7.5, x2: 18.5, y2: 5.5 },
          { type: 'line', x1: 16.5, y1: 11.5, x2: 18.5, y2: 13.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [14.5, 9.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 14.5, cy: 9.5, r: 1.6, fillDot: true },
          { type: 'circle', cx: 10, cy: 3.8, r: 0.75, fillDot: true },
          { type: 'circle', cx: 20.2, cy: 6.5, r: 0.75, fillDot: true },
          { type: 'circle', cx: 19.5, cy: 14.8, r: 0.7, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'birthday-cake',
    name: 'Birthday Cake',
    category: 'celebration-magic',
    tags: ['candles', 'frosting', 'wish', 'dessert', 'anniversary', 'party'],
    sound: 'sparkle-chime',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 9.2],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 8, y1: 7.8, x2: 8, y2: 11 },
          { type: 'line', x1: 12, y1: 7.2, x2: 12, y2: 11 },
          { type: 'line', x1: 16, y1: 7.8, x2: 16, y2: 11 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 15.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 4, y: 11, width: 16, height: 9, rx: 2.2 },
          { type: 'line', x1: 2.8, y1: 20, x2: 21.2, y2: 20 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M 4.6 14.2 Q 6.4 16 8.2 14.2 T 12 14.2 T 15.8 14.2 T 19.4 14.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 5.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 12 3 C 12 3 10.9 4.4 10.9 5.2 A 1.1 1.1 0 0 0 13.1 5.2 C 13.1 4.4 12 3 12 3 Z' },
          { type: 'circle', cx: 8, cy: 5.5, r: 0.95, fillDot: true },
          { type: 'circle', cx: 16, cy: 5.5, r: 0.95, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'champagne-bottle',
    name: 'Champagne Bottle',
    category: 'celebration-magic',
    tags: ['cork', 'pop', 'toast', 'bubbly', 'victory', 'new-year'],
    sound: 'lid-pop',
    preset: 'lid-pop',
    layers: [
      {
        role: 'primary',
        pivot: [9.5, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12.8 8.2 L 15.8 11.2 L 13.8 13.2 C 13.8 14.6 13.4 15.6 12.2 16.8 L 9.4 19.6 A 1.8 1.8 0 0 1 6.8 19.6 L 4.4 17.2 A 1.8 1.8 0 0 1 4.4 14.6 L 7.2 11.8 C 8.4 10.6 9.4 10.2 10.8 10.2 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [9, 15],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.2, y1: 13.4, x2: 10.6, y2: 16.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [17, 7],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 16.8 5.2 L 18.8 7.2 L 17.2 8.8 L 15.2 6.8 Z' },
        ],
      },
      {
        role: 'accent',
        pivot: [17, 6.5],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 19.8, cy: 4.2, r: 0.9, fillDot: true },
          { type: 'circle', cx: 14.2, cy: 3.8, r: 0.85, fillDot: true },
          { type: 'circle', cx: 20.2, cy: 9.6, r: 0.8, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'clinking-glasses',
    name: 'Clinking Glasses',
    category: 'celebration-magic',
    tags: ['cheers', 'toast', 'champagne', 'wedding', 'celebrate', 'drinks'],
    sound: 'metal-clink',
    preset: 'snip-clamp',
    layers: [
      {
        role: 'primary',
        pivot: [8.5, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 4.5 7.5 L 8.8 6 L 10.5 11.2 A 2.3 2.3 0 0 1 6.2 12.7 Z' },
          { type: 'line', x1: 8.4, y1: 13.5, x2: 6.8, y2: 18.8 },
          { type: 'line', x1: 4.8, y1: 18.2, x2: 8.8, y2: 19.4 },
        ],
      },
      {
        role: 'secondary',
        pivot: [15.5, 14],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 19.5 7.5 L 15.2 6 L 13.5 11.2 A 2.3 2.3 0 0 0 17.8 12.7 Z' },
          { type: 'line', x1: 15.6, y1: 13.5, x2: 17.2, y2: 18.8 },
          { type: 'line', x1: 15.2, y1: 19.4, x2: 19.2, y2: 18.2 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 4.2],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 2.7, x2: 12, y2: 4.5 },
          { type: 'line', x1: 9.6, y1: 3.6, x2: 10.6, y2: 4.9 },
          { type: 'line', x1: 14.4, y1: 3.6, x2: 13.4, y2: 4.9 },
        ],
      },
    ],
  },
  {
    id: 'magic-wand',
    name: 'Magic Wand',
    category: 'celebration-magic',
    tags: ['spell', 'wizard', 'ai', 'enchant', 'sparkle', 'star'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'secondary',
        pivot: [7.5, 16.5],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 4, y1: 20, x2: 12.8, y2: 11.2 },
          { type: 'line', x1: 6.2, y1: 16.2, x2: 7.8, y2: 17.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [15.2, 8.8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 15.2 3.8 L 16.7 7 L 20.2 7.4 L 17.6 9.8 L 18.3 13.2 L 15.2 11.5 L 12.1 13.2 L 12.8 9.8 L 10.2 7.4 L 13.7 7 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 8],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 7.5, cy: 6.2, r: 0.9, fillDot: true },
          { type: 'circle', cx: 19.8, cy: 15.2, r: 0.85, fillDot: true },
          { type: 'circle', cx: 5.5, cy: 11.5, r: 0.7, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'crystal-ball',
    name: 'Crystal Ball',
    category: 'celebration-magic',
    tags: ['fortune', 'mystic', 'oracle', 'psychic', 'predict', 'orb'],
    sound: 'sparkle-chime',
    preset: 'float-bob',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 7.5 16.6 H 16.5 L 18.2 19.6 A 1 1 0 0 1 17.3 21 H 6.7 A 1 1 0 0 1 5.8 19.6 Z' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 10.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 10.2, r: 6.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 10.2],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 12 7.2 L 12.8 9.4 L 15 10.2 L 12.8 11 L 12 13.2 L 11.2 11 L 9 10.2 L 11.2 9.4 Z' },
          { type: 'path', d: 'M 8.2 8.2 A 4.4 4.4 0 0 1 10.6 6.2' },
        ],
      },
    ],
  },
  {
    id: 'magic-potion',
    name: 'Magic Potion',
    category: 'celebration-magic',
    tags: ['elixir', 'alchemy', 'mana', 'brew', 'bottle', 'fantasy'],
    sound: 'bubble-pop',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 9.8, y: 3.2, width: 4.4, height: 2.8, rx: 1 },
          { type: 'line', x1: 8.5, y1: 6.4, x2: 15.5, y2: 6.4 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 9.6 6.4 V 9.4 A 6.2 6.2 0 1 0 14.4 9.4 V 6.4 Z' },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15.5],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M 6.8 14.4 Q 9.4 13.2 12 14.4 T 17.2 14.4' },
          { type: 'circle', cx: 10.4, cy: 17.2, r: 0.85, fillDot: true },
          { type: 'circle', cx: 13.8, cy: 16.8, r: 0.7, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [17, 7],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 18.4, cy: 6.6, r: 0.85, fillDot: true },
          { type: 'circle', cx: 5.8, cy: 7.8, r: 0.7, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'wizard-hat',
    name: 'Wizard Hat',
    category: 'celebration-magic',
    tags: ['mage', 'sorcerer', 'witch', 'magic', 'fantasy', 'spell'],
    sound: 'sparkle-chime',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 17.8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 3.2 17.6 C 5.5 15.6 18.5 15.6 20.8 17.6 C 18.8 19.8 5.2 19.8 3.2 17.6 Z' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 6.5 16.6 L 11.2 4.5 C 11.8 3.2 13.4 3.4 14.4 4.8 L 17.5 16.6 Z' },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15.2],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M 7.2 15.2 Q 12 14.2 16.8 15.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [12.2, 10.6],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 12.2 8.2 L 12.9 10 L 14.7 10.7 L 12.9 11.4 L 12.2 13.2 L 11.5 11.4 L 9.7 10.7 L 11.5 10 Z' },
        ],
      },
    ],
  },
  {
    id: 'shooting-star',
    name: 'Shooting Star',
    category: 'celebration-magic',
    tags: ['wish', 'dream', 'magic', 'night', 'sparkle', 'sky'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'secondary',
        pivot: [7.5, 15],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 10.5 11.8 Q 6.5 13.8 3.2 17.2' },
          { type: 'path', d: 'M 12.8 14.2 Q 9.5 16.8 6.5 20.2' },
          { type: 'path', d: 'M 9 9.2 Q 5.8 10.6 3.6 12.8' },
        ],
      },
      {
        role: 'primary',
        pivot: [15.2, 8.8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 15.2 3.5 L 16.8 6.8 L 20.5 7.3 L 17.8 9.9 L 18.5 13.5 L 15.2 11.8 L 11.9 13.5 L 12.6 9.9 L 9.9 7.3 L 13.6 6.8 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [17, 17.5],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 18.5, cy: 17.2, r: 0.85, fillDot: true },
          { type: 'circle', cx: 14.2, cy: 18.8, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'paper-lantern',
    name: 'Paper Lantern',
    category: 'celebration-magic',
    tags: ['festival', 'lunar', 'glow', 'lamp', 'decor', 'celebration'],
    sound: 'brass-chime',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 4.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 2.6, x2: 12, y2: 4.2 },
          { type: 'rect', x: 9, y: 4.2, width: 6, height: 1.8, rx: 0.8 },
          { type: 'rect', x: 9.2, y: 16, width: 5.6, height: 1.8, rx: 0.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 11],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'ellipse', cx: 12, cy: 11, rx: 6.8, ry: 5.8 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 11],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12, y1: 5.4, x2: 12, y2: 16.6 },
          { type: 'path', d: 'M 9.2 5.8 C 7.5 8.5 7.5 13.5 9.2 16.2' },
          { type: 'path', d: 'M 14.8 5.8 C 16.5 8.5 16.5 13.5 14.8 16.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 17.8],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 17.8, x2: 12, y2: 21 },
          { type: 'line', x1: 12, y1: 18.4, x2: 10.6, y2: 20.8 },
          { type: 'line', x1: 12, y1: 18.4, x2: 13.4, y2: 20.8 },
        ],
      },
    ],
  },
  {
    id: 'festive-bell',
    name: 'Festive Bell',
    category: 'celebration-magic',
    tags: ['jingle', 'holiday', 'christmas', 'chime', 'bow', 'ring'],
    sound: 'brass-chime',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 19.2, r: 1.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 6.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12 6.5 C 8.4 6.5 6.4 9 6 12.8 L 4.6 16.2 A 1.2 1.2 0 0 0 5.7 17.8 H 18.3 A 1.2 1.2 0 0 0 19.4 16.2 L 18 12.8 C 17.6 9 15.6 6.5 12 6.5 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 5.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 12 5.8 C 10.2 3.2 7.2 3.8 7.6 5.8 C 8 7.2 10.5 6.8 12 5.8 Z' },
          { type: 'path', d: 'M 12 5.8 C 13.8 3.2 16.8 3.8 16.4 5.8 C 16 7.2 13.5 6.8 12 5.8 Z' },
        ],
      },
    ],
  },
  {
    id: 'holiday-wreath',
    name: 'Holiday Wreath',
    category: 'celebration-magic',
    tags: ['christmas', 'winter', 'holly', 'garland', 'door', 'festive'],
    sound: 'brass-chime',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.6],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 11.6, r: 7.8 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 11.6],
        fillable: true,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 11.6, r: 3.9 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 18.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 12 17.6 C 9.8 15.8 7.6 16.8 8.2 18.8 C 8.6 20 10.8 19.2 12 17.6 Z' },
          { type: 'path', d: 'M 12 17.6 C 14.2 15.8 16.4 16.8 15.8 18.8 C 15.4 20 13.2 19.2 12 17.6 Z' },
          { type: 'line', x1: 11.4, y1: 18.4, x2: 9.8, y2: 21 },
          { type: 'line', x1: 12.6, y1: 18.4, x2: 14.2, y2: 21 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 11.6],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 5.8, r: 0.9, fillDot: true },
          { type: 'circle', cx: 6.2, cy: 11.6, r: 0.9, fillDot: true },
          { type: 'circle', cx: 17.8, cy: 11.6, r: 0.9, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'candy-cane',
    name: 'Candy Cane',
    category: 'celebration-magic',
    tags: ['peppermint', 'sweet', 'christmas', 'treat', 'holiday', 'stripe'],
    sound: 'wood-tap',
    preset: 'swing-lag',
    layers: [
      {
        role: 'primary',
        pivot: [12, 8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 13.1 19.2 V 7.8 A 1.7 1.7 0 0 0 9.7 7.8 V 9.8 A 1.7 1.7 0 0 1 6.3 9.8 V 7.8 A 5.1 5.1 0 0 1 16.5 7.8 V 19.2 A 1.7 1.7 0 0 1 13.1 19.2 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 13.1, y1: 16.4, x2: 16.5, y2: 14.6 },
          { type: 'line', x1: 13.1, y1: 12.2, x2: 16.5, y2: 10.4 },
          { type: 'line', x1: 12.6, y1: 6.2, x2: 15.4, y2: 4.4 },
          { type: 'line', x1: 6.5, y1: 6.8, x2: 9.8, y2: 8 },
        ],
      },
    ],
  },
  {
    id: 'jack-o-lantern',
    name: 'Jack-o-Lantern',
    category: 'celebration-magic',
    tags: ['pumpkin', 'halloween', 'spooky', 'autumn', 'carved', 'october'],
    sound: 'wood-tap',
    preset: 'blink-wink',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5.2],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 11.2 6.8 C 11 4.8 11.8 3.6 13.5 3.4 C 13.8 4.6 13.2 5.6 13 6.8 Z' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 13.6],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12 6.6 C 6.5 6.2 3.4 9.5 3.4 13.6 C 3.4 17.8 6.5 20.6 12 20.2 C 17.5 20.6 20.6 17.8 20.6 13.6 C 20.6 9.5 17.5 6.2 12 6.6 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 13.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'polygon', points: '7.4,12.2 9.1,9.8 10.4,12.2' },
          { type: 'polygon', points: '13.6,12.2 14.9,9.8 16.6,12.2' },
          { type: 'path', d: 'M 7.5 15.2 L 9.4 16.8 L 11 15.5 L 12 16.8 L 13 15.5 L 14.6 16.8 L 16.5 15.2' },
        ],
      },
    ],
  },
  {
    id: 'flying-bat',
    name: 'Flying Bat',
    category: 'celebration-magic',
    tags: ['halloween', 'night', 'vampire', 'spooky', 'wings', 'gothic'],
    sound: 'paper-rustle',
    preset: 'float-bob',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12 8.2 L 10.6 6.4 L 9.8 8.6 C 7.2 7.2 4.4 7.8 2.8 10.2 C 4.2 11.2 4.6 12.8 4.4 14.4 C 6.2 13.6 7.8 14 8.8 15.6 C 9.8 14.6 11 15.4 12 16.8 C 13 15.4 14.2 14.6 15.2 15.6 C 16.2 14 17.8 13.6 19.6 14.4 C 19.4 12.8 19.8 11.2 21.2 10.2 C 19.6 7.8 16.8 7.2 14.2 8.6 L 13.4 6.4 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 10.8],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 10.7, cy: 10.8, r: 0.75, fillDot: true },
          { type: 'circle', cx: 13.3, cy: 10.8, r: 0.75, fillDot: true },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 5],
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 18.6, cy: 4.8, r: 0.75, fillDot: true },
          { type: 'circle', cx: 5.4, cy: 5.2, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'witch-cauldron',
    name: 'Witch Cauldron',
    category: 'celebration-magic',
    tags: ['potion', 'brew', 'halloween', 'magic', 'bubbles', 'kettle'],
    sound: 'bubble-pop',
    preset: 'peek-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 8.2, y1: 18.8, x2: 7.2, y2: 21 },
          { type: 'line', x1: 15.8, y1: 18.8, x2: 16.8, y2: 21 },
          { type: 'path', d: 'M 5.2 13.5 A 1.5 1.5 0 0 0 5.2 16.2' },
          { type: 'path', d: 'M 18.8 13.5 A 1.5 1.5 0 0 1 18.8 16.2' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14.8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 5 9.8 H 19 A 1.1 1.1 0 0 1 19 12 H 18.6 C 19.4 16.2 16.6 19.6 12 19.6 C 7.4 19.6 4.6 16.2 5.4 12 H 5 A 1.1 1.1 0 0 1 5 9.8 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 6.5],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 9.2, cy: 7.4, r: 1.45, fillDot: true },
          { type: 'circle', cx: 13.8, cy: 6.4, r: 1.85, fillDot: true },
          { type: 'circle', cx: 11.4, cy: 3.8, r: 1.05, fillDot: true },
          { type: 'circle', cx: 16.6, cy: 8.2, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'snowman',
    name: 'Snowman',
    category: 'celebration-magic',
    tags: ['winter', 'frosty', 'holiday', 'snow', 'christmas', 'cold'],
    sound: 'soft-thud',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 9.5, y: 3.2, width: 5, height: 3.6, rx: 0.8 },
          { type: 'line', x1: 8, y1: 6.8, x2: 16, y2: 6.8 },
          { type: 'line', x1: 7.8, y1: 14.6, x2: 4.2, y2: 12.2 },
          { type: 'line', x1: 16.2, y1: 14.6, x2: 19.8, y2: 12.2 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 15],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 16.4, r: 4.6 },
          { type: 'circle', cx: 12, cy: 9.6, r: 3.1 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 13],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 10.9, cy: 9.2, r: 0.6, fillDot: true },
          { type: 'circle', cx: 13.1, cy: 9.2, r: 0.6, fillDot: true },
          { type: 'line', x1: 9.6, y1: 12.4, x2: 14.4, y2: 12.4 },
          { type: 'circle', cx: 12, cy: 15.2, r: 0.65, fillDot: true },
          { type: 'circle', cx: 12, cy: 17.6, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'ornament-bauble',
    name: 'Ornament Bauble',
    category: 'celebration-magic',
    tags: ['christmas', 'tree', 'decor', 'holiday', 'sphere', 'festive'],
    sound: 'brass-chime',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 3.8, r: 1.3 },
          { type: 'rect', x: 9.8, y: 5.2, width: 4.4, height: 2.2, rx: 0.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 7.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 14, r: 6.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 5.6 14 L 7.8 12.2 L 10 14 L 12 12.2 L 14 14 L 16.2 12.2 L 18.4 14' },
          { type: 'circle', cx: 12, cy: 16.9, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'wax-seal',
    name: 'Wax Seal',
    category: 'celebration-magic',
    tags: ['stamp', 'royal', 'letter', 'invite', 'certificate', 'official'],
    sound: 'soft-thud',
    preset: 'press-click',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 8.2 15.5 L 7 21.2 L 9.8 19.6 L 11.4 21.2 L 11.4 16.5 Z' },
          { type: 'path', d: 'M 15.8 15.5 L 17 21.2 L 14.2 19.6 L 12.6 21.2 L 12.6 16.5 Z' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 10.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12 3.2 C 13.4 3.2 14.3 4.2 15.6 4.4 C 17 4.6 18.1 5.6 18.3 7 C 18.5 8.3 19.4 9.2 19.4 10.5 C 19.4 11.8 18.5 12.7 18.3 14 C 18.1 15.4 17 16.4 15.6 16.6 C 14.3 16.8 13.4 17.8 12 17.8 C 10.6 17.8 9.7 16.8 8.4 16.6 C 7 16.4 5.9 15.4 5.7 14 C 5.5 12.7 4.6 11.8 4.6 10.5 C 4.6 9.2 5.5 8.3 5.7 7 C 5.9 5.6 7 4.6 8.4 4.4 C 9.7 4.2 10.6 3.2 12 3.2 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 10.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 10.5, r: 4.3 },
          { type: 'circle', cx: 12, cy: 10.5, r: 1.1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'rosette-ribbon',
    name: 'Rosette Ribbon',
    category: 'celebration-magic',
    tags: ['award', 'prize', 'medal', 'winner', 'badge', 'honor'],
    sound: 'sparkle-chime',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 8.5 14.5 L 7 21 L 10.2 19.6 L 12 21 L 13.8 19.6 L 17 21 L 15.5 14.5 Z' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 10],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'polygon',
            points:
              '19,10 17.4,11.45 18.06,13.5 15.96,13.96 15.5,16.06 13.45,15.4 12,17 10.55,15.4 8.5,16.06 8.04,13.96 5.94,13.5 6.6,11.45 5,10 6.6,8.55 5.94,6.5 8.04,6.04 8.5,3.94 10.55,4.6 12,3 13.45,4.6 15.5,3.94 15.96,6.04 18.06,6.5 17.4,8.55',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 10],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 10, r: 3.3 },
          { type: 'circle', cx: 12, cy: 10, r: 1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'disco-ball',
    name: 'Disco Ball',
    category: 'celebration-magic',
    tags: ['dance', 'party', 'club', 'mirror', 'groove', 'music'],
    sound: 'sparkle-chime',
    preset: 'spin-spring',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 4.2],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 2.5, x2: 12, y2: 6 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 12.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12.8, r: 6.8 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 5.4, y1: 12.8, x2: 18.6, y2: 12.8 },
          { type: 'line', x1: 6.6, y1: 9.6, x2: 17.4, y2: 9.6 },
          { type: 'line', x1: 6.6, y1: 16, x2: 17.4, y2: 16 },
          { type: 'line', x1: 12, y1: 6.2, x2: 12, y2: 19.4 },
          { type: 'path', d: 'M 9.6 6.5 C 8 9.8 8 15.8 9.6 19.1' },
          { type: 'path', d: 'M 14.4 6.5 C 16 9.8 16 15.8 14.4 19.1' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12.8],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 4.2, cy: 6.2, r: 0.9, fillDot: true },
          { type: 'circle', cx: 19.8, cy: 7.2, r: 0.95, fillDot: true },
          { type: 'circle', cx: 20.2, cy: 18.2, r: 0.8, fillDot: true },
          { type: 'circle', cx: 3.8, cy: 17.8, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'theater-masks',
    name: 'Theater Masks',
    category: 'celebration-magic',
    tags: ['drama', 'comedy', 'tragedy', 'stage', 'acting', 'broadway'],
    sound: 'music-note',
    preset: 'flip-turn',
    layers: [
      {
        role: 'secondary',
        pivot: [15.2, 14.2],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M 10.5 9.2 C 13 8.4 17.5 8.4 19.8 9.8 C 20.6 14.5 18.8 19.4 15 20.4 C 11.4 19.4 9.8 15 10.5 9.2 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [15.4, 14.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 14.2, cy: 13.2, r: 0.7, fillDot: true },
          { type: 'circle', cx: 17.2, cy: 13.2, r: 0.7, fillDot: true },
          { type: 'path', d: 'M 13.5 17.2 Q 15.5 15.6 17.5 17.2' },
        ],
      },
      {
        role: 'primary',
        pivot: [9, 10],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 4.2 5.2 C 6.6 4 11.2 4 13.8 5.2 C 14.4 10.2 12.6 15 9 16 C 5.4 15 3.6 10.2 4.2 5.2 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [9, 10.4],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 6.5 9.2 Q 7.4 8.2 8.3 9.2' },
          { type: 'path', d: 'M 9.7 9.2 Q 10.6 8.2 11.5 9.2' },
          { type: 'path', d: 'M 6.8 11.8 Q 9 13.8 11.2 11.8' },
        ],
      },
    ],
  },
  {
    id: 'circus-tent',
    name: 'Circus Tent',
    category: 'celebration-magic',
    tags: ['carnival', 'fair', 'big-top', 'show', 'festival', 'fun'],
    sound: 'spring-boing',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'accent',
        pivot: [12, 4.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 3, x2: 12, y2: 6.2 },
          { type: 'polygon', points: '12,3 16.2,4.3 12,5.6' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 13.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12 6.2 L 4 12.2 V 19.5 A 1 1 0 0 0 5 20.5 H 19 A 1 1 0 0 0 20 19.5 V 12.2 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12, y1: 6.2, x2: 8.5, y2: 12.2 },
          { type: 'line', x1: 12, y1: 6.2, x2: 15.5, y2: 12.2 },
          { type: 'line', x1: 4.2, y1: 12.2, x2: 19.8, y2: 12.2 },
          { type: 'path', d: 'M 9.5 20.5 C 9.5 16.5 10.8 14.8 12 14.8 C 13.2 14.8 14.5 16.5 14.5 20.5' },
        ],
      },
    ],
  },
  {
    id: 'wish-jar',
    name: 'Wish Jar',
    category: 'celebration-magic',
    tags: ['firefly', 'star', 'mason-jar', 'dream', 'magic', 'glow'],
    sound: 'sparkle-chime',
    preset: 'float-bob',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 8.5, y: 3.5, width: 7, height: 2.6, rx: 1 },
          { type: 'line', x1: 7.5, y1: 6.6, x2: 16.5, y2: 6.6 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 13.8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 8.2 6.6 H 15.8 L 17.5 8.8 A 2 2 0 0 1 18 10.1 V 18.2 A 2.5 2.5 0 0 1 15.5 20.7 H 8.5 A 2.5 2.5 0 0 1 6 18.2 V 10.1 A 2 2 0 0 1 6.5 8.8 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 13.9],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 12 10.8 L 12.9 13 L 15.1 13.9 L 12.9 14.8 L 12 17 L 11.1 14.8 L 8.9 13.9 L 11.1 13 Z' },
          { type: 'circle', cx: 9.1, cy: 10.6, r: 0.7, fillDot: true },
          { type: 'circle', cx: 15.1, cy: 17.2, r: 0.7, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'fortune-cookie',
    name: 'Fortune Cookie',
    category: 'celebration-magic',
    tags: ['luck', 'message', 'crispy', 'wish', 'treat', 'surprise'],
    sound: 'paper-rustle',
    preset: 'peek-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [19, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 17 11.4 L 21 9.8 L 21.4 12.4 L 17.8 14.2 Z' },
        ],
      },
      {
        role: 'primary',
        pivot: [11.5, 12.8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 11.5 5.4 C 6.6 5.4 3.4 9.5 3.4 14.2 C 3.4 17.5 5.6 19.6 8.2 19.4 C 10 19.2 11 17.4 11.5 15.4 C 12 17.4 13 19.2 14.8 19.4 C 17.4 19.6 19.6 17.5 19.6 14.2 C 19.6 9.5 16.4 5.4 11.5 5.4 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [10.5, 12.4],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M 11.5 15.4 C 11.5 12.4 10 10.2 8.2 9.4' },
        ],
      },
    ],
  },
  {
    id: 'pinata',
    name: 'Pinata',
    category: 'celebration-magic',
    tags: ['fiesta', 'party', 'candy', 'birthday', 'donkey', 'celebration'],
    sound: 'spring-boing',
    preset: 'pendulum',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 4.5],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 2.5, x2: 12, y2: 10.2 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 10.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 6.8 5.2 L 8.2 7.5 L 9.8 6 L 10.2 10.2 H 16.8 A 2 2 0 0 1 18.8 12.2 V 19.5 A 1 1 0 0 1 16.8 19.5 V 16.2 H 10.8 V 19.5 A 1 1 0 0 1 8.8 19.5 V 13.2 H 7.2 L 4.8 11.6 A 1.2 1.2 0 0 1 4.4 9.8 L 6.2 7.8 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 13],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12, y1: 10.8, x2: 12, y2: 15.6 },
          { type: 'line', x1: 15.2, y1: 10.8, x2: 15.2, y2: 15.6 },
          { type: 'circle', cx: 7.2, cy: 9.4, r: 0.65, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [19.4, 12.4],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 18.8, y1: 12.2, x2: 21, y2: 11.2 },
          { type: 'line', x1: 18.8, y1: 13.1, x2: 20.8, y2: 13.9 },
        ],
      },
    ],
  },
  {
    id: 'party-hat',
    name: 'Party Hat',
    category: 'celebration-magic',
    tags: ['birthday', 'cone', 'celebrate', 'festive', 'pom-pom', 'fun'],
    sound: 'lid-pop',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12 5.4 L 5.4 19.2 A 1.2 1.2 0 0 0 6.5 20.8 H 17.5 A 1.2 1.2 0 0 0 18.6 19.2 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M 9.2 11.8 Q 12 13 14.8 11.8' },
          { type: 'path', d: 'M 7.2 16.4 Q 12 17.8 16.8 16.4' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 4.4],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 4.4, r: 1.9 },
          { type: 'circle', cx: 5.2, cy: 7.4, r: 0.85, fillDot: true },
          { type: 'circle', cx: 19, cy: 8.2, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'magic-book',
    name: 'Magic Book',
    category: 'celebration-magic',
    tags: ['spellbook', 'grimoire', 'fantasy', 'wizard', 'story', 'lore'],
    sound: 'paper-rustle',
    preset: 'hinge-open',
    layers: [
      {
        role: 'secondary',
        pivot: [15.5, 20.2],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 14 19.5 V 21.4 L 15.5 20.5 L 17 21.4 V 19.5 Z' },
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
            d: 'M 6.8 4 H 17.8 A 1.5 1.5 0 0 1 19.3 5.5 V 18 A 1.5 1.5 0 0 1 17.8 19.5 H 6.8 A 2 2 0 0 1 4.8 17.5 V 6 A 2 2 0 0 1 6.8 4 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 11.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.6, y1: 4.4, x2: 7.6, y2: 17.2 },
          { type: 'line', x1: 5.4, y1: 17.2, x2: 18.6, y2: 17.2 },
        ],
      },
      {
        role: 'accent',
        pivot: [13.4, 10.6],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 13.4 7.4 L 14.3 9.7 L 16.6 10.6 L 14.3 11.5 L 13.4 13.8 L 12.5 11.5 L 10.2 10.6 L 12.5 9.7 Z' },
        ],
      },
    ],
  },
  {
    id: 'unicorn-horn',
    name: 'Unicorn Horn',
    category: 'celebration-magic',
    tags: ['fantasy', 'mythical', 'spiral', 'magic', 'rainbow', 'sparkle'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 11.2 3.4 A 0.9 0.9 0 0 1 12.8 3.4 L 16.8 18.5 A 1.5 1.5 0 0 1 15.3 20.4 H 8.7 A 1.5 1.5 0 0 1 7.2 18.5 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 13],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M 10 8.5 Q 12.2 9.4 14.4 7.8' },
          { type: 'path', d: 'M 8.9 13 Q 12 14.2 15.5 12.2' },
          { type: 'path', d: 'M 8.1 17.2 Q 12 18.6 16.2 16.5' },
        ],
      },
      {
        role: 'accent',
        pivot: [18, 7.2],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 18.6 5.2 L 19.2 6.6 L 20.6 7.2 L 19.2 7.8 L 18.6 9.2 L 18 7.8 L 16.6 7.2 L 18 6.6 Z' },
          { type: 'circle', cx: 5.4, cy: 8.8, r: 0.9, fillDot: true },
          { type: 'circle', cx: 6.5, cy: 4.8, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'fairy-wings',
    name: 'Fairy Wings',
    category: 'celebration-magic',
    tags: ['pixie', 'butterfly', 'fantasy', 'flutter', 'magic', 'enchanted'],
    sound: 'sparkle-chime',
    preset: 'float-bob',
    layers: [
      {
        role: 'secondary',
        pivot: [12.5, 11.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M 12.5 11.2 C 14.5 6.2 19.2 3.6 20.6 6.2 C 21.6 8.2 19.8 11.4 16.6 12.4 C 19.2 13.4 19.8 16.4 18.2 18.4 C 16.6 20.2 13.6 18.2 12.5 14.2 Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [11.5, 11.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 11.5 11.2 C 9.5 6.2 4.8 3.6 3.4 6.2 C 2.4 8.2 4.2 11.4 7.4 12.4 C 4.8 13.4 4.2 16.4 5.8 18.4 C 7.4 20.2 10.4 18.2 11.5 14.2 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 7.2, cy: 8.4, r: 0.9, fillDot: true },
          { type: 'circle', cx: 16.8, cy: 8.4, r: 0.9, fillDot: true },
          { type: 'circle', cx: 8, cy: 15.6, r: 0.7, fillDot: true },
          { type: 'circle', cx: 16, cy: 15.6, r: 0.7, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 9.2, x2: 12, y2: 16.2 },
          { type: 'circle', cx: 12, cy: 5.2, r: 0.85, fillDot: true },
          { type: 'circle', cx: 12, cy: 19.8, r: 0.7, fillDot: true },
        ],
      },
    ],
  },
];
