import type { IconDef } from '../../types';

export const HEALTH_SCIENCE_ICONS: IconDef[] = [
  {
    id: 'stethoscope',
    name: 'Stethoscope',
    category: 'health-science',
    tags: ['doctor', 'medical', 'checkup', 'heartbeat', 'listen', 'clinic'],
    sound: 'double-thump',
    preset: 'pendulum',
    layers: [
      {
        role: 'primary',
        pivot: [10, 11],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 4.5 4.2 H 5.8 V 8.5 A 3.7 3.7 0 0 0 13.2 8.5 V 4.2 H 14.5' },
          { type: 'path', d: 'M 9.5 12.2 V 16 A 4.5 4.5 0 0 0 18.5 16 V 13.8' },
        ],
      },
      {
        role: 'secondary',
        pivot: [18.5, 11.4],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 18.5, cy: 11.4, r: 2.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [18.5, 11.4],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 18.5, cy: 11.4, r: 0.9, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'syringe',
    name: 'Syringe',
    category: 'health-science',
    tags: ['vaccine', 'injection', 'needle', 'shot', 'medicine', 'doctor'],
    sound: 'water-drop',
    preset: 'press-click',
    layers: [
      {
        role: 'secondary',
        pivot: [17, 7],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 15.2, y1: 8.8, x2: 19, y2: 5 },
          { type: 'line', x1: 17.2, y1: 3.2, x2: 20.8, y2: 6.8 },
          { type: 'line', x1: 12.3, y1: 5.8, x2: 18.2, y2: 11.7 },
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
            d: 'M 7.5 13 L 13.5 7 L 17 10.5 L 11 16.5 A 1 1 0 0 1 9.6 16.5 L 7.5 14.4 A 1 1 0 0 1 7.5 13 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 10.2, y1: 11.4, x2: 11.5, y2: 12.7 },
          { type: 'line', x1: 12.3, y1: 9.3, x2: 13.6, y2: 10.6 },
        ],
      },
      {
        role: 'accent',
        pivot: [6, 18],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 8.5, y1: 15.5, x2: 3.5, y2: 20.5 },
        ],
      },
    ],
  },
  {
    id: 'pill-tablet',
    name: 'Pill Tablet',
    category: 'health-science',
    tags: ['medicine', 'drug', 'pharmacy', 'dose', 'aspirin', 'remedy'],
    sound: 'wood-tap',
    preset: 'flip-turn',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 7.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 6.7, y1: 17.3, x2: 17.3, y2: 6.7 },
        ],
      },
      {
        role: 'accent',
        pivot: [9.5, 9],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 7.5 10.5 A 4.8 4.8 0 0 1 10.8 7.4' },
        ],
      },
    ],
  },
  {
    id: 'capsule',
    name: 'Capsule',
    category: 'health-science',
    tags: ['pill', 'vitamin', 'medicine', 'antibiotic', 'pharmacy', 'supplement'],
    sound: 'lid-pop',
    preset: 'lid-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [14.5, 9.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 9.3 9.3 L 12.5 6.1 A 3.82 3.82 0 0 1 17.9 11.5 L 14.7 14.7 Z' },
        ],
      },
      {
        role: 'primary',
        pivot: [9.5, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 9.3 9.3 L 14.7 14.7 L 11.5 17.9 A 3.82 3.82 0 0 1 6.1 12.5 Z' },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.3, y1: 9.3, x2: 14.7, y2: 14.7 },
          { type: 'path', d: 'M 14.2 7.5 A 2 2 0 0 1 16.4 9.7' },
        ],
      },
    ],
  },
  {
    id: 'bandage',
    name: 'Bandage',
    category: 'health-science',
    tags: ['band-aid', 'plaster', 'heal', 'first-aid', 'wound', 'care'],
    sound: 'soft-thud',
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
            d: 'M 5 14 L 14 5 A 3.55 3.55 0 0 1 19 10 L 10 19 A 3.55 3.55 0 0 1 5 14 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 8.6, y1: 11, x2: 13, y2: 15.4 },
          { type: 'line', x1: 11, y1: 8.6, x2: 15.4, y2: 13 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 10.8, r: 0.7, fillDot: true },
          { type: 'circle', cx: 12, cy: 13.2, r: 0.7, fillDot: true },
          { type: 'circle', cx: 10.8, cy: 12, r: 0.7, fillDot: true },
          { type: 'circle', cx: 13.2, cy: 12, r: 0.7, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'first-aid-kit',
    name: 'First Aid Kit',
    category: 'health-science',
    tags: ['emergency', 'medical', 'medkit', 'box', 'rescue', 'health'],
    sound: 'lid-pop',
    preset: 'lid-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6.2],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 8.5 7.5 V 5.5 A 1.5 1.5 0 0 1 10 4 H 14 A 1.5 1.5 0 0 1 15.5 5.5 V 7.5' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3, y: 7.5, width: 18, height: 12.5, rx: 3 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 13.75],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 10.75, x2: 12, y2: 16.75 },
          { type: 'line', x1: 9, y1: 13.75, x2: 15, y2: 13.75 },
        ],
      },
    ],
  },
  {
    id: 'heart-pulse',
    name: 'Heart Pulse',
    category: 'health-science',
    tags: ['cardio', 'ecg', 'ekg', 'heartbeat', 'vital', 'fitness'],
    sound: 'double-thump',
    preset: 'heartbeat-wave',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12 20.2 C 12 20.2 3.5 14.8 3.5 8.8 C 3.5 5.6 5.9 3.6 8.5 3.6 C 10.2 3.6 11.4 4.5 12 5.6 C 12.6 4.5 13.8 3.6 15.5 3.6 C 18.1 3.6 20.5 5.6 20.5 8.8 C 20.5 14.8 12 20.2 12 20.2 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 11.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'polyline', points: '5.8,11.5 8.6,11.5 10.2,8.4 12.2,14.6 13.8,9.9 15.2,11.5 18.2,11.5' },
        ],
      },
    ],
  },
  {
    id: 'med-thermometer',
    name: 'Medical Thermometer',
    category: 'health-science',
    tags: ['fever', 'temperature', 'sick', 'clinical', 'mercury', 'health'],
    sound: 'tick-mech',
    preset: 'peek-pop',
    layers: [
      {
        role: 'primary',
        pivot: [10, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 7.5 5.5 A 2.5 2.5 0 0 1 12.5 5.5 V 13.6 A 4.2 4.2 0 1 1 7.5 13.6 Z' },
        ],
      },
      {
        role: 'accent',
        pivot: [10, 17],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 10, cy: 17, r: 1.7, fillDot: true },
          { type: 'line', x1: 10, y1: 15.2, x2: 10, y2: 8.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [16.8, 9.5],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 15.4, y1: 6.5, x2: 18.6, y2: 6.5 },
          { type: 'line', x1: 15.4, y1: 9.5, x2: 17.8, y2: 9.5 },
          { type: 'line', x1: 15.4, y1: 12.5, x2: 18.6, y2: 12.5 },
        ],
      },
    ],
  },
  {
    id: 'dna-helix',
    name: 'DNA Helix',
    category: 'health-science',
    tags: ['genetics', 'genome', 'biology', 'strand', 'evolution', 'biotech'],
    sound: 'sparkle-chime',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 17.5 3 C 17.5 7.5 6.5 7.5 6.5 12 C 6.5 16.5 17.5 16.5 17.5 21' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 12],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 6.5 3 C 6.5 7.5 17.5 7.5 17.5 12 C 17.5 16.5 6.5 16.5 6.5 21' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 7.4, y1: 5.2, x2: 16.6, y2: 5.2 },
          { type: 'line', x1: 9.4, y1: 8.2, x2: 14.6, y2: 8.2 },
          { type: 'line', x1: 9.4, y1: 15.8, x2: 14.6, y2: 15.8 },
          { type: 'line', x1: 7.4, y1: 18.8, x2: 16.6, y2: 18.8 },
        ],
      },
    ],
  },
  {
    id: 'atom-orbit',
    name: 'Atom Orbit',
    category: 'health-science',
    tags: ['physics', 'quantum', 'electron', 'nucleus', 'science', 'molecule'],
    sound: 'electric-zap',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          { type: 'ellipse', cx: 12, cy: 12, rx: 9.2, ry: 3.7 },
          { type: 'path', d: 'M 7.4 4 A 9.2 3.7 60 1 0 16.6 20 A 9.2 3.7 60 1 0 7.4 4 Z' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 16.6 4 A 9.2 3.7 -60 1 0 7.4 20 A 9.2 3.7 -60 1 0 16.6 4 Z' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 2, fillDot: true },
          { type: 'circle', cx: 20.1, cy: 10.6, r: 1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'chemistry-flask',
    name: 'Chemistry Flask',
    category: 'health-science',
    tags: ['erlenmeyer', 'lab', 'experiment', 'potion', 'chemical', 'research'],
    sound: 'bubble-pop',
    preset: 'peek-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 9.6 5.5 V 9.8 L 4.4 17.8 A 2 2 0 0 0 6.1 20.8 H 17.9 A 2 2 0 0 0 19.6 17.8 L 14.4 9.8 V 5.5 Z',
          },
          { type: 'line', x1: 8.2, y1: 5.5, x2: 15.8, y2: 5.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 16],
        cutout: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 6.6 15.2 Q 9.3 14 12 15.2 T 17.4 15.2' },
          { type: 'circle', cx: 10.2, cy: 17.8, r: 0.9, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 8],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 10.8, cy: 3.1, r: 0.9, fillDot: true },
          { type: 'circle', cx: 13.8, cy: 2.8, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'lab-beaker',
    name: 'Lab Beaker',
    category: 'health-science',
    tags: ['science', 'measure', 'liquid', 'glassware', 'chemistry', 'laboratory'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 4.5 5.5 H 18.5 V 18 A 2.5 2.5 0 0 1 16 20.5 H 8 A 2.5 2.5 0 0 1 5.5 18 V 7.4 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 14],
        cutout: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 6.4 13.8 Q 9.2 12.7 12 13.8 T 17.6 13.8' },
        ],
      },
      {
        role: 'detail',
        pivot: [16, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 14.5, y1: 8.8, x2: 17.2, y2: 8.8 },
          { type: 'line', x1: 15.3, y1: 11.2, x2: 17.2, y2: 11.2 },
          { type: 'line', x1: 14.5, y1: 16.5, x2: 17.2, y2: 16.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [10.5, 17],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 9.6, cy: 16.8, r: 0.85, fillDot: true },
          { type: 'circle', cx: 12.2, cy: 18, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'test-tube',
    name: 'Test Tube',
    category: 'health-science',
    tags: ['sample', 'vial', 'lab', 'blood', 'experiment', 'assay'],
    sound: 'bubble-pop',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 13.5 5.5 L 18.5 10.5 L 10.4 18.6 A 3.54 3.54 0 0 1 5.4 13.6 Z',
          },
          { type: 'line', x1: 12.5, y1: 4.5, x2: 19.5, y2: 11.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [10.8, 13.2],
        cutout: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 6.8, y1: 13.2, x2: 14.8, y2: 13.2 },
          { type: 'circle', cx: 9.5, cy: 15.8, r: 0.85, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [17, 5],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 16.8, cy: 4.2, r: 0.85, fillDot: true },
          { type: 'circle', cx: 19.4, cy: 6.2, r: 0.7, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'petri-dish',
    name: 'Petri Dish',
    category: 'health-science',
    tags: ['microbiology', 'bacteria', 'culture', 'cells', 'agar', 'lab'],
    sound: 'bubble-pop',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 8.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 6.2 12 A 5.8 5.8 0 0 1 12 6.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 9.6, cy: 10.6, r: 1.45, fillDot: true },
          { type: 'circle', cx: 15, cy: 13.8, r: 1.2, fillDot: true },
          { type: 'circle', cx: 14.4, cy: 8.8, r: 0.85, fillDot: true },
          { type: 'path', d: 'M 8.5 15.4 Q 10.2 14 11.8 15.4' },
        ],
      },
    ],
  },
  {
    id: 'prism-light',
    name: 'Prism Light',
    category: 'health-science',
    tags: ['optics', 'spectrum', 'rainbow', 'refraction', 'physics', 'beam'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'secondary',
        pivot: [5.5, 13],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 2.5, y1: 13.6, x2: 7.8, y2: 12 },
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
            d: 'M 11.1 5.2 L 5.2 17.5 A 1.3 1.3 0 0 0 6.4 19.4 H 17.6 A 1.3 1.3 0 0 0 18.8 17.5 L 12.9 5.2 A 1 1 0 0 0 11.1 5.2 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [16, 12.6],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 15.6, y1: 11.2, x2: 21.5, y2: 8.4 },
          { type: 'line', x1: 16.3, y1: 12.6, x2: 21.5, y2: 12.6 },
          { type: 'line', x1: 17, y1: 14, x2: 21.5, y2: 16.8 },
        ],
      },
    ],
  },
  {
    id: 'human-brain',
    name: 'Human Brain',
    category: 'health-science',
    tags: ['mind', 'neurology', 'intelligence', 'mental', 'memory', 'ai'],
    sound: 'soft-thud',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [8.5, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M 12 5.4 C 10.2 3.9 7.5 4.5 6.8 6.5 C 4.5 6.9 3.6 9.1 4.4 11.2 C 3.2 12.8 3.8 15.6 5.8 16.5 C 6.2 18.8 8.8 20.1 11 19.1 C 11.5 18.9 12 18.3 12 17.5 Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [15.5, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12 5.4 C 13.8 3.9 16.5 4.5 17.2 6.5 C 19.5 6.9 20.4 9.1 19.6 11.2 C 20.8 12.8 20.2 15.6 18.2 16.5 C 17.8 18.8 15.2 20.1 13 19.1 C 12.5 18.9 12 18.3 12 17.5 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M 7.5 9.2 C 8.8 9.2 9.2 10.6 8 11.5' },
          { type: 'path', d: 'M 7.5 14.8 C 9 14.6 9.6 13.4 9.2 12.2' },
          { type: 'path', d: 'M 16.5 9.2 C 15.2 9.2 14.8 10.6 16 11.5' },
          { type: 'path', d: 'M 16.5 14.8 C 15 14.6 14.4 13.4 14.8 12.2' },
        ],
      },
    ],
  },
  {
    id: 'lungs',
    name: 'Lungs',
    category: 'health-science',
    tags: ['breathe', 'respiratory', 'oxygen', 'anatomy', 'pulmonary', 'air'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 8],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 3.5, x2: 12, y2: 10.5 },
          { type: 'path', d: 'M 12 10.5 L 8.5 13' },
          { type: 'path', d: 'M 12 10.5 L 15.5 13' },
        ],
      },
      {
        role: 'primary',
        pivot: [7.5, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 9.6 8.2 C 6.5 8.2 3.8 11.2 3.5 16.2 C 3.3 18.8 5.2 20.2 7.5 19.8 C 9.2 19.5 10 18.3 10 16.5 V 9.4 C 10 8.7 9.9 8.2 9.6 8.2 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [16.5, 14],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M 14.4 8.2 C 17.5 8.2 20.2 11.2 20.5 16.2 C 20.7 18.8 18.8 20.2 16.5 19.8 C 14.8 19.5 14 18.3 14 16.5 V 9.4 C 14 8.7 14.1 8.2 14.4 8.2 Z',
          },
        ],
      },
    ],
  },
  {
    id: 'tooth',
    name: 'Tooth',
    category: 'health-science',
    tags: ['dental', 'dentist', 'molar', 'smile', 'clean', 'hygiene'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 8.2 4.2 C 5.6 4.2 4.3 6.5 4.6 9.5 C 4.9 11.8 5.6 13.5 6.2 16.5 C 6.7 19.2 7.8 20.5 9.1 20.2 C 10.2 20 10.8 18.2 11.4 16.2 C 11.6 15.5 12.4 15.5 12.6 16.2 C 13.2 18.2 13.8 20 14.9 20.2 C 16.2 20.5 17.3 19.2 17.8 16.5 C 18.4 13.5 19.1 11.8 19.4 9.5 C 19.7 6.5 18.4 4.2 15.8 4.2 C 14.2 4.2 13.1 5 12 5 C 10.9 5 9.8 4.2 8.2 4.2 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [8.5, 7.6],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M 7.5 8.2 C 7.5 7.2 8.2 6.6 9.3 6.6' },
        ],
      },
      {
        role: 'accent',
        pivot: [19.4, 4.2],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 19.8, cy: 4, r: 0.85, fillDot: true },
          { type: 'circle', cx: 17.6, cy: 2.8, r: 0.6, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'dog-bone',
    name: 'Bone',
    category: 'health-science',
    tags: ['skeleton', 'orthopedic', 'anatomy', 'calcium', 'pet', 'vet'],
    sound: 'wood-tap',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 8 9.8 H 16 A 2.4 2.4 0 1 1 19.2 12 A 2.4 2.4 0 1 1 16 14.2 H 8 A 2.4 2.4 0 1 1 4.8 12 A 2.4 2.4 0 1 1 8 9.8 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.5, y1: 11.6, x2: 14.5, y2: 11.6 },
        ],
      },
      {
        role: 'accent',
        pivot: [17, 6],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 17.5, cy: 5.5, r: 0.75, fillDot: true },
          { type: 'circle', cx: 6.5, cy: 18.4, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'eye-dropper',
    name: 'Eye Dropper',
    category: 'health-science',
    tags: ['pipette', 'drop', 'serum', 'color-picker', 'medicine', 'lab'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'secondary',
        pivot: [17.2, 6.8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 14.2 6.8 L 16.6 4.4 A 2.4 2.4 0 0 1 20 7.8 L 17.6 10.2 Z' },
          { type: 'line', x1: 12.6, y1: 5.6, x2: 18.4, y2: 11.4 },
        ],
      },
      {
        role: 'primary',
        pivot: [11.2, 12.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 13.6 7.4 L 16.6 10.4 L 9.8 17.2 L 6.2 17.8 L 6.8 14.2 Z' },
        ],
      },
      {
        role: 'accent',
        pivot: [4.5, 19.6],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M 4.5 18 C 4.5 18 3.1 19.5 3.1 20.4 A 1.4 1.4 0 0 0 5.9 20.4 C 5.9 19.5 4.5 18 4.5 18 Z' },
        ],
      },
    ],
  },
  {
    id: 'medical-cross',
    name: 'Medical Cross',
    category: 'health-science',
    tags: ['hospital', 'clinic', 'pharmacy', 'care', 'emergency', 'plus'],
    sound: 'double-thump',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 9.5 3.5 H 14.5 A 1.5 1.5 0 0 1 16 5 V 8 H 19 A 1.5 1.5 0 0 1 20.5 9.5 V 14.5 A 1.5 1.5 0 0 1 19 16 H 16 V 19 A 1.5 1.5 0 0 1 14.5 20.5 H 9.5 A 1.5 1.5 0 0 1 8 19 V 16 H 5 A 1.5 1.5 0 0 1 3.5 14.5 V 9.5 A 1.5 1.5 0 0 1 5 8 H 8 V 5 A 1.5 1.5 0 0 1 9.5 3.5 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 1.5, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'wheelchair',
    name: 'Wheelchair',
    category: 'health-science',
    tags: ['accessibility', 'mobility', 'a11y', 'care', 'rehab', 'hospital'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [13, 13],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 9.5 8.5 L 10.6 13 H 16.5 L 18.6 18.2 H 20.4' },
          { type: 'line', x1: 10.2, y1: 10.8, x2: 14.8, y2: 10.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [10.4, 16],
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 10.4, cy: 16, r: 4.4 },
          { type: 'circle', cx: 10.4, cy: 16, r: 1, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [10, 5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 10, cy: 5, r: 2 },
        ],
      },
    ],
  },
  {
    id: 'ambulance',
    name: 'Ambulance',
    category: 'health-science',
    tags: ['emergency', 'ems', 'paramedic', '911', 'rescue', 'hospital'],
    sound: 'brass-chime',
    preset: 'slide-glide',
    layers: [
      {
        role: 'accent',
        pivot: [10.5, 5.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 8.8, y: 4.5, width: 3.4, height: 2.5, rx: 1.2 },
          { type: 'line', x1: 10.5, y1: 2.5, x2: 10.5, y2: 3.3 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 3.5 17 V 9 A 2 2 0 0 1 5.5 7 H 14.5 A 1.5 1.5 0 0 1 16 8.5 V 10 H 18.4 A 1.5 1.5 0 0 1 19.8 10.9 L 21 13.8 V 17 A 1 1 0 0 1 20 18 H 4.5 A 1 1 0 0 1 3.5 17 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12.2],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.5, y1: 10, x2: 9.5, y2: 14.4 },
          { type: 'line', x1: 7.3, y1: 12.2, x2: 11.7, y2: 12.2 },
          { type: 'path', d: 'M 16 10.4 V 13.5 H 19.8' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12.5, 18.2],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 7.5, cy: 18.2, r: 2.1 },
          { type: 'circle', cx: 17.5, cy: 18.2, r: 2.1 },
        ],
      },
    ],
  },
  {
    id: 'shield-health',
    name: 'Health Shield',
    category: 'health-science',
    tags: ['immunity', 'insurance', 'protection', 'wellness', 'safety', 'care'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 12 3.2 L 19.2 6 A 1.2 1.2 0 0 1 20 7.1 V 11.8 C 20 16.5 16.6 19.6 12.5 21 A 1.5 1.5 0 0 1 11.5 21 C 7.4 19.6 4 16.5 4 11.8 V 7.1 A 1.2 1.2 0 0 1 4.8 6 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 11.8],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 8.6, x2: 12, y2: 15 },
          { type: 'line', x1: 8.8, y1: 11.8, x2: 15.2, y2: 11.8 },
        ],
      },
    ],
  },
  {
    id: 'biohazard',
    name: 'Biohazard',
    category: 'health-science',
    tags: ['hazard', 'danger', 'virus', 'quarantine', 'lab', 'warning'],
    sound: 'electric-zap',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.4],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 10.05 4.82 A 3.9 3.9 0 1 0 13.95 4.82' },
          { type: 'path', d: 'M 19.4 14.5 A 3.9 3.9 0 1 0 17.45 17.88' },
          { type: 'path', d: 'M 6.55 17.88 A 3.9 3.9 0 1 0 4.6 14.5' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12.4],
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 12.4, r: 2.3 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12.4],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12.4, r: 0.9, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'radiation-symbol',
    name: 'Radiation',
    category: 'health-science',
    tags: ['nuclear', 'radioactive', 'xray', 'energy', 'physics', 'hazard'],
    sound: 'electric-zap',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 13.75 15 L 16.4 19.6 A 8.8 8.8 0 0 1 7.6 19.6 L 10.25 15 A 3.5 3.5 0 0 0 13.75 15 Z',
          },
          {
            type: 'path',
            d: 'M 13.75 9 L 16.4 4.4 A 8.8 8.8 0 0 1 20.8 12 L 15.5 12 A 3.5 3.5 0 0 0 13.75 9 Z',
          },
          {
            type: 'path',
            d: 'M 8.5 12 L 3.2 12 A 8.8 8.8 0 0 1 7.6 4.4 L 10.25 9 A 3.5 3.5 0 0 0 8.5 12 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 1.9, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'saturn-planet',
    name: 'Saturn Planet',
    category: 'health-science',
    tags: ['space', 'astronomy', 'orbit', 'cosmos', 'ring', 'universe'],
    sound: 'sparkle-chime',
    preset: 'float-bob',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 5.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M 16.2 7.2 A 10.2 3.1 -25 1 1 5.6 12.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [18.6, 17],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 18.8, cy: 17.2, r: 1.05, fillDot: true },
          { type: 'circle', cx: 5.4, cy: 5.6, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'solar-eclipse',
    name: 'Solar Eclipse',
    category: 'health-science',
    tags: ['sun', 'moon', 'corona', 'astronomy', 'celestial', 'space'],
    sound: 'sparkle-chime',
    preset: 'spin-spring',
    layers: [
      {
        role: 'accent',
        pivot: [12, 12],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 2.5, x2: 12, y2: 3.9 },
          { type: 'line', x1: 12, y1: 20.1, x2: 12, y2: 21.5 },
          { type: 'line', x1: 2.5, y1: 12, x2: 3.9, y2: 12 },
          { type: 'line', x1: 20.1, y1: 12, x2: 21.5, y2: 12 },
          { type: 'line', x1: 5.3, y1: 5.3, x2: 6.3, y2: 6.3 },
          { type: 'line', x1: 17.7, y1: 17.7, x2: 18.7, y2: 18.7 },
          { type: 'line', x1: 18.7, y1: 5.3, x2: 17.7, y2: 6.3 },
          { type: 'line', x1: 6.3, y1: 17.7, x2: 5.3, y2: 18.7 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 6.6 },
        ],
      },
      {
        role: 'secondary',
        pivot: [13.5, 12],
        fillable: true,
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 13.5, cy: 12, r: 5.3 },
        ],
      },
    ],
  },
  {
    id: 'shooting-comet',
    name: 'Shooting Comet',
    category: 'health-science',
    tags: ['meteor', 'asteroid', 'space', 'tail', 'cosmos', 'fast'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'secondary',
        pivot: [14, 10],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 7 12.6 Q 13 8 20.5 3.8' },
          { type: 'path', d: 'M 11.4 17 Q 16 11 20.2 8.5' },
          { type: 'line', x1: 10.6, y1: 13.4, x2: 17.4, y2: 6.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [7.8, 16.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 7.8, cy: 16.2, r: 3.6 },
        ],
      },
      {
        role: 'detail',
        pivot: [7.2, 16.8],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 7.2, cy: 16.8, r: 1.1, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [15, 12],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 13.4, cy: 4.6, r: 0.85, fillDot: true },
          { type: 'circle', cx: 19.5, cy: 13.6, r: 0.75, fillDot: true },
          { type: 'circle', cx: 4.2, cy: 10.4, r: 0.7, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'observatory-dome',
    name: 'Observatory Dome',
    category: 'health-science',
    tags: ['telescope', 'astronomy', 'stargazing', 'space', 'science', 'dome'],
    sound: 'tick-mech',
    preset: 'hinge-open',
    layers: [
      {
        role: 'secondary',
        pivot: [16.5, 8.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 15.2 9.4 L 19.2 5.4 L 20.8 7 L 16.8 11 Z' },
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
            d: 'M 4.5 14 A 7.5 7.5 0 0 1 19.5 14 V 19 A 1.5 1.5 0 0 1 18 20.5 H 6 A 1.5 1.5 0 0 1 4.5 19 Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 4.6, y1: 14.5, x2: 19.4, y2: 14.5 },
          { type: 'path', d: 'M 11.4 6.6 Q 13.4 10 13.4 14.5' },
          { type: 'path', d: 'M 10.4 20.5 V 17.5 A 1.6 1.6 0 0 1 13.6 17.5 V 20.5' },
        ],
      },
      {
        role: 'accent',
        pivot: [6, 5],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 5, cy: 5.2, r: 0.85, fillDot: true },
          { type: 'circle', cx: 8.2, cy: 3.6, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'nebula-star',
    name: 'Nebula Star',
    category: 'health-science',
    tags: ['galaxy', 'cosmos', 'supernova', 'space', 'celestial', 'radiant'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 4.4 14.2 C 3.2 10.2 6.6 5.2 12 4.5 C 16.2 4 19.2 6.5 19.6 9.8' },
          { type: 'path', d: 'M 19.6 9.8 C 20.8 13.8 17.4 18.8 12 19.5 C 7.8 20 4.8 17.5 4.4 14.2' },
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
            d: 'M 12 5.4 C 12.7 9.4 14.6 11.3 18.6 12 C 14.6 12.7 12.7 14.6 12 18.6 C 11.3 14.6 9.4 12.7 5.4 12 C 9.4 11.3 11.3 9.4 12 5.4 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 5.4, cy: 6, r: 0.9, fillDot: true },
          { type: 'circle', cx: 18.6, cy: 18, r: 0.9, fillDot: true },
          { type: 'circle', cx: 18.5, cy: 5.8, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'dropper-vial',
    name: 'Dropper Vial',
    category: 'health-science',
    tags: ['serum', 'tincture', 'bottle', 'elixir', 'essential-oil', 'medicine'],
    sound: 'lid-pop',
    preset: 'lid-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 10.2 6.8 V 4.8 A 1.8 1.8 0 0 1 13.8 4.8 V 6.8 Z' },
          { type: 'rect', x: 8.8, y: 6.8, width: 6.4, height: 2.4, rx: 1 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 15],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 8.8 9.2 H 15.2 L 17.2 11.8 A 1.5 1.5 0 0 1 17.5 12.7 V 18.5 A 2 2 0 0 1 15.5 20.5 H 8.5 A 2 2 0 0 1 6.5 18.5 V 12.7 A 1.5 1.5 0 0 1 6.8 11.8 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 15.6],
        cutout: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M 12 13 C 12 13 10.2 15.2 10.2 16.4 A 1.8 1.8 0 0 0 13.8 16.4 C 13.8 15.2 12 13 12 13 Z',
          },
        ],
      },
    ],
  },
  {
    id: 'mortar-pestle',
    name: 'Mortar & Pestle',
    category: 'health-science',
    tags: ['pharmacy', 'herbal', 'apothecary', 'grind', 'compound', 'medicine'],
    sound: 'wood-tap',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [15.8, 7.6],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M 12.2 10.5 L 16.6 4.4 A 1.7 1.7 0 0 1 19.4 6.4 L 15.6 10.5 Z' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 15.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M 4 10.5 H 20 A 1 1 0 0 1 20 12.5 H 19.2 C 18.8 16.2 16.2 18.2 14.5 18.5 L 15.2 20.5 H 8.8 L 9.5 18.5 C 7.8 18.2 5.2 16.2 4.8 12.5 H 4 A 1 1 0 0 1 4 10.5 Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [8.4, 7],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 7.4, cy: 7.6, r: 0.8, fillDot: true },
          { type: 'circle', cx: 9.6, cy: 6.1, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'heartbeat-monitor',
    name: 'Heartbeat Monitor',
    category: 'health-science',
    tags: ['ecg', 'vitals', 'icu', 'hospital', 'screen', 'telemetry'],
    sound: 'double-thump',
    preset: 'heartbeat-wave',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.5],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 17, x2: 12, y2: 19.8 },
          { type: 'line', x1: 8, y1: 19.8, x2: 16, y2: 19.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 10.75],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3, y: 4.5, width: 18, height: 12.5, rx: 2.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 11],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'polyline', points: '5.5,11 8.5,11 10,7.8 12,14 13.8,9.5 15.2,11 18.5,11' },
        ],
      },
      {
        role: 'detail',
        pivot: [17.8, 7.2],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 17.8, cy: 7.2, r: 0.8, fillDot: true },
        ],
      },
    ],
  },
];
