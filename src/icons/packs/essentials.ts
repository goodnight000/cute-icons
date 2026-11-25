import type { IconDef } from '../../types';

export const ESSENTIALS_ICONS: IconDef[] = [
  {
    id: 'heart',
    name: 'Heart',
    category: 'essentials',
    tags: ['love', 'like', 'favorite', 'health', 'wishlist'],
    sound: 'double-thump',
    preset: 'double-thump',
    spring: { stiffness: 420, damping: 14, mass: 0.9 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 20.2 C12 20.2 3.5 14.9 3.5 8.9 C3.5 6.1 5.6 4.1 8.2 4.1 C9.9 4.1 11.2 5.0 12 6.4 C12.8 5.0 14.1 4.1 15.8 4.1 C18.4 4.1 20.5 6.1 20.5 8.9 C20.5 14.9 12 20.2 12 20.2 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [8, 8],
        fillable: false,
        cutout: true,
        shapes: [
          {
            type: 'path',
            d: 'M6.6 8.8 C6.6 7.5 7.5 6.7 8.7 6.7',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [19, 4.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 19.6, cy: 4.3, r: 1.1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'bell',
    name: 'Bell',
    category: 'essentials',
    tags: ['notification', 'alert', 'alarm', 'ring', 'reminder'],
    sound: 'brass-chime',
    preset: 'swing-lag',
    spring: { stiffness: 320, damping: 11, mass: 1.0 },
    layers: [
      {
        role: 'accent',
        pivot: [12, 4],
        fillable: false,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M10.4 5.2 C10.4 3.9 11.1 3.1 12 3.1 C12.9 3.1 13.6 3.9 13.6 5.2',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 4],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12 5 C8.5 5 6.2 7.5 6.2 11.2 L6.2 13.8 C6.2 14.9 5.5 15.8 4.6 16.4 C4.1 16.8 4.3 17.6 5.0 17.6 L19.0 17.6 C19.7 17.6 19.9 16.8 19.4 16.4 C18.5 15.8 17.8 14.9 17.8 13.8 L17.8 11.2 C17.8 7.5 15.5 5 12 5 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 16],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M9.7 17.6 C9.9 19.5 10.9 20.6 12 20.6 C13.1 20.6 14.1 19.5 14.3 17.6 Z',
          },
        ],
      },
    ],
  },
  {
    id: 'home',
    name: 'Home',
    category: 'essentials',
    tags: ['house', 'main', 'dashboard', 'start', 'residence'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 16],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5.2 10.2 L12 4.8 L18.8 10.2 L18.8 18.8 C18.8 19.8 18.0 20.5 17.0 20.5 L7.0 20.5 C6.0 20.5 5.2 19.8 5.2 18.8 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 6],
        fillable: false,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.2 11.2 L10.9 4.7 C11.5 4.2 12.5 4.2 13.1 4.7 L20.8 11.2',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 17],
        fillable: true,
        cutout: true,
        shapes: [
          {
            type: 'path',
            d: 'M9.8 20.5 L9.8 15.4 C9.8 14.2 10.8 13.3 12 13.3 C13.2 13.3 14.2 14.2 14.2 15.4 L14.2 20.5 Z',
          },
        ],
      },
    ],
  },
  {
    id: 'search',
    name: 'Search',
    category: 'essentials',
    tags: ['find', 'magnifier', 'zoom', 'lookup', 'query'],
    sound: 'bubble-pop',
    preset: 'peek-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [15.5, 15.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 15.8, y1: 15.8, x2: 20.5, y2: 20.5 },
        ],
      },
      {
        role: 'primary',
        pivot: [10.6, 10.6],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 10.6, cy: 10.6, r: 6.8 },
        ],
      },
      {
        role: 'detail',
        pivot: [9, 9],
        fillable: false,
        cutout: true,
        shapes: [
          {
            type: 'path',
            d: 'M7.5 9.8 C7.8 8.2 9.0 7.2 10.6 7.1',
          },
        ],
      },
    ],
  },
  {
    id: 'settings',
    name: 'Settings',
    category: 'essentials',
    tags: ['gear', 'cog', 'preferences', 'config', 'options'],
    sound: 'tick-mech',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M10.7 3.3 Q12 2.8 13.3 3.3 L14.1 5.3 Q14.8 5.6 15.5 6.0 L17.3 4.8 Q18.4 5.5 19.2 6.7 L18.0 8.5 Q18.4 9.2 18.7 9.9 L20.7 10.7 Q21.2 12 20.7 13.3 L18.7 14.1 Q18.4 14.8 18.0 15.5 L19.2 17.3 Q18.5 18.4 17.3 19.2 L15.5 18.0 Q14.8 18.4 14.1 18.7 L13.3 20.7 Q12 21.2 10.7 20.7 L9.9 18.7 Q9.2 18.4 8.5 18.0 L6.7 19.2 Q5.6 18.5 4.8 17.3 L6.0 15.5 Q5.6 14.8 5.3 14.1 L3.3 13.3 Q2.8 12 3.3 10.7 L5.3 9.9 Q5.6 9.2 6.0 8.5 L4.8 6.7 Q5.5 5.6 6.7 4.8 L8.5 6.0 Q9.2 5.6 9.9 5.3 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 3.1 },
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
    id: 'user',
    name: 'User',
    category: 'essentials',
    tags: ['profile', 'account', 'person', 'avatar', 'member'],
    sound: 'bubble-pop',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 19.8 C4.5 16.0 7.7 13.8 12 13.8 C16.3 13.8 19.5 16.0 19.5 19.8 C19.5 20.4 19.0 20.8 18.4 20.8 L5.6 20.8 C5.0 20.8 4.5 20.4 4.5 19.8 Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 7.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 7.6, r: 4.1 },
        ],
      },
    ],
  },
  {
    id: 'check-circle',
    name: 'Check Circle',
    category: 'essentials',
    tags: ['done', 'success', 'confirm', 'verified', 'complete'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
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
          { type: 'polyline', points: '8.2,12.3 10.9,15.0 16.2,9.3' },
        ],
      },
      {
        role: 'accent',
        pivot: [19.8, 4.4],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 19.8, cy: 4.4, r: 1.0, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'x-circle',
    name: 'Close Circle',
    category: 'essentials',
    tags: ['close', 'cancel', 'error', 'delete', 'dismiss'],
    sound: 'soft-thud',
    preset: 'shake-no',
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
          { type: 'line', x1: 9.0, y1: 9.0, x2: 15.0, y2: 15.0 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'line', x1: 15.0, y1: 9.0, x2: 9.0, y2: 15.0 },
        ],
      },
    ],
  },
  {
    id: 'plus-circle',
    name: 'Plus Circle',
    category: 'essentials',
    tags: ['add', 'new', 'create', 'insert', 'more'],
    sound: 'bubble-pop',
    preset: 'press-click',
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
          { type: 'line', x1: 12, y1: 8.2, x2: 12, y2: 15.8 },
          { type: 'line', x1: 8.2, y1: 12, x2: 15.8, y2: 12 },
        ],
      },
    ],
  },
  {
    id: 'minus-circle',
    name: 'Minus Circle',
    category: 'essentials',
    tags: ['remove', 'subtract', 'less', 'collapse', 'reduce'],
    sound: 'wood-tap',
    preset: 'press-click',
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
          { type: 'line', x1: 8.2, y1: 12, x2: 15.8, y2: 12 },
        ],
      },
    ],
  },
  {
    id: 'menu',
    name: 'Menu',
    category: 'essentials',
    tags: ['hamburger', 'navigation', 'drawer', 'list', 'bars'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 4.2, y1: 6.5, x2: 19.8, y2: 6.5 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 4.2, y1: 12, x2: 19.8, y2: 12 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 17.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 4.2, y1: 17.5, x2: 16.5, y2: 17.5 },
        ],
      },
    ],
  },
  {
    id: 'star',
    name: 'Star',
    category: 'essentials',
    tags: ['favorite', 'rating', 'bookmark', 'award', 'featured'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.4 L14.5 8.7 L20.4 9.5 L16.0 13.6 L17.1 19.5 L12 16.6 L6.9 19.5 L8.0 13.6 L3.6 9.5 L9.5 8.7 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [19.5, 4.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 19.6, cy: 4.5, r: 1.0, fillDot: true },
          { type: 'circle', cx: 4.4, cy: 18.8, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'bookmark',
    name: 'Bookmark',
    category: 'essentials',
    tags: ['save', 'read-later', 'ribbon', 'collection', 'pin'],
    sound: 'paper-rustle',
    preset: 'swing-lag',
    layers: [
      {
        role: 'primary',
        pivot: [12, 4],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6.2 5.4 C6.2 4.2 7.1 3.4 8.2 3.4 L15.8 3.4 C16.9 3.4 17.8 4.2 17.8 5.4 L17.8 19.8 C17.8 20.5 17.0 20.9 16.4 20.4 L12 17.0 L7.6 20.4 C7.0 20.9 6.2 20.5 6.2 19.8 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 7.5],
        fillable: false,
        cutout: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 9.2, y1: 7.5, x2: 14.8, y2: 7.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 11.2],
        fillable: true,
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 11.2, r: 1.1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'trash',
    name: 'Trash',
    category: 'essentials',
    tags: ['delete', 'bin', 'remove', 'discard', 'garbage'],
    sound: 'lid-pop',
    preset: 'lid-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 15],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6.2 8.2 L17.8 8.2 L16.9 18.8 C16.8 19.9 15.9 20.7 14.8 20.7 L9.2 20.7 C8.1 20.7 7.2 19.9 7.1 18.8 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [6, 7.5],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 4.5, y1: 7.6, x2: 19.5, y2: 7.6 },
          {
            type: 'path',
            d: 'M9.3 7.6 L9.3 5.2 C9.3 4.3 10.0 3.7 10.9 3.7 L13.1 3.7 C14.0 3.7 14.7 4.3 14.7 5.2 L14.7 7.6',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'line', x1: 10.1, y1: 11.4, x2: 10.4, y2: 17.2 },
          { type: 'line', x1: 13.9, y1: 11.4, x2: 13.6, y2: 17.2 },
        ],
      },
    ],
  },
  {
    id: 'edit-pen',
    name: 'Edit Pen',
    category: 'essentials',
    tags: ['write', 'pencil', 'compose', 'modify', 'rename'],
    sound: 'paper-rustle',
    preset: 'draw-write',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 20],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 4.2, y1: 20.2, x2: 19.8, y2: 20.2 },
        ],
      },
      {
        role: 'primary',
        pivot: [6.5, 17.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M15.2 4.3 C16.0 3.5 17.3 3.5 18.1 4.3 L19.7 5.9 C20.5 6.7 20.5 8.0 19.7 8.8 L9.6 18.9 L5.0 19.6 L5.7 15.0 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [15.5, 8.5],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'line', x1: 13.4, y1: 6.1, x2: 17.9, y2: 10.6 },
        ],
      },
    ],
  },
  {
    id: 'share',
    name: 'Share',
    category: 'essentials',
    tags: ['network', 'connect', 'social', 'send', 'export'],
    sound: 'bubble-pop',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 8.6, y1: 10.6, x2: 15.4, y2: 7.2 },
          { type: 'line', x1: 8.6, y1: 13.4, x2: 15.4, y2: 16.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [6.2, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 6.2, cy: 12, r: 2.7 },
        ],
      },
      {
        role: 'accent',
        pivot: [17.8, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 17.8, cy: 6.0, r: 2.7 },
          { type: 'circle', cx: 17.8, cy: 18.0, r: 2.7 },
        ],
      },
    ],
  },
  {
    id: 'filter',
    name: 'Filter',
    category: 'essentials',
    tags: ['funnel', 'sort', 'refine', 'sieve', 'query'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'primary',
        pivot: [12, 10],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.4 4.8 C3.7 4.8 3.4 5.7 3.9 6.2 L10.0 12.8 L10.0 18.4 C10.0 19.0 10.6 19.4 11.2 19.1 L13.5 17.8 C13.8 17.6 14.0 17.3 14.0 16.9 L14.0 12.8 L20.1 6.2 C20.6 5.7 20.3 4.8 19.6 4.8 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 8],
        fillable: false,
        cutout: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 8.4, y1: 8.2, x2: 15.6, y2: 8.2 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 20.6],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 20.8, r: 1.05, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'pin',
    name: 'Pin',
    category: 'essentials',
    tags: ['pushpin', 'thumbtack', 'stick', 'attach', 'anchor'],
    sound: 'wood-tap',
    preset: 'press-click',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 14.8, x2: 12, y2: 20.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 10],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M8.2 4.2 C8.2 3.7 8.6 3.3 9.1 3.3 L14.9 3.3 C15.4 3.3 15.8 3.7 15.8 4.2 L15.8 5.2 C15.8 5.8 15.3 6.2 14.8 6.2 L14.6 6.2 L15.4 10.2 C16.9 10.9 17.8 12.2 17.8 13.7 C17.8 14.3 17.3 14.8 16.7 14.8 L7.3 14.8 C6.7 14.8 6.2 14.3 6.2 13.7 C6.2 12.2 7.1 10.9 8.6 10.2 L9.4 6.2 L9.2 6.2 C8.7 6.2 8.2 5.8 8.2 5.2 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.8, y1: 12.1, x2: 14.2, y2: 12.1 },
        ],
      },
    ],
  },
  {
    id: 'flag',
    name: 'Flag',
    category: 'essentials',
    tags: ['report', 'milestone', 'mark', 'banner', 'goal'],
    sound: 'paper-rustle',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'secondary',
        pivot: [5.6, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 5.6, y1: 4.5, x2: 5.6, y2: 20.6 },
        ],
      },
      {
        role: 'primary',
        pivot: [5.6, 9],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5.6 5.2 C8.2 3.8 11.0 6.4 13.8 5.4 C15.8 4.7 17.6 4.4 19.2 5.2 L19.2 13.6 C17.6 12.8 15.8 13.1 13.8 13.8 C11.0 14.8 8.2 12.2 5.6 13.6 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [5.6, 3.8],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 5.6, cy: 3.8, r: 1.1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'tag',
    name: 'Tag',
    category: 'essentials',
    tags: ['label', 'price', 'category', 'badge', 'ticket'],
    sound: 'paper-rustle',
    preset: 'swing-lag',
    layers: [
      {
        role: 'accent',
        pivot: [5.5, 5.5],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3.2 4.6 C3.6 3.5 4.9 3.2 6.0 3.9',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [7.5, 7.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 6.4 C4.5 5.3 5.3 4.5 6.4 4.5 L11.1 4.5 C11.7 4.5 12.2 4.7 12.6 5.1 L19.6 12.1 C20.4 12.9 20.4 14.2 19.6 15.0 L15.0 19.6 C14.2 20.4 12.9 20.4 12.1 19.6 L5.1 12.6 C4.7 12.2 4.5 11.7 4.5 11.1 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [8.4, 8.4],
        fillable: true,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 8.4, cy: 8.4, r: 1.4, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'link',
    name: 'Link',
    category: 'essentials',
    tags: ['chain', 'url', 'hyperlink', 'connect', 'attach'],
    sound: 'metal-clink',
    preset: 'snip-clamp',
    layers: [
      {
        role: 'secondary',
        pivot: [9.2, 14.8],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M13.6 14.4 L10.7 17.3 C9.2 18.8 6.7 18.8 5.2 17.3 C3.7 15.8 3.7 13.3 5.2 11.8 L8.1 8.9 C9.4 7.6 11.5 7.5 12.9 8.5',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [14.8, 9.2],
        fillable: false,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M10.4 9.6 L13.3 6.7 C14.8 5.2 17.3 5.2 18.8 6.7 C20.3 8.2 20.3 10.7 18.8 12.2 L15.9 15.1 C14.6 16.4 12.5 16.5 11.1 15.5',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 9.8, y1: 14.2, x2: 14.2, y2: 9.8 },
        ],
      },
    ],
  },
  {
    id: 'copy',
    name: 'Copy',
    category: 'essentials',
    tags: ['duplicate', 'clone', 'clipboard', 'paste', 'layers'],
    sound: 'paper-rustle',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [9, 9],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6.2 15.6 L5.6 15.6 C4.4 15.6 3.6 14.8 3.6 13.6 L3.6 5.6 C3.6 4.4 4.4 3.6 5.6 3.6 L13.6 3.6 C14.8 3.6 15.6 4.4 15.6 5.6 L15.6 6.2',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [14.4, 14.4],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 8.4, y: 8.4, width: 12.0, height: 12.0, rx: 2.6 },
        ],
      },
      {
        role: 'detail',
        pivot: [14.4, 14.4],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'line', x1: 11.6, y1: 13.0, x2: 17.2, y2: 13.0 },
          { type: 'line', x1: 11.6, y1: 16.2, x2: 15.4, y2: 16.2 },
        ],
      },
    ],
  },
  {
    id: 'eye',
    name: 'Eye',
    category: 'essentials',
    tags: ['view', 'visible', 'preview', 'watch', 'show'],
    sound: 'shutter-click',
    preset: 'blink-wink',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M2.8 12 C4.6 7.8 8.0 5.6 12 5.6 C16.0 5.6 19.4 7.8 21.2 12 C19.4 16.2 16.0 18.4 12 18.4 C8.0 18.4 4.6 16.2 2.8 12 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 3.3 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 1.25, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'eye-off',
    name: 'Eye Off',
    category: 'essentials',
    tags: ['hide', 'hidden', 'private', 'invisible', 'mask'],
    sound: 'shutter-click',
    preset: 'blink-wink',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M2.8 12 C4.6 7.8 8.0 5.6 12 5.6 C16.0 5.6 19.4 7.8 21.2 12 C19.4 16.2 16.0 18.4 12 18.4 C8.0 18.4 4.6 16.2 2.8 12 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        fillable: true,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 2.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 4.0, y1: 4.0, x2: 20.0, y2: 20.0 },
        ],
      },
    ],
  },
  {
    id: 'lock',
    name: 'Lock',
    category: 'essentials',
    tags: ['security', 'password', 'private', 'padlock', 'safe'],
    sound: 'metal-clink',
    preset: 'shackle-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [9, 10],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M8.0 10.6 L8.0 7.4 C8.0 5.1 9.8 3.4 12 3.4 C14.2 3.4 16.0 5.1 16.0 7.4 L16.0 10.6',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 15.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 5.0, y: 10.4, width: 14.0, height: 10.2, rx: 3.0 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15.4],
        fillable: true,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 14.7, r: 1.35, fillDot: true },
          { type: 'line', x1: 12, y1: 15.6, x2: 12, y2: 17.8 },
        ],
      },
    ],
  },
  {
    id: 'unlock',
    name: 'Unlock',
    category: 'essentials',
    tags: ['open', 'access', 'security', 'padlock', 'unsealed'],
    sound: 'metal-clink',
    preset: 'shackle-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [8.2, 10],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M8.0 10.6 L8.0 7.2 C8.0 4.9 9.8 3.2 12 3.2 C13.9 3.2 15.4 4.4 15.9 6.2',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 15.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 5.0, y: 10.4, width: 14.0, height: 10.2, rx: 3.0 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15.4],
        fillable: true,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 14.7, r: 1.35, fillDot: true },
          { type: 'line', x1: 12, y1: 15.6, x2: 12, y2: 17.8 },
        ],
      },
    ],
  },
  {
    id: 'key',
    name: 'Key',
    category: 'essentials',
    tags: ['password', 'access', 'auth', 'token', 'login'],
    sound: 'metal-clink',
    preset: 'flip-turn',
    layers: [
      {
        role: 'secondary',
        pivot: [11, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M11.8 12 L20.4 12 L20.4 15.0 M17.0 12 L17.0 14.5',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [7.6, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 7.6, cy: 12, r: 4.3 },
        ],
      },
      {
        role: 'detail',
        pivot: [7.6, 12],
        fillable: true,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 7.6, cy: 12, r: 1.5, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'shield',
    name: 'Shield',
    category: 'essentials',
    tags: ['security', 'protect', 'guard', 'safe', 'privacy'],
    sound: 'metal-clink',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.2 L19.2 6.0 C19.5 6.1 19.7 6.5 19.7 6.9 L19.7 11.4 C19.7 16.0 16.4 19.3 12 20.8 C7.6 19.3 4.3 16.0 4.3 11.4 L4.3 6.9 C4.3 6.5 4.5 6.1 4.8 6.0 Z',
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
          { type: 'polyline', points: '8.8,12.1 11.1,14.4 15.6,9.6' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 6.4],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 6.2, r: 0.9, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'sliders',
    name: 'Sliders',
    category: 'essentials',
    tags: ['controls', 'adjust', 'tune', 'equalizer', 'preferences'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 3.8, y1: 6.5, x2: 20.2, y2: 6.5 },
          { type: 'line', x1: 3.8, y1: 12.0, x2: 20.2, y2: 12.0 },
          { type: 'line', x1: 3.8, y1: 17.5, x2: 20.2, y2: 17.5 },
        ],
      },
      {
        role: 'primary',
        pivot: [9, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 8.6, cy: 6.5, r: 2.1 },
          { type: 'circle', cx: 10.2, cy: 17.5, r: 2.1 },
        ],
      },
      {
        role: 'accent',
        pivot: [15.4, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 15.4, cy: 12.0, r: 2.1 },
        ],
      },
    ],
  },
  {
    id: 'sparkles',
    name: 'Sparkles',
    category: 'essentials',
    tags: ['ai', 'magic', 'shine', 'new', 'enhance'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [10.0, 12.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M10.0 5.3 C10.6 9.5 13.0 11.9 17.2 12.5 C13.0 13.1 10.6 15.5 10.0 19.7 C9.4 15.5 7.0 13.1 2.8 12.5 C7.0 11.9 9.4 9.5 10.0 5.3 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [18.0, 6.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M18.0 2.9 C18.3 4.8 19.4 5.9 21.3 6.2 C19.4 6.5 18.3 7.6 18.0 9.5 C17.7 7.6 16.6 6.5 14.7 6.2 C16.6 5.9 17.7 4.8 18.0 2.9 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [17.8, 18.0],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M17.8 15.8 C18.0 17.1 18.7 17.8 20.0 18.0 C18.7 18.2 18.0 18.9 17.8 20.2 C17.6 18.9 16.9 18.2 15.6 18.0 C16.9 17.8 17.6 17.1 17.8 15.8 Z',
          },
        ],
      },
    ],
  },
  {
    id: 'info-circle',
    name: 'Info Circle',
    category: 'essentials',
    tags: ['information', 'about', 'details', 'tip', 'help'],
    sound: 'bubble-pop',
    preset: 'bounce-squash',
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
        pivot: [12, 14.2],
        fillable: false,
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 12, y1: 11.4, x2: 12, y2: 16.2 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 8.2],
        fillable: true,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 8.2, r: 1.05, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'alert-triangle',
    name: 'Alert Triangle',
    category: 'essentials',
    tags: ['warning', 'caution', 'danger', 'notice', 'attention'],
    sound: 'brass-chime',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M10.4 4.5 C11.1 3.2 12.9 3.2 13.6 4.5 L20.6 17.2 C21.3 18.5 20.4 20.0 18.9 20.0 L5.1 20.0 C3.6 20.0 2.7 18.5 3.4 17.2 Z',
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
          { type: 'line', x1: 12, y1: 9.2, x2: 12, y2: 13.8 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 16.8],
        fillable: true,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 16.8, r: 1.05, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'help-circle',
    name: 'Help Circle',
    category: 'essentials',
    tags: ['question', 'support', 'faq', 'guide', 'assist'],
    sound: 'bubble-pop',
    preset: 'wiggle-ring',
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
        pivot: [12, 10.5],
        fillable: false,
        cutout: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M9.6 9.4 C9.9 8.0 10.9 7.3 12.2 7.3 C13.6 7.3 14.6 8.2 14.6 9.4 C14.6 10.7 13.3 11.2 12.4 11.9 C12.1 12.2 12.0 12.6 12.0 13.2',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 16.3],
        fillable: true,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 16.3, r: 1.05, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'refresh',
    name: 'Refresh',
    category: 'essentials',
    tags: ['reload', 'sync', 'update', 'rotate', 'retry'],
    sound: 'whoosh-launch',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.4 10.8 C5.0 6.8 8.3 4.0 12.3 4.0 C15.2 4.0 17.7 5.5 19.0 7.9',
          },
          { type: 'polyline', points: '19.5,4.2 19.3,8.2 15.3,8.0' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M19.6 13.2 C19.0 17.2 15.7 20.0 11.7 20.0 C8.8 20.0 6.3 18.5 5.0 16.1',
          },
          { type: 'polyline', points: '4.5,19.8 4.7,15.8 8.7,16.0' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 1.15, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'external-link',
    name: 'External Link',
    category: 'essentials',
    tags: ['open', 'launch', 'outbound', 'new-tab', 'popout'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'secondary',
        pivot: [10.5, 13.5],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M11.6 5.6 L6.8 5.6 C5.3 5.6 4.2 6.7 4.2 8.2 L4.2 17.2 C4.2 18.7 5.3 19.8 6.8 19.8 L15.8 19.8 C17.3 19.8 18.4 18.7 18.4 17.2 L18.4 12.4',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [14.5, 9.5],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 11.2, y1: 12.8, x2: 19.6, y2: 4.4 },
          { type: 'polyline', points: '14.4,4.4 19.6,4.4 19.6,9.6' },
        ],
      },
    ],
  },
  {
    id: 'toggle-on',
    name: 'Toggle On',
    category: 'essentials',
    tags: ['switch', 'enable', 'active', 'boolean', 'control'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.0, y: 6.6, width: 18.0, height: 10.8, rx: 5.4 },
        ],
      },
      {
        role: 'secondary',
        pivot: [15.4, 12],
        fillable: true,
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 15.4, cy: 12, r: 3.4 },
        ],
      },
      {
        role: 'accent',
        pivot: [7.6, 12],
        fillable: false,
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 7.4, y1: 10.6, x2: 7.4, y2: 13.4 },
        ],
      },
    ],
  },
];
