import type { IconDef } from '../../types';

export const WEATHER_NATURE_ICONS: IconDef[] = [
  {
    id: 'sun',
    name: 'Sun',
    category: 'weather-nature',
    tags: ['sun', 'sunny', 'day', 'light', 'bright', 'summer', 'warm'],
    sound: 'sparkle-chime',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 4.5 }],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 2.8, x2: 12, y2: 5 },
          { type: 'line', x1: 12, y1: 19, x2: 12, y2: 21.2 },
          { type: 'line', x1: 2.8, y1: 12, x2: 5, y2: 12 },
          { type: 'line', x1: 19, y1: 12, x2: 21.2, y2: 12 },
          { type: 'line', x1: 5.5, y1: 5.5, x2: 7.1, y2: 7.1 },
          { type: 'line', x1: 16.9, y1: 16.9, x2: 18.5, y2: 18.5 },
          { type: 'line', x1: 18.5, y1: 5.5, x2: 16.9, y2: 7.1 },
          { type: 'line', x1: 7.1, y1: 16.9, x2: 5.5, y2: 18.5 },
        ],
      },
    ],
  },
  {
    id: 'moon-crescent',
    name: 'Moon Crescent',
    category: 'weather-nature',
    tags: ['moon', 'night', 'sleep', 'dark', 'lunar', 'evening'],
    sound: 'sparkle-chime',
    preset: 'float-bob',
    layers: [
      {
        role: 'primary',
        pivot: [11.5, 12.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M19.4 14.7A7.4 7.4 0 0 1 9.3 4.6a7.8 7.8 0 1 0 10.1 10.1Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [17.5, 6.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M17.5 4.2 18.2 5.8 19.8 6.5 18.2 7.2 17.5 8.8 16.8 7.2 15.2 6.5 16.8 5.8Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [14.5, 4.2],
        fillable: false,
        shapes: [{ type: 'circle', cx: 14.3, cy: 4.1, r: 0.8, fillDot: true }],
      },
    ],
  },
  {
    id: 'sunrise',
    name: 'Sunrise',
    category: 'weather-nature',
    tags: ['sunrise', 'dawn', 'morning', 'horizon', 'sunset', 'daybreak'],
    sound: 'sparkle-chime',
    preset: 'peek-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 16.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6.8 16.5a5.2 5.2 0 0 1 10.4 0Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 5.5, x2: 12, y2: 8 },
          { type: 'line', x1: 5.6, y1: 9.2, x2: 7.4, y2: 10.8 },
          { type: 'line', x1: 18.4, y1: 9.2, x2: 16.6, y2: 10.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 18.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 3, y1: 16.5, x2: 21, y2: 16.5 },
          { type: 'line', x1: 6.5, y1: 19.5, x2: 17.5, y2: 19.5 },
        ],
      },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud',
    category: 'weather-nature',
    tags: ['cloud', 'sky', 'overcast', 'weather', 'fluffy', 'air'],
    sound: 'soft-thud',
    preset: 'float-bob',
    layers: [
      {
        role: 'secondary',
        pivot: [17, 8],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M14.2 8.2a2.6 2.6 0 0 1 5 .8 2 2 0 0 1-.2 4h-4.6',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [11.2, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6.8 18.5h10.4a3.6 3.6 0 0 0 .5-7.15A5.2 5.2 0 0 0 7.6 10.6a3.7 3.7 0 0 0-.8 7.9Z',
          },
        ],
      },
    ],
  },
  {
    id: 'cloud-rain',
    name: 'Cloud Rain',
    category: 'weather-nature',
    tags: ['rain', 'shower', 'drizzle', 'wet', 'storm', 'forecast'],
    sound: 'water-drop',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [12, 9.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6.8 14.2h10.6a3.3 3.3 0 0 0 .45-6.55A4.9 4.9 0 0 0 8.2 7.1a3.4 3.4 0 0 0-1.4 7.1Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 18],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 8.2, y1: 16.8, x2: 7, y2: 20.2 },
          { type: 'line', x1: 12.6, y1: 17.4, x2: 11.4, y2: 20.8 },
          { type: 'line', x1: 17, y1: 16.8, x2: 15.8, y2: 20.2 },
        ],
      },
    ],
  },
  {
    id: 'cloud-snow',
    name: 'Cloud Snow',
    category: 'weather-nature',
    tags: ['snow', 'winter', 'cold', 'flurry', 'frost', 'weather'],
    sound: 'sparkle-chime',
    preset: 'float-bob',
    layers: [
      {
        role: 'primary',
        pivot: [12, 9.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6.8 14.2h10.6a3.3 3.3 0 0 0 .45-6.55A4.9 4.9 0 0 0 8.2 7.1a3.4 3.4 0 0 0-1.4 7.1Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 18.2],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 7.8, cy: 17.6, r: 1, fillDot: true },
          { type: 'circle', cx: 16.2, cy: 17.6, r: 1, fillDot: true },
          { type: 'circle', cx: 12, cy: 20.2, r: 1, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 17.2],
        fillable: false,
        shapes: [
          { type: 'circle', cx: 12, cy: 16.8, r: 0.75, fillDot: true },
          { type: 'circle', cx: 8.8, cy: 20.5, r: 0.7, fillDot: true },
          { type: 'circle', cx: 15.2, cy: 20.5, r: 0.7, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'cloud-lightning',
    name: 'Cloud Lightning',
    category: 'weather-nature',
    tags: ['thunder', 'storm', 'lightning', 'tempest', 'bolt', 'weather'],
    sound: 'electric-zap',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [12, 9.2],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6.8 14.2h10.6a3.3 3.3 0 0 0 .45-6.55A4.9 4.9 0 0 0 8.2 7.1a3.4 3.4 0 0 0-1.4 7.1Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 16.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M12.8 12.2 8.8 17h3.1l-.9 4.2 4.4-5.4h-3.1l.5-3.6Z',
          },
        ],
      },
    ],
  },
  {
    id: 'lightning-bolt',
    name: 'Lightning Bolt',
    category: 'weather-nature',
    tags: ['lightning', 'electric', 'energy', 'power', 'flash', 'zap'],
    sound: 'electric-zap',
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
            d: 'M13.5 2.8 5.2 13.2h5.8l-1.3 8 9.1-10.8h-5.9l.6-7.6Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 18.8, y1: 4.8, x2: 20.4, y2: 3.6 },
          { type: 'line', x1: 4.2, y1: 19.6, x2: 5.8, y2: 18.4 },
        ],
      },
    ],
  },
  {
    id: 'rainbow',
    name: 'Rainbow',
    category: 'weather-nature',
    tags: ['rainbow', 'prism', 'colorful', 'arc', 'sky', 'hope'],
    sound: 'sparkle-chime',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [12, 17],
        fillable: false,
        glass: 'front',
        shapes: [{ type: 'path', d: 'M3.5 17a8.5 8.5 0 0 1 17 0' }],
      },
      {
        role: 'secondary',
        pivot: [12, 17],
        fillable: false,
        glass: 'back',
        shapes: [{ type: 'path', d: 'M6.5 17a5.5 5.5 0 0 1 11 0' }],
      },
      {
        role: 'accent',
        pivot: [12, 17],
        fillable: false,
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M9.5 17a2.5 2.5 0 0 1 5 0' }],
      },
      {
        role: 'detail',
        pivot: [12, 17.5],
        fillable: false,
        shapes: [
          { type: 'circle', cx: 3.5, cy: 18.8, r: 0.75, fillDot: true },
          { type: 'circle', cx: 20.5, cy: 18.8, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'wind-gust',
    name: 'Wind Gust',
    category: 'weather-nature',
    tags: ['wind', 'breeze', 'gust', 'air', 'blow', 'weather'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: false,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.2 12.2h14.6a2.6 2.6 0 1 0-2.5-3.3',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [10, 7.5],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.8 8.2h6.8a2.1 2.1 0 1 0-2-2.7',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 16.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M5.5 16h9.6a2.3 2.3 0 1 1-2.2 2.9',
          },
        ],
      },
    ],
  },
  {
    id: 'tornado',
    name: 'Tornado',
    category: 'weather-nature',
    tags: ['tornado', 'twister', 'cyclone', 'vortex', 'storm', 'whirlwind'],
    sound: 'whoosh-launch',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 7.5],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M4 5.5c2.2-1.4 13.8-1.4 16 0' },
          { type: 'path', d: 'M5.5 9.2c2.2-1.1 11.2-1.1 13.4 0' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12.5, 14],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M7.6 12.8c1.8-.9 7.8-.9 9.6 0' },
          { type: 'path', d: 'M9.6 16.3c1.4-.6 4.8-.6 6.2 0' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 19.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M10.8 19.5c1 .9 2.6.9 3.4-.1' },
          { type: 'circle', cx: 19.2, cy: 13.2, r: 0.7, fillDot: true },
          { type: 'circle', cx: 5.4, cy: 15.8, r: 0.7, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'umbrella',
    name: 'Umbrella',
    category: 'weather-nature',
    tags: ['umbrella', 'rain', 'shelter', 'parasol', 'protection', 'weather'],
    sound: 'water-drop',
    preset: 'shackle-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 2.8, x2: 12, y2: 4 },
          { type: 'path', d: 'M12 12v6.6a2.2 2.2 0 0 0 4.4 0' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 11],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.4 12.2a8.6 8.6 0 0 1 17.2 0c-1.4-.9-2.9-.9-4.3 0-1.4-.9-2.9-.9-4.3 0-1.4-.9-2.9-.9-4.3 0-1.4-.9-2.9-.9-4.3 0Z',
          },
        ],
      },
    ],
  },
  {
    id: 'droplet',
    name: 'Droplet',
    category: 'weather-nature',
    tags: ['droplet', 'water', 'rain', 'liquid', 'moisture', 'hydration'],
    sound: 'water-drop',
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
            d: 'M12 3.2S5.8 10 5.8 14.5a6.2 6.2 0 1 0 12.4 0C18.2 10 12 3.2 12 3.2Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [10.5, 15.5],
        fillable: false,
        cutout: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M8.8 14.6a3.2 3.2 0 0 0 2.6 3.1',
          },
        ],
      },
    ],
  },
  {
    id: 'ocean-waves',
    name: 'Ocean Waves',
    category: 'weather-nature',
    tags: ['ocean', 'waves', 'sea', 'water', 'surf', 'tide'],
    sound: 'water-drop',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [12, 10],
        fillable: false,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3 10.5c2.2 0 3.2-2.2 5.2-2.2s3 2.2 5.2 2.2 3.1-2.2 5.1-2.2c1 0 1.8.6 2.5 1.3',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 14.5],
        fillable: false,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3 14.8c2.2 0 3.2-2.2 5.2-2.2s3 2.2 5.2 2.2 3.1-2.2 5.1-2.2c1 0 1.8.6 2.5 1.3',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 18.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 18.8c2 0 3-1.8 4.8-1.8s2.8 1.8 4.8 1.8 2.8-1.8 4.8-1.8',
          },
          { type: 'circle', cx: 16.5, cy: 5.8, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'snowflake',
    name: 'Snowflake',
    category: 'weather-nature',
    tags: ['snowflake', 'winter', 'ice', 'freeze', 'cold', 'crystal'],
    sound: 'sparkle-chime',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 12, y1: 3, x2: 12, y2: 21 },
          { type: 'line', x1: 4.2, y1: 7.5, x2: 19.8, y2: 16.5 },
          { type: 'line', x1: 19.8, y1: 7.5, x2: 4.2, y2: 16.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'polyline', points: '9.8,4.8 12,7 14.2,4.8' },
          { type: 'polyline', points: '9.8,19.2 12,17 14.2,19.2' },
          { type: 'polyline', points: '5,10.4 7.7,9.5 6.8,6.8' },
          { type: 'polyline', points: '17.2,17.2 16.3,14.5 19,13.6' },
          { type: 'polyline', points: '17.2,6.8 16.3,9.5 19,10.4' },
          { type: 'polyline', points: '5,13.6 7.7,14.5 6.8,17.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 2 }],
      },
    ],
  },
  {
    id: 'flame',
    name: 'Flame',
    category: 'weather-nature',
    tags: ['flame', 'fire', 'heat', 'burn', 'hot', 'energy', 'spark'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'primary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12.2 2.8c3.6 3.5 6.2 7 6.2 11a6.4 6.4 0 1 1-12.8 0c0-2.6 1.2-4.9 2.8-6.9.4 1.6 1.2 2.4 2 2.6-.5-2.5.3-4.9 1.8-6.7Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 18],
        fillable: true,
        cutout: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 12.2c1.7 1.6 2.6 3.1 2.6 4.6a2.6 2.6 0 1 1-5.2 0c0-1.5.9-3 2.6-4.6Z',
          },
        ],
      },
    ],
  },
  {
    id: 'campfire',
    name: 'Campfire',
    category: 'weather-nature',
    tags: ['campfire', 'bonfire', 'camping', 'outdoors', 'wood', 'fire'],
    sound: 'wood-tap',
    preset: 'launch-flame',
    layers: [
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.8c2.8 2.6 4.6 5.2 4.6 8.1a4.6 4.6 0 1 1-9.2 0c0-1.9.9-3.6 2.2-5 .3 1.1.9 1.7 1.5 1.8-.3-1.8.1-3.5.9-4.9Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 18.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 4.2, y1: 20.5, x2: 19.8, y2: 16.8 },
          { type: 'line', x1: 4.2, y1: 16.8, x2: 19.8, y2: 20.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 6],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 7.5, cy: 5.5, r: 0.75, fillDot: true },
          { type: 'circle', cx: 16.8, cy: 4.8, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'thermometer',
    name: 'Thermometer',
    category: 'weather-nature',
    tags: ['thermometer', 'temperature', 'heat', 'cold', 'climate', 'weather'],
    sound: 'bubble-pop',
    preset: 'heartbeat-wave',
    layers: [
      {
        role: 'primary',
        pivot: [11, 16.8],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M13.5 13.6V5.5a2.5 2.5 0 0 0-5 0v8.1a4.2 4.2 0 1 0 5 0Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [11, 16.8],
        fillable: true,
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 11, y1: 9.2, x2: 11, y2: 16.8 },
          { type: 'circle', cx: 11, cy: 16.8, r: 1.8, fillDot: true },
        ],
      },
      {
        role: 'secondary',
        pivot: [17, 9],
        fillable: false,
        shapes: [
          { type: 'line', x1: 16.2, y1: 6.5, x2: 18.8, y2: 6.5 },
          { type: 'line', x1: 16.2, y1: 9.5, x2: 18.2, y2: 9.5 },
          { type: 'line', x1: 16.2, y1: 12.5, x2: 18.8, y2: 12.5 },
        ],
      },
    ],
  },
  {
    id: 'leaf',
    name: 'Leaf',
    category: 'weather-nature',
    tags: ['leaf', 'plant', 'eco', 'green', 'nature', 'organic', 'botanical'],
    sound: 'paper-rustle',
    preset: 'swing-lag',
    layers: [
      {
        role: 'primary',
        pivot: [6.5, 17.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M19.5 4.5C12.8 4.4 6.6 7.5 5.4 13.8c-.4 1.8 0 3.3.9 4.3 1 .9 2.5 1.3 4.3.9 6.3-1.2 9.4-7.4 8.9-14.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [6.5, 17.5],
        fillable: false,
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M4.2 19.8C8 15.8 11.4 12.6 15.2 9.4' },
          { type: 'path', d: 'M9.5 14.5h3.2' },
          { type: 'path', d: 'M12.2 11.8V8.8' },
        ],
      },
    ],
  },
  {
    id: 'sprout',
    name: 'Sprout',
    category: 'weather-nature',
    tags: ['sprout', 'seedling', 'grow', 'spring', 'garden', 'plant'],
    sound: 'spring-boing',
    preset: 'peek-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 19.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M12 20V11.2' },
          { type: 'path', d: 'M6.5 20.4c1.6-1 3.5-1.4 5.5-1.4s3.9.4 5.5 1.4' },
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
            d: 'M12 12.2c0-4.4 3.1-7.2 7.2-7.2 0 4.1-2.8 7.2-7.2 7.2Z',
          },
          {
            type: 'path',
            d: 'M12 13.8c0-3.8-2.6-6.2-6.2-6.2 0 3.6 2.4 6.2 6.2 6.2Z',
          },
        ],
      },
    ],
  },
  {
    id: 'pine-tree',
    name: 'Pine Tree',
    category: 'weather-nature',
    tags: ['pine', 'evergreen', 'forest', 'conifer', 'tree', 'woods'],
    sound: 'wood-tap',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 19.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 10.5, y: 17, width: 3, height: 4, rx: 0.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 17],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.2 6.5 10.4h2.5L5.2 17h13.6L15 10.4h2.5L12 3.2Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 8.5],
        fillable: false,
        cutout: true,
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M10 10.4h4' }],
      },
    ],
  },
  {
    id: 'deciduous-tree',
    name: 'Deciduous Tree',
    category: 'weather-nature',
    tags: ['tree', 'oak', 'park', 'forest', 'canopy', 'nature'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 20.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 13.5, x2: 12, y2: 21 },
          { type: 'line', x1: 12, y1: 17.2, x2: 14.5, y2: 15.2 },
          { type: 'line', x1: 9, y1: 21, x2: 15, y2: 21 },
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
            d: 'M12 3.4a4.5 4.5 0 0 0-4.3 3.2A4 4 0 0 0 4.5 10.6a4.1 4.1 0 0 0 4.1 4.1h6.8a4.1 4.1 0 0 0 4.1-4.1 4 4 0 0 0-3.2-4A4.5 4.5 0 0 0 12 3.4Z',
          },
        ],
      },
    ],
  },
  {
    id: 'flower-blossom',
    name: 'Flower Blossom',
    category: 'weather-nature',
    tags: ['flower', 'blossom', 'petal', 'bloom', 'spring', 'botanical'],
    sound: 'sparkle-chime',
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
            d: 'M12 3.4c2.1 0 3.4 1.6 3.1 3.6 2-.6 4 .6 4.4 2.6.4 2-1 3.7-2.9 4.1 1.4 1.5 1.1 3.8-.6 4.9-1.7 1.1-3.8.4-4-1.5-.2 1.9-2.3 2.6-4 1.5-1.7-1.1-2-3.4-.6-4.9-1.9-.4-3.3-2.1-2.9-4.1.4-2 2.4-3.2 4.4-2.6C8.6 5 9.9 3.4 12 3.4Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        cutout: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 2.8 }],
      },
    ],
  },
  {
    id: 'cactus',
    name: 'Cactus',
    category: 'weather-nature',
    tags: ['cactus', 'desert', 'succulent', 'plant', 'dry', 'saguaro'],
    sound: 'spring-boing',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 20],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M9.8 20.5V14H7.4a2.8 2.8 0 0 1-2.8-2.8V8.8a1.4 1.4 0 0 1 2.8 0v2.4h2.4V6.2a2.2 2.2 0 1 1 4.4 0v6.6h2.4V9.8a1.4 1.4 0 0 1 2.8 0v3a2.8 2.8 0 0 1-2.8 2.8h-2.4v4.9H9.8Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 20.5],
        fillable: false,
        glass: 'back',
        shapes: [{ type: 'line', x1: 6, y1: 20.5, x2: 18, y2: 20.5 }],
      },
      {
        role: 'accent',
        pivot: [12, 3.6],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 12, cy: 3.4, r: 1.1, fillDot: true }],
      },
    ],
  },
  {
    id: 'mushroom',
    name: 'Mushroom',
    category: 'weather-nature',
    tags: ['mushroom', 'fungi', 'toadstool', 'forest', 'woodland', 'nature'],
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
            d: 'M9.2 14.5h5.6v4.1a2 2 0 0 1-2 2h-1.6a2 2 0 0 1-2-2v-4.1Z',
          },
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
            d: 'M4 13.2C4 7.9 7.6 4.2 12 4.2s8 3.7 8 9a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 13.2Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 9.5],
        fillable: false,
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 9, cy: 9.8, r: 1.1, fillDot: true },
          { type: 'circle', cx: 14.8, cy: 8.6, r: 1.2, fillDot: true },
          { type: 'circle', cx: 13.6, cy: 12.2, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'mountain-peak',
    name: 'Mountain Peak',
    category: 'weather-nature',
    tags: ['mountain', 'peak', 'summit', 'alps', 'hiking', 'landscape'],
    sound: 'soft-thud',
    preset: 'peek-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [16.5, 19.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12.5 19.5 16.5 10.2a.8.8 0 0 1 1.4 0l3.6 9.3h-9Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [10, 19.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3 19.5 9.3 5.8a.9.9 0 0 1 1.6 0l6.3 13.7H3Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [10.1, 10],
        fillable: false,
        cutout: true,
        glass: 'accent',
        shapes: [{ type: 'polyline', points: '7.4,10.6 9.1,11.8 10.6,10.3 12.8,11.6' }],
      },
    ],
  },
  {
    id: 'volcano',
    name: 'Volcano',
    category: 'weather-nature',
    tags: ['volcano', 'lava', 'eruption', 'magma', 'mountain', 'fire'],
    sound: 'double-thump',
    preset: 'launch-flame',
    layers: [
      {
        role: 'primary',
        pivot: [12, 19.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.5 20.2 8.8 10.8h6.4l5.3 9.4H3.5Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 13],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'path', d: 'M10 10.8c.2 1.8 1 2.4 1.8 1.4.8 1.2 1.8 1 2.2-1.4' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 8],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M10.2 8.2a2.4 2.4 0 0 1 3.6-3.1 2.3 2.3 0 0 1 3.4 2.7',
          },
          { type: 'circle', cx: 7.4, cy: 6.8, r: 0.9, fillDot: true },
          { type: 'circle', cx: 16.8, cy: 4.5, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'palm-island',
    name: 'Palm Island',
    category: 'weather-nature',
    tags: ['palm', 'island', 'tropical', 'beach', 'vacation', 'summer'],
    sound: 'paper-rustle',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 19.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 20a8.5 8.5 0 0 1 15 0H4.5Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [11.5, 17.5],
        fillable: false,
        shapes: [{ type: 'path', d: 'M11.6 17.2c-.8-3-.3-6 1-8.4' }],
      },
      {
        role: 'primary',
        pivot: [12.6, 8.8],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M12.6 8.8C10 6.5 6.8 6.8 4.8 9.2' },
          { type: 'path', d: 'M12.6 8.8C10.8 5.2 8 4 5.5 4.8' },
          { type: 'path', d: 'M12.6 8.8c2.4-2.4 5.6-2.4 7.6-.2' },
          { type: 'path', d: 'M12.6 8.8c2.2 0 4.5 1.2 5.8 3.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [18.5, 5],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 18.6, cy: 5, r: 1.5 }],
      },
    ],
  },
  {
    id: 'feather',
    name: 'Feather',
    category: 'weather-nature',
    tags: ['feather', 'quill', 'light', 'soft', 'bird', 'write'],
    sound: 'paper-rustle',
    preset: 'float-bob',
    layers: [
      {
        role: 'primary',
        pivot: [6, 18],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M19.8 4.2c-4.6-.2-9.5 2.4-12 7.4-.9 1.8-1.3 3.6-1.3 5.2 1.8 0 3.7-.4 5.5-1.3 5-2.5 7.7-6.9 7.8-11.3Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [6, 18],
        fillable: false,
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M4 20c3.6-4.2 7.8-8.2 12.5-11.8' },
          { type: 'line', x1: 11.2, y1: 12.8, x2: 14.5, y2: 12.8 },
        ],
      },
    ],
  },
  {
    id: 'paw-print',
    name: 'Paw Print',
    category: 'weather-nature',
    tags: ['paw', 'pet', 'dog', 'cat', 'animal', 'wildlife', 'track'],
    sound: 'soft-thud',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [12, 16],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 12.4c-2.5 0-5.2 2.4-5.2 4.8 0 1.6 1.3 2.7 2.8 2.4 1.1-.2 1.7-.5 2.4-.5s1.3.3 2.4.5c1.5.3 2.8-.8 2.8-2.4 0-2.4-2.7-4.8-5.2-4.8Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 9],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'ellipse', cx: 6.2, cy: 10.6, rx: 1.7, ry: 2.2 },
          { type: 'ellipse', cx: 9.8, cy: 6.8, rx: 1.7, ry: 2.3 },
          { type: 'ellipse', cx: 14.2, cy: 6.8, rx: 1.7, ry: 2.3 },
          { type: 'ellipse', cx: 17.8, cy: 10.6, rx: 1.7, ry: 2.2 },
        ],
      },
    ],
  },
  {
    id: 'butterfly',
    name: 'Butterfly',
    category: 'weather-nature',
    tags: ['butterfly', 'insect', 'wings', 'spring', 'nature', 'flutter'],
    sound: 'paper-rustle',
    preset: 'snip-clamp',
    layers: [
      {
        role: 'primary',
        pivot: [11.5, 12.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M11 11.8C9.2 7.2 5.2 5 3.8 7.5c-1.2 2.2.3 5 2.6 5.6-1.8 1-2.2 3.8-.5 5.2 1.8 1.4 4.3-.4 5.1-3.2',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12.5, 12.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M13 11.8c1.8-4.6 5.8-6.8 7.2-4.3 1.2 2.2-.3 5-2.6 5.6 1.8 1 2.2 3.8.5 5.2-1.8 1.4-4.3-.4-5.1-3.2',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 8.5, x2: 12, y2: 17.5 },
          { type: 'path', d: 'M12 8.5c-.5-1.6-1.4-2.6-2.4-3' },
          { type: 'path', d: 'M12 8.5c.5-1.6 1.4-2.6 2.4-3' },
        ],
      },
    ],
  },
  {
    id: 'honey-bee',
    name: 'Honey Bee',
    category: 'weather-nature',
    tags: ['bee', 'honey', 'insect', 'buzz', 'pollinate', 'nature'],
    sound: 'spring-boing',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 9.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'ellipse', cx: 9.6, cy: 7.4, rx: 2.6, ry: 3.1 },
          { type: 'ellipse', cx: 14.4, cy: 7.4, rx: 2.6, ry: 3.1 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'ellipse', cx: 12, cy: 14.5, rx: 5.8, ry: 4.1 }],
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'line', x1: 10.4, y1: 10.8, x2: 10.4, y2: 18.2 },
          { type: 'line', x1: 13.8, y1: 10.9, x2: 13.8, y2: 18.1 },
        ],
      },
      {
        role: 'accent',
        pivot: [18.5, 14.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 17.8, y1: 14.5, x2: 20, y2: 14.5 },
          { type: 'path', d: 'M6.8 12.2 5 10.2' },
        ],
      },
    ],
  },
  {
    id: 'fish',
    name: 'Fish',
    category: 'weather-nature',
    tags: ['fish', 'ocean', 'aquarium', 'marine', 'swim', 'sea'],
    sound: 'water-drop',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [16.2, 12.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M15.8 12.5 20.5 8.5v8l-4.7-4Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [10.5, 12.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.5 12.5c2.2-3.6 5.6-5.2 8.8-5.2 2.4 0 4.2 1.8 4.2 5.2s-1.8 5.2-4.2 5.2c-3.2 0-6.6-1.6-8.8-5.2Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [8.2, 11.8],
        fillable: false,
        cutout: true,
        shapes: [{ type: 'circle', cx: 8.2, cy: 11.8, r: 0.95, fillDot: true }],
      },
      {
        role: 'accent',
        pivot: [5.5, 6.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 5.4, cy: 7.4, r: 0.75, fillDot: true },
          { type: 'circle', cx: 7.2, cy: 5.2, r: 0.65, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'bird-song',
    name: 'Bird Song',
    category: 'weather-nature',
    tags: ['bird', 'songbird', 'chirp', 'tweet', 'sing', 'nature'],
    sound: 'music-note',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [10.5, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4 17.5c2.4-1.5 3.6-4.2 4.6-7a4.2 4.2 0 0 1 7.6-.8l2.2.8-2 1.5c-.4 4.2-3.6 6.8-8.2 6.8-1.6 0-3-.4-4.2-1.3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'circle', cx: 13.4, cy: 10.2, r: 0.85, fillDot: true },
          { type: 'path', d: 'M8.5 14.5c2 .4 3.8-.5 4.6-2' },
        ],
      },
      {
        role: 'accent',
        pivot: [19.2, 6.2],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M18.4 8.2V4.5l2.4-.7' },
          { type: 'circle', cx: 17.6, cy: 8.2, r: 0.9, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'ladybug',
    name: 'Ladybug',
    category: 'weather-nature',
    tags: ['ladybug', 'beetle', 'bug', 'luck', 'garden', 'insect'],
    sound: 'wood-tap',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M8.8 8.2a3.2 3.2 0 0 1 6.4 0Z',
          },
          { type: 'path', d: 'M10.2 5.4 8.8 3.6' },
          { type: 'path', d: 'M13.8 5.4 15.2 3.6' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6.2 13.2a5.8 6.4 0 0 1 11.6 0v1.6a5.8 5.8 0 0 1-11.6 0v-1.6Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14.2],
        fillable: false,
        cutout: true,
        shapes: [
          { type: 'line', x1: 12, y1: 8.2, x2: 12, y2: 20.2 },
          { type: 'circle', cx: 9.2, cy: 12.2, r: 0.9, fillDot: true },
          { type: 'circle', cx: 14.8, cy: 12.2, r: 0.9, fillDot: true },
          { type: 'circle', cx: 9.4, cy: 16, r: 0.9, fillDot: true },
          { type: 'circle', cx: 14.6, cy: 16, r: 0.9, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14],
        fillable: false,
        shapes: [
          { type: 'line', x1: 4.2, y1: 11.8, x2: 6.2, y2: 12.4 },
          { type: 'line', x1: 19.8, y1: 11.8, x2: 17.8, y2: 12.4 },
          { type: 'line', x1: 4.2, y1: 16.4, x2: 6.4, y2: 15.8 },
          { type: 'line', x1: 19.8, y1: 16.4, x2: 17.6, y2: 15.8 },
        ],
      },
    ],
  },
  {
    id: 'acorn',
    name: 'Acorn',
    category: 'weather-nature',
    tags: ['acorn', 'oak', 'autumn', 'fall', 'nut', 'forest'],
    sound: 'wood-tap',
    preset: 'lid-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 15],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6.8 11.2h10.4v2.6c0 3.4-2.2 6.2-5.2 7.2-3-1-5.2-3.8-5.2-7.2v-2.6Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 9.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5.2 10.6c0-3.2 3-5.4 6.8-5.4s6.8 2.2 6.8 5.4a1.2 1.2 0 0 1-1.2 1.2H6.4a1.2 1.2 0 0 1-1.2-1.2Z',
          },
          { type: 'path', d: 'M12 5.2c0-1.2.6-2 1.8-2.4' },
        ],
      },
      {
        role: 'detail',
        pivot: [9.5, 14.5],
        fillable: false,
        cutout: true,
        shapes: [{ type: 'path', d: 'M9.2 13.8c.2 1.6.9 2.9 1.8 3.6' }],
      },
    ],
  },
];
