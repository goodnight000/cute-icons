import type { IconDef } from '../../types';

export const TOOLS_CRAFT_ICONS: IconDef[] = [
  {
    id: 'wrench',
    name: 'Wrench',
    category: 'tools-craft',
    tags: ['tool', 'fix', 'repair', 'spanner', 'mechanic', 'settings'],
    sound: 'metal-clink',
    preset: 'wiggle-ring',
    spring: { stiffness: 360, damping: 16 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l2.9-2.9a5.2 5.2 0 0 1-6.9 6.9l-6.4 6.4a2.2 2.2 0 0 1-3.1-3.1l6.4-6.4a5.2 5.2 0 0 1 6.9-6.9l-2.8 3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 6.1, cy: 17.9, r: 0.9, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [16.5, 7.5],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M18.2 3.2l1.1 1.1' },
          { type: 'path', d: 'M20.3 5.2l1 0.8' },
        ],
      },
    ],
  },

  {
    id: 'hammer',
    name: 'Hammer',
    category: 'tools-craft',
    tags: ['tool', 'build', 'nail', 'carpenter', 'workshop', 'construct'],
    sound: 'wood-tap',
    preset: 'swing-lag',
    spring: { stiffness: 340, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [7, 19],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M11.6 9.8L4.8 16.6a1.9 1.9 0 0 0 2.7 2.7l6.8-6.8-2.7-2.7Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [7, 19],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M14.2 4.3l5.2 5.2a1.4 1.4 0 0 1 0 2l-1.5 1.5a1.4 1.4 0 0 1-2 0l-5.2-5.2a1.4 1.4 0 0 1 0-2l1.2-1.2a3.8 3.8 0 0 0-3.2-.6c1.5-1.5 4.2-1.2 5.5.3Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [19, 10],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 19.6, y1: 5.2, x2: 21.1, y2: 3.9 },
          { type: 'line', x1: 20.6, y1: 8.3, x2: 21.8, y2: 8.1 },
        ],
      },
    ],
  },

  {
    id: 'screwdriver',
    name: 'Screwdriver',
    category: 'tools-craft',
    tags: ['tool', 'fix', 'screw', 'repair', 'hardware', 'workshop'],
    sound: 'tick-mech',
    preset: 'spin-spring',
    spring: { stiffness: 320, damping: 15 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12.6 11.4l5.1-5.1 0.8-2.2 2-0.7 0.1 0.1-0.7 2-2.2 0.8-5.1 5.1',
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
            d: 'M9.7 10.6a2.2 2.2 0 0 1 3.1 0l0.6 0.6a2.2 2.2 0 0 1 0 3.1l-4.9 4.9a2.8 2.8 0 0 1-4-4l5.2-4.6Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.4, y1: 16.6, x2: 10.4, y2: 13.6 },
        ],
      },
    ],
  },

  {
    id: 'wood-axe',
    name: 'Wood Axe',
    category: 'tools-craft',
    tags: ['axe', 'chop', 'lumber', 'camping', 'timber', 'craft'],
    sound: 'wood-tap',
    preset: 'swing-lag',
    spring: { stiffness: 310, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [6, 19],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M13.5 8.1l-8.9 9a1.8 1.8 0 0 0 2.5 2.5l8.9-9-2.5-2.5Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [6, 19],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12.7 4.7l2.6-1.4a1.2 1.2 0 0 1 1.4.2l3.8 3.8a5.4 5.4 0 0 1-3.4 7.7 1.1 1.1 0 0 1-1.1-.3l-3.6-3.6a1.2 1.2 0 0 1-.2-1.4l.5-5Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [17, 10],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M18.9 7.8a3.8 3.8 0 0 1-1.7 4.8' },
        ],
      },
    ],
  },

  {
    id: 'hand-saw',
    name: 'Hand Saw',
    category: 'tools-craft',
    tags: ['saw', 'cut', 'woodwork', 'carpentry', 'blade', 'tool'],
    sound: 'metal-clink',
    preset: 'slide-glide',
    spring: { stiffness: 350, damping: 16 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M10.2 13.8l8.9-9a1.4 1.4 0 0 1 2 2l-1.5 1.6-0.2 1.8-1.8 0.2-0.2 1.8-1.8 0.2-0.2 1.8-1.8 0.2-0.9 1.9-2.5-2.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [7, 17],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M8.1 11.7l4.2 4.2-3.4 3.4a2.8 2.8 0 0 1-4 0l-0.2-0.2a2.8 2.8 0 0 1 0-4l3.4-3.4Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [7, 17],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 7.4, cy: 16.6, r: 1.2 },
        ],
      },
    ],
  },

  {
    id: 'power-drill',
    name: 'Power Drill',
    category: 'tools-craft',
    tags: ['drill', 'power', 'diy', 'cordless', 'tool', 'workshop'],
    sound: 'electric-zap',
    preset: 'press-click',
    spring: { stiffness: 420, damping: 18 },
    layers: [
      {
        role: 'secondary',
        pivot: [17, 8.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 14.5, y: 6.8, width: 2.8, height: 3.4, rx: 0.9 },
          { type: 'line', x1: 17.5, y1: 8.5, x2: 21.3, y2: 8.5 },
        ],
      },
      {
        role: 'primary',
        pivot: [10, 11],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 5.5h8.2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1.8l-1 5.8a1.6 1.6 0 0 1-1.6 1.3H5.8a1.4 1.4 0 0 1-1.4-1.6l0.9-5.5H4.5a1.5 1.5 0 0 1-1.5-1.5V7a1.5 1.5 0 0 1 1.5-1.5Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [7.5, 19],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 3.6, y: 18.2, width: 7.2, height: 2.6, rx: 1.1 },
          { type: 'path', d: 'M10.7 12.2l1.8 0.5' },
        ],
      },
      {
        role: 'detail',
        pivot: [10, 11],
        cutout: true,
        shapes: [
          { type: 'line', x1: 6.2, y1: 8.5, x2: 9.8, y2: 8.5 },
        ],
      },
    ],
  },

  {
    id: 'paintbrush',
    name: 'Paintbrush',
    category: 'tools-craft',
    tags: ['brush', 'art', 'paint', 'draw', 'design', 'craft'],
    sound: 'water-drop',
    preset: 'swing-lag',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [16, 8],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M18.6 3.7a1.7 1.7 0 0 1 2.4 2.4l-7.9 7.9-2.4-2.4 7.9-7.9Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [8.5, 15.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M10.5 12.2a3.8 3.8 0 0 0-5.4 3.5c0 1.4-0.6 2.3-1.8 2.9 1.9 1.5 5.4 1.6 7.4-0.4a3.8 3.8 0 0 0-.2-6Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [11, 13],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 9.8, y1: 11.4, x2: 12.6, y2: 14.2 },
          { type: 'circle', cx: 6.8, cy: 17.2, r: 0.75, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'paint-palette',
    name: 'Paint Palette',
    category: 'tools-craft',
    tags: ['art', 'color', 'paint', 'artist', 'theme', 'creative'],
    sound: 'bubble-pop',
    preset: 'wiggle-ring',
    spring: { stiffness: 320, damping: 15 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.2C6.9 3.2 3 7.1 3 12.1c0 4.9 4 8.7 9 8.7 1.6 0 2.6-1 2.6-2.3 0-0.6-0.2-1.1-0.5-1.5-0.4-0.4-0.5-0.9-0.5-1.4 0-1.1 0.9-2 2-2h2.2c2.1 0 3.2-1.5 3.2-3.4 0-4.1-3.8-7-9-7Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 7.4, cy: 10.6, r: 1.15, fillDot: true },
          { type: 'circle', cx: 10.2, cy: 7.2, r: 1.15, fillDot: true },
          { type: 'circle', cx: 14.5, cy: 7.5, r: 1.15, fillDot: true },
          { type: 'circle', cx: 17.1, cy: 10.4, r: 1.1, fillDot: true },
          { type: 'circle', cx: 8.6, cy: 15.6, r: 1.5 },
        ],
      },
    ],
  },

  {
    id: 'pen-nib',
    name: 'Pen Nib',
    category: 'tools-craft',
    tags: ['vector', 'design', 'fountain', 'calligraphy', 'draw', 'ink'],
    sound: 'paper-rustle',
    preset: 'draw-write',
    spring: { stiffness: 360, damping: 16 },
    layers: [
      {
        role: 'secondary',
        pivot: [17, 17],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M13.5 16.5l3-3 4.2 4.2a1.2 1.2 0 0 1 0 1.7l-1.3 1.3a1.2 1.2 0 0 1-1.7 0l-4.2-4.2Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [5, 5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.2 4.2l11.2 3.1a1.5 1.5 0 0 1 1 1.1l1.1 5.1-4 4-5.1-1.1a1.5 1.5 0 0 1-1.1-1L4.2 4.2Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [5, 5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 4.5, y1: 4.5, x2: 10.2, y2: 10.2 },
          { type: 'circle', cx: 11.2, cy: 11.2, r: 1.35 },
        ],
      },
    ],
  },

  {
    id: 'pencil',
    name: 'Pencil',
    category: 'tools-craft',
    tags: ['edit', 'write', 'sketch', 'draw', 'note', 'school'],
    sound: 'paper-rustle',
    preset: 'draw-write',
    spring: { stiffness: 360, damping: 16 },
    layers: [
      {
        role: 'secondary',
        pivot: [17, 7],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M14.7 5.3l1.7-1.7a2.1 2.1 0 0 1 3 0l1 1a2.1 2.1 0 0 1 0 3l-1.7 1.7-4-4Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [5, 19],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M14.7 5.3l4 4-10 10-4.7 1a0.7 0.7 0 0 1-0.8-0.8l1-4.7 10.5-9.5Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [5, 19],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12.7, y1: 7.3, x2: 16.7, y2: 11.3 },
          { type: 'line', x1: 5.5, y1: 14.5, x2: 9.5, y2: 18.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [5, 19],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M3.5 20.5h4.2' },
        ],
      },
    ],
  },

  {
    id: 'eraser',
    name: 'Eraser',
    category: 'tools-craft',
    tags: ['rubber', 'clear', 'delete', 'undo', 'clean', 'draw'],
    sound: 'soft-thud',
    preset: 'slide-glide',
    spring: { stiffness: 350, damping: 16 },
    layers: [
      {
        role: 'secondary',
        pivot: [14, 10],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M11.6 7.4l4.1-4.1a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8l-4.1 4.1-5-5Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [9, 15],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M11.6 7.4l5 5-5.6 5.6a2 2 0 0 1-1.4.6H6.3a1.5 1.5 0 0 1-1.1-0.4l-1.9-1.9a2 2 0 0 1 0-2.8l8.3-6.1Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [14, 19.5],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 9.5, y1: 19.8, x2: 20.5, y2: 19.8 },
        ],
      },
    ],
  },

  {
    id: 'highlighter',
    name: 'Highlighter',
    category: 'tools-craft',
    tags: ['marker', 'highlight', 'study', 'color', 'annotate', 'pen'],
    sound: 'paper-rustle',
    preset: 'draw-write',
    spring: { stiffness: 360, damping: 16 },
    layers: [
      {
        role: 'secondary',
        pivot: [7, 17],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M7.2 13.4l3.4 3.4-3.2 2.6a1 1 0 0 1-1.3-0.1l-1.3-1.3a1 1 0 0 1-0.1-1.3l2.5-3.3Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [13, 11],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M14.6 3.8a2 2 0 0 1 2.8 0l2.8 2.8a2 2 0 0 1 0 2.8l-8.6 8.6-5.6-5.6 8.6-8.6Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [13, 11],
        cutout: true,
        shapes: [
          { type: 'line', x1: 13.6, y1: 8.6, x2: 16.4, y2: 11.4 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 20.5],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 5.5, y1: 20.5, x2: 18.8, y2: 20.5 },
        ],
      },
    ],
  },

  {
    id: 'ruler',
    name: 'Ruler',
    category: 'tools-craft',
    tags: ['measure', 'length', 'scale', 'straightedge', 'design', 'geometry'],
    sound: 'wood-tap',
    preset: 'slide-glide',
    spring: { stiffness: 340, damping: 16 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M16.1 3.7a1.8 1.8 0 0 1 2.5 0l1.7 1.7a1.8 1.8 0 0 1 0 2.5L7.9 20.3a1.8 1.8 0 0 1-2.5 0l-1.7-1.7a1.8 1.8 0 0 1 0-2.5L16.1 3.7Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 13.6, y1: 6.2, x2: 15.2, y2: 7.8 },
          { type: 'line', x1: 11.1, y1: 8.7, x2: 12.7, y2: 10.3 },
          { type: 'line', x1: 8.6, y1: 11.2, x2: 10.2, y2: 12.8 },
          { type: 'line', x1: 6.1, y1: 13.7, x2: 7.7, y2: 15.3 },
        ],
      },
    ],
  },

  {
    id: 'drafting-compass',
    name: 'Drafting Compass',
    category: 'tools-craft',
    tags: ['geometry', 'circle', 'architect', 'math', 'divider', 'draft'],
    sound: 'metal-clink',
    preset: 'snip-clamp',
    spring: { stiffness: 330, damping: 15 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 6.2],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 11.2, y1: 7.6, x2: 6.4, y2: 20.4 },
          { type: 'circle', cx: 12, cy: 6.2, r: 2.1 },
          { type: 'line', x1: 12, y1: 2.8, x2: 12, y2: 4.1 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 6.2],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12.8, y1: 7.6, x2: 17.6, y2: 20.4 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14.5],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M6.8 14.2a9 9 0 0 0 10.4 0' },
        ],
      },
    ],
  },

  {
    id: 'scissors',
    name: 'Scissors',
    category: 'tools-craft',
    tags: ['cut', 'snip', 'trim', 'craft', 'shears', 'tailor'],
    sound: 'metal-clink',
    preset: 'snip-clamp',
    spring: { stiffness: 400, damping: 15 },
    layers: [
      {
        role: 'primary',
        pivot: [10, 12],
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 6.2, cy: 6.5, r: 2.7 },
          { type: 'line', x1: 8.3, y1: 8.4, x2: 20.2, y2: 18.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [10, 12],
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 6.2, cy: 17.5, r: 2.7 },
          { type: 'line', x1: 8.3, y1: 15.6, x2: 20.2, y2: 5.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [12.8, 12],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12.8, cy: 12, r: 0.9, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'utility-knife',
    name: 'Utility Knife',
    category: 'tools-craft',
    tags: ['cutter', 'blade', 'box', 'craft', 'slice', 'razor'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    spring: { stiffness: 380, damping: 17 },
    layers: [
      {
        role: 'secondary',
        pivot: [17, 7],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M15.1 6.1l4.9-2.2a0.8 0.8 0 0 1 1.1 0.9l-1.9 5.3-4.1-4Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [10, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M13.5 5.9l4.6 4.6-9.4 9.4a2.4 2.4 0 0 1-3.4 0l-1.2-1.2a2.4 2.4 0 0 1 0-3.4l9.4-9.4Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [11, 13],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.8, y1: 14.2, x2: 12.8, y2: 11.2 },
          { type: 'circle', cx: 6.9, cy: 17.1, r: 0.85, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'sewing-needle',
    name: 'Sewing Needle',
    category: 'tools-craft',
    tags: ['sew', 'thread', 'stitch', 'tailor', 'fabric', 'craft'],
    sound: 'paper-rustle',
    preset: 'draw-write',
    spring: { stiffness: 320, damping: 14 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M18.6 3.5a2.1 2.1 0 0 1 1.9 1.9c-0.2 1.6-1.5 3.1-3.1 4.7L5.6 19.8a0.7 0.7 0 0 1-1.1-0.9l9.4-12.3c1.6-1.6 3.1-2.9 4.7-3.1Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [17.4, 6.6],
        cutout: true,
        shapes: [
          { type: 'line', x1: 16.5, y1: 7.5, x2: 18.2, y2: 5.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [14, 14],
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M17.2 6.8c2.8 1.4 4.1 4.4 2.1 6.7-2.2 2.5-6.6 0.4-7.9 3.1-0.9 1.9 1.1 3.7 3.8 3.6',
          },
        ],
      },
    ],
  },

  {
    id: 'safety-pin',
    name: 'Safety Pin',
    category: 'tools-craft',
    tags: ['pin', 'clasp', 'sew', 'fasten', 'craft', 'clothing'],
    sound: 'metal-clink',
    preset: 'hinge-open',
    spring: { stiffness: 340, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [6.8, 17.2],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M14.4 4.6a3 3 0 0 1 4.2 0l0.8 0.8a3 3 0 0 1 0 4.2l-2.3 2.3-5-5 2.3-2.3Z',
          },
          { type: 'circle', cx: 6.5, cy: 17.5, r: 2.2 },
          { type: 'line', x1: 8.2, y1: 18.9, x2: 17.2, y2: 11.7 },
        ],
      },
      {
        role: 'primary',
        pivot: [6.5, 17.5],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 5.1, y1: 15.8, x2: 13.6, y2: 7.4 },
        ],
      },
      {
        role: 'detail',
        pivot: [16.5, 7.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 16.7, cy: 7.3, r: 0.9, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'broom',
    name: 'Broom',
    category: 'tools-craft',
    tags: ['sweep', 'clean', 'housework', 'dust', 'straw', 'chore'],
    sound: 'paper-rustle',
    preset: 'swing-lag',
    spring: { stiffness: 280, damping: 13 },
    layers: [
      {
        role: 'secondary',
        pivot: [15, 7],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 19.6, y1: 4.4, x2: 11.4, y2: 12.6 },
        ],
      },
      {
        role: 'primary',
        pivot: [11, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M9.7 11.1l3.2 3.2c1.2 1.2 0.7 3.8-1.4 5.5-1.5 1.2-3.4 1.4-4.7 0.7L3.5 17.2c-0.7-1.3-0.5-3.2 0.7-4.7 1.7-2.1 4.3-2.6 5.5-1.4Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [8, 16],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.5, y1: 16.5, x2: 5.5, y2: 18.5 },
          { type: 'line', x1: 9.8, y1: 17.6, x2: 8.1, y2: 19.6 },
        ],
      },
      {
        role: 'accent',
        pivot: [13, 19],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M14.2 19.8h4.2' },
          { type: 'circle', cx: 20.1, cy: 19.8, r: 0.7, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'floor-mop',
    name: 'Floor Mop',
    category: 'tools-craft',
    tags: ['mop', 'clean', 'wash', 'water', 'floor', 'sparkle'],
    sound: 'water-drop',
    preset: 'swing-lag',
    spring: { stiffness: 290, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 3, x2: 12, y2: 13.5 },
          { type: 'rect', x: 8.5, y: 12.2, width: 7, height: 2.3, rx: 1.1 },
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
            d: 'M7.5 14.5h9l1.8 4.4a1.6 1.6 0 0 1-1.5 2.1H7.2a1.6 1.6 0 0 1-1.5-2.1l1.8-4.4Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 17],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.8, y1: 16.2, x2: 9.2, y2: 19.4 },
          { type: 'line', x1: 12, y1: 16.2, x2: 12, y2: 19.4 },
          { type: 'line', x1: 14.2, y1: 16.2, x2: 14.8, y2: 19.4 },
        ],
      },
      {
        role: 'accent',
        pivot: [19, 17],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 19.5, cy: 15.6, r: 0.85, fillDot: true },
          { type: 'circle', cx: 4.5, cy: 16.4, r: 0.75, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'paint-bucket',
    name: 'Paint Bucket',
    category: 'tools-craft',
    tags: ['fill', 'color', 'paint', 'decorate', 'drip', 'can'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 8.5],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M6.2 9.5a5.8 5.8 0 0 1 11.6 0' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5.5 9.2h13l-1.1 9.5a2.2 2.2 0 0 1-2.2 2H8.8a2.2 2.2 0 0 1-2.2-2L5.5 9.2Z',
          },
          { type: 'ellipse', cx: 12, cy: 9.2, rx: 6.5, ry: 2 },
        ],
      },
      {
        role: 'accent',
        pivot: [15.5, 13],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M13.2 10.6v3.2a1.3 1.3 0 0 0 2.6 0v-1.2a1.1 1.1 0 0 1 2.2 0v3.3a1.3 1.3 0 0 1-2.6 0',
          },
        ],
      },
    ],
  },

  {
    id: 'spray-bottle',
    name: 'Spray Bottle',
    category: 'tools-craft',
    tags: ['clean', 'mist', 'spray', 'bottle', 'liquid', 'spritz'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    spring: { stiffness: 360, damping: 15 },
    layers: [
      {
        role: 'secondary',
        pivot: [11, 7],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M8.5 5.2h6.8a1.4 1.4 0 0 1 1.4 1.4v1.1a1.2 1.2 0 0 1-1.2 1.2H13v1.6H9.8V8.2H8.5a1.5 1.5 0 0 1 0-3Z',
          },
          { type: 'path', d: 'M14.2 8.9l1.4 2.4' },
        ],
      },
      {
        role: 'primary',
        pivot: [11, 15.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M9.3 10.5h4.2l1.8 2.8a3.2 3.2 0 0 1 0.5 1.7v4a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-4a3.2 3.2 0 0 1 0.5-1.7l1.8-2.8Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [19, 6.5],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 19.1, cy: 5.1, r: 0.75, fillDot: true },
          { type: 'circle', cx: 20.6, cy: 6.8, r: 0.85, fillDot: true },
          { type: 'circle', cx: 19.1, cy: 8.5, r: 0.75, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'duct-tape',
    name: 'Duct Tape',
    category: 'tools-craft',
    tags: ['tape', 'fix', 'repair', 'adhesive', 'roll', 'craft'],
    sound: 'paper-rustle',
    preset: 'slide-glide',
    spring: { stiffness: 320, damping: 15 },
    layers: [
      {
        role: 'secondary',
        pivot: [17, 17],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M10.8 19.5h8.7a1.3 1.3 0 0 0 1.3-1.3v-1.7a1.3 1.3 0 0 0-1.3-1.3h-3.6',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [10.8, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 10.8, cy: 12, r: 7.5 },
        ],
      },
      {
        role: 'detail',
        pivot: [10.8, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 10.8, cy: 12, r: 3.1 },
        ],
      },
    ],
  },

  {
    id: 'glue-bottle',
    name: 'Glue Bottle',
    category: 'tools-craft',
    tags: ['glue', 'paste', 'stick', 'craft', 'adhesive', 'school'],
    sound: 'bubble-pop',
    preset: 'tilt-pour',
    spring: { stiffness: 340, damping: 15 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M9.8 8.8l1.6-4.8a0.65 0.65 0 0 1 1.2 0l1.6 4.8H9.8Z',
          },
          { type: 'rect', x: 9.2, y: 8.6, width: 5.6, height: 2.1, rx: 0.9 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 16],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M8.5 10.7h7a2.2 2.2 0 0 1 2.2 2.2v6a2.1 2.1 0 0 1-2.1 2.1H8.4a2.1 2.1 0 0 1-2.1-2.1v-6a2.2 2.2 0 0 1 2.2-2.2Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 16],
        cutout: true,
        shapes: [
          { type: 'rect', x: 8.8, y: 13.6, width: 6.4, height: 4.2, rx: 1 },
        ],
      },
    ],
  },

  {
    id: 'c-clamp',
    name: 'C-Clamp',
    category: 'tools-craft',
    tags: ['clamp', 'vise', 'hold', 'woodwork', 'grip', 'workshop'],
    sound: 'metal-clink',
    preset: 'snip-clamp',
    spring: { stiffness: 380, damping: 16 },
    layers: [
      {
        role: 'primary',
        pivot: [11, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M15.8 4.2H11a6.8 6.8 0 0 0 0 13.6h4.8a1.4 1.4 0 0 0 0-2.8H11a4 4 0 0 1 0-8h4.8a1.4 1.4 0 0 0 0-2.8Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [16, 15],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 15.8, y1: 11.4, x2: 15.8, y2: 20.4 },
          { type: 'rect', x: 13.8, y: 10.2, width: 4, height: 1.6, rx: 0.7 },
        ],
      },
      {
        role: 'accent',
        pivot: [15.8, 20.4],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12.8, y1: 20.4, x2: 18.8, y2: 20.4 },
        ],
      },
    ],
  },

  {
    id: 'gear-cog',
    name: 'Gear Cog',
    category: 'tools-craft',
    tags: ['gear', 'cog', 'settings', 'mechanical', 'machine', 'engineering'],
    sound: 'tick-mech',
    preset: 'spin-spring',
    spring: { stiffness: 280, damping: 15 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M10.4 3.4h3.2l0.5 2.1a6.8 6.8 0 0 1 1.7 0.7l1.9-1.1 2.2 2.2-1.1 1.9c0.3 0.5 0.5 1.1 0.7 1.7l2.1 0.5v3.2l-2.1 0.5a6.8 6.8 0 0 1-0.7 1.7l1.1 1.9-2.2 2.2-1.9-1.1a6.8 6.8 0 0 1-1.7 0.7l-0.5 2.1h-3.2l-0.5-2.1a6.8 6.8 0 0 1-1.7-0.7l-1.9 1.1-2.2-2.2 1.1-1.9a6.8 6.8 0 0 1-0.7-1.7l-2.1-0.5v-3.2l2.1-0.5a6.8 6.8 0 0 1 0.7-1.7L4.1 7.3l2.2-2.2 1.9 1.1a6.8 6.8 0 0 1 1.7-0.7l0.5-2.1Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 3.1 },
        ],
      },
    ],
  },

  {
    id: 'nut-bolt',
    name: 'Nut & Bolt',
    category: 'tools-craft',
    tags: ['bolt', 'nut', 'screw', 'hardware', 'fastener', 'mechanic'],
    sound: 'metal-clink',
    preset: 'spin-spring',
    spring: { stiffness: 320, damping: 16 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 14],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 9.2, y: 8.6, width: 5.6, height: 11.8, rx: 1.6 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 6.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 6.2, y: 3.6, width: 11.6, height: 5.2, rx: 1.6 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 15.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 7.4, y: 13.4, width: 9.2, height: 3.8, rx: 1.3 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 6.2],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.8, y1: 4.5, x2: 9.8, y2: 7.9 },
          { type: 'line', x1: 14.2, y1: 4.5, x2: 14.2, y2: 7.9 },
        ],
      },
    ],
  },

  {
    id: 'step-ladder',
    name: 'Step Ladder',
    category: 'tools-craft',
    tags: ['ladder', 'climb', 'step', 'paint', 'renovate', 'reach'],
    sound: 'wood-tap',
    preset: 'hinge-open',
    spring: { stiffness: 300, damping: 15 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 4.2],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 13.2, y1: 4.6, x2: 18.8, y2: 20.5 },
          { type: 'line', x1: 9.2, y1: 14.8, x2: 16.5, y2: 14.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 4.2],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 10.6, y1: 4.6, x2: 5.2, y2: 20.5 },
          { type: 'line', x1: 14.2, y1: 4.6, x2: 9.6, y2: 20.5 },
          { type: 'rect', x: 9.2, y: 3.2, width: 6.2, height: 1.9, rx: 0.9 },
        ],
      },
      {
        role: 'accent',
        pivot: [9, 13],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 8.9, y1: 9.4, x2: 12.9, y2: 9.4 },
          { type: 'line', x1: 7.5, y1: 13.6, x2: 11.7, y2: 13.6 },
          { type: 'line', x1: 6.2, y1: 17.8, x2: 10.5, y2: 17.8 },
        ],
      },
    ],
  },

  {
    id: 'work-torch',
    name: 'Work Torch',
    category: 'tools-craft',
    tags: ['flashlight', 'torch', 'light', 'beam', 'lamp', 'workshop'],
    sound: 'shutter-click',
    preset: 'spark-burst',
    spring: { stiffness: 360, damping: 15 },
    layers: [
      {
        role: 'primary',
        pivot: [9, 15],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M11.6 9.1l3.3 3.3-7.6 7.6a2.1 2.1 0 0 1-3 0l-0.3-0.3a2.1 2.1 0 0 1 0-3l7.6-7.6Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [14, 10],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M11.8 6.4a1.6 1.6 0 0 1 2.3 0l3.5 3.5a1.6 1.6 0 0 1 0 2.3l-1.5 1.5-5.8-5.8 1.5-1.5Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [9.5, 14.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9.6, cy: 14.4, r: 0.9, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [18, 6],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 17.4, y1: 3.3, x2: 17.8, y2: 5.1 },
          { type: 'line', x1: 20.6, y1: 6.4, x2: 18.8, y2: 6.8 },
          { type: 'line', x1: 19.9, y1: 4.1, x2: 18.5, y2: 5.5 },
        ],
      },
    ],
  },

  {
    id: 'magnifying-glass',
    name: 'Magnifying Glass',
    category: 'tools-craft',
    tags: ['search', 'zoom', 'inspect', 'lens', 'loupe', 'find'],
    sound: 'sparkle-chime',
    preset: 'shutter-snap',
    spring: { stiffness: 360, damping: 16 },
    layers: [
      {
        role: 'secondary',
        pivot: [16, 16],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M15.4 13.7l5 5a1.5 1.5 0 0 1-2.1 2.1l-5-5 2.1-2.1Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [10.4, 10.4],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 10.4, cy: 10.4, r: 6.5 },
        ],
      },
      {
        role: 'detail',
        pivot: [10.4, 10.4],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 10.4, cy: 10.4, r: 4.1 },
        ],
      },
      {
        role: 'accent',
        pivot: [10.4, 10.4],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M8.2 8.2a3.2 3.2 0 0 1 3.6-0.7' },
        ],
      },
    ],
  },

  {
    id: 'telescope',
    name: 'Telescope',
    category: 'tools-craft',
    tags: ['astronomy', 'space', 'stars', 'lens', 'observe', 'spyglass'],
    sound: 'tick-mech',
    preset: 'shutter-snap',
    spring: { stiffness: 320, damping: 15 },
    layers: [
      {
        role: 'secondary',
        pivot: [11.5, 13.5],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 11.5, y1: 13.5, x2: 7.2, y2: 20.6 },
          { type: 'line', x1: 11.5, y1: 13.5, x2: 15.8, y2: 20.6 },
          { type: 'line', x1: 11.5, y1: 13.5, x2: 11.5, y2: 19.6 },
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
            d: 'M3.9 12.2l13.2-7.1a1.6 1.6 0 0 1 2.2 0.7l1.2 2.4a1.6 1.6 0 0 1-0.7 2.2l-13.9 5a1.5 1.5 0 0 1-1.9-0.8l-0.7-1.1a1.2 1.2 0 0 1 0.6-1.3Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [19, 5],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 11.5, cy: 13.5, r: 1.2, fillDot: true },
          { type: 'path', d: 'M14.2 6.8l2.2 4.3' },
        ],
      },
    ],
  },

  {
    id: 'microscope',
    name: 'Microscope',
    category: 'tools-craft',
    tags: ['science', 'lab', 'zoom', 'biology', 'lens', 'research'],
    sound: 'tick-mech',
    preset: 'tick-tock',
    spring: { stiffness: 320, damping: 16 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 19.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 4.8, y: 18.4, width: 14.4, height: 2.5, rx: 1.2 },
          { type: 'line', x1: 6.2, y1: 14.8, x2: 13.4, y2: 14.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [11, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M11.6 3.5l2.5 1.4-4 7.1-2.5-1.4 4-7.1Z',
          },
          {
            type: 'path',
            d: 'M12.6 8.2a5.8 5.8 0 0 1 3.2 10.2',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [14.5, 11],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 14.8, cy: 11.2, r: 1.35, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'hourglass',
    name: 'Hourglass',
    category: 'tools-craft',
    tags: ['timer', 'time', 'sand', 'wait', 'loading', 'duration'],
    sound: 'tick-mech',
    preset: 'flip-turn',
    spring: { stiffness: 260, damping: 16 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 5.5, y: 3.2, width: 13, height: 2.2, rx: 1.1 },
          { type: 'rect', x: 5.5, y: 18.6, width: 13, height: 2.2, rx: 1.1 },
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
            d: 'M7.2 5.4h9.6v1.4c0 2.6-2.4 4.3-4.2 5.2 1.8 0.9 4.2 2.6 4.2 5.2v1.4H7.2v-1.4c0-2.6 2.4-4.3 4.2-5.2-1.8-0.9-4.2-2.6-4.2-5.2V5.4Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M9.3 18.4c0.6-1.8 1.6-2.7 2.7-2.7s2.1 0.9 2.7 2.7H9.3Z' },
          { type: 'circle', cx: 12, cy: 13.7, r: 0.65, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'paint-roller',
    name: 'Paint Roller',
    category: 'tools-craft',
    tags: ['paint', 'wall', 'decorate', 'renovate', 'color', 'craft'],
    sound: 'soft-thud',
    preset: 'slide-glide',
    spring: { stiffness: 310, damping: 15 },
    layers: [
      {
        role: 'detail',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M18.2 6.8h1.5a1.3 1.3 0 0 1 1.3 1.3v2a1.3 1.3 0 0 1-1.3 1.3H12v2.4',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [11, 6.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 4.2, y: 4, width: 14, height: 5.6, rx: 2.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 17.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 10.1, y: 13.8, width: 3.8, height: 7.2, rx: 1.7 },
        ],
      },
      {
        role: 'accent',
        pivot: [11, 6.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.2, y1: 6.8, x2: 14.8, y2: 6.8 },
        ],
      },
    ],
  },
];
