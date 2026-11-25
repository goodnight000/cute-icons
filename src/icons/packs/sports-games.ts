import type { IconDef } from '../../types';

export const SPORTS_GAMES_ICONS: IconDef[] = [
  {
    id: 'basketball',
    name: 'Basketball',
    category: 'sports-games',
    tags: ['basketball', 'hoops', 'nba', 'ball', 'court', 'sport'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 9 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 3.2, y1: 12, x2: 20.8, y2: 12 },
          { type: 'line', x1: 12, y1: 3.2, x2: 12, y2: 20.8 },
          { type: 'path', d: 'M6.2 5.2C8.8 8.2 8.8 15.8 6.2 18.8' },
          { type: 'path', d: 'M17.8 5.2C15.2 8.2 15.2 15.8 17.8 18.8' }
        ]
      }
    ]
  },
  {
    id: 'american-football',
    name: 'American Football',
    category: 'sports-games',
    tags: ['football', 'nfl', 'gridiron', 'pigskin', 'sport', 'touchdown'],
    sound: 'soft-thud',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M5.2 18.8C2.8 13.8 5.2 6.8 11.2 4.6C14.2 3.5 17 3.8 18.8 5.2C21.2 10.2 18.8 17.2 12.8 19.4C9.8 20.5 7 20.2 5.2 18.8Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.2, y1: 14.8, x2: 14.8, y2: 9.2 },
          { type: 'line', x1: 10.4, y1: 11.8, x2: 12.2, y2: 13.6 },
          { type: 'line', x1: 11.8, y1: 10.4, x2: 13.6, y2: 12.2 },
          { type: 'path', d: 'M5.8 12.6C7.6 14.8 9.2 16.4 11.4 18.2' },
          { type: 'path', d: 'M12.6 5.8C14.8 7.6 16.4 9.2 18.2 11.4' }
        ]
      }
    ]
  },
  {
    id: 'soccer-ball',
    name: 'Soccer Ball',
    category: 'sports-games',
    tags: ['soccer', 'football', 'fifa', 'goal', 'pitch', 'ball'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 9 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        fillable: false,
        shapes: [
          { type: 'polygon', points: '12,8.4 15.4,10.9 14.1,14.9 9.9,14.9 8.6,10.9' },
          { type: 'line', x1: 12, y1: 8.4, x2: 12, y2: 3.4 },
          { type: 'line', x1: 15.4, y1: 10.9, x2: 20.2, y2: 9.4 },
          { type: 'line', x1: 14.1, y1: 14.9, x2: 17.2, y2: 19.1 },
          { type: 'line', x1: 9.9, y1: 14.9, x2: 6.8, y2: 19.1 },
          { type: 'line', x1: 8.6, y1: 10.9, x2: 3.8, y2: 9.4 }
        ]
      }
    ]
  },
  {
    id: 'baseball',
    name: 'Baseball',
    category: 'sports-games',
    tags: ['baseball', 'pitch', 'mlb', 'softball', 'ball', 'sport'],
    sound: 'wood-tap',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 9 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M6.8 5.2C9.5 8.5 9.5 15.5 6.8 18.8' },
          { type: 'path', d: 'M17.2 5.2C14.5 8.5 14.5 15.5 17.2 18.8' },
          { type: 'line', x1: 7.4, y1: 9.5, x2: 9.2, y2: 9.1 },
          { type: 'line', x1: 7.4, y1: 14.5, x2: 9.2, y2: 14.9 },
          { type: 'line', x1: 16.6, y1: 9.5, x2: 14.8, y2: 9.1 },
          { type: 'line', x1: 16.6, y1: 14.5, x2: 14.8, y2: 14.9 }
        ]
      }
    ]
  },
  {
    id: 'tennis-ball',
    name: 'Tennis Ball',
    category: 'sports-games',
    tags: ['tennis', 'court', 'racket', 'ball', 'bounce', 'sport'],
    sound: 'spring-boing',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 11.5, r: 8.4 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 11.5],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M4.4 8.2C8.4 8.8 10.6 12.2 9.4 19.2' },
          { type: 'path', d: 'M19.6 14.8C15.6 14.2 13.4 10.8 14.6 3.8' }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 21],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 8.5, y1: 21.2, x2: 15.5, y2: 21.2 }
        ]
      }
    ]
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    category: 'sports-games',
    tags: ['volleyball', 'beach', 'spike', 'net', 'ball', 'sport'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 9 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M12 12C11.4 8.2 13.2 5.2 16.5 4.2' },
          { type: 'path', d: 'M12 12C15.6 12.6 17.8 15.2 17.4 18.8' },
          { type: 'path', d: 'M12 12C8.6 14.4 6.2 14.2 3.8 11.2' },
          { type: 'path', d: 'M7.5 4.6C9.5 6.8 9.2 10.2 7.5 12.4' },
          { type: 'path', d: 'M14.5 14.2C12.5 16.4 10.2 18.2 7.8 19.6' }
        ]
      }
    ]
  },
  {
    id: 'bowling-ball',
    name: 'Bowling Ball',
    category: 'sports-games',
    tags: ['bowling', 'strike', 'alley', 'lanes', 'ball', 'game'],
    sound: 'soft-thud',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 9 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 10.2, cy: 8.6, r: 1.05, fillDot: true },
          { type: 'circle', cx: 13.8, cy: 8.6, r: 1.05, fillDot: true },
          { type: 'circle', cx: 12, cy: 11.8, r: 1.05, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'golf-flag',
    name: 'Golf Flag',
    category: 'sports-games',
    tags: ['golf', 'hole', 'green', 'flag', 'course', 'putt'],
    sound: 'whoosh-launch',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 19.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'ellipse', cx: 11, cy: 19.2, rx: 6.5, ry: 2 }
        ]
      },
      {
        role: 'primary',
        pivot: [9.2, 18.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 9.2, y1: 18.8, x2: 9.2, y2: 3.5 },
          { type: 'path', d: 'M9.2 4.2L17.8 7.2C18.4 7.4 18.4 8.2 17.8 8.4L9.2 11.4V4.2Z' }
        ]
      },
      {
        role: 'accent',
        pivot: [18.2, 16.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 18.2, cy: 16.5, r: 1.8 }
        ]
      }
    ]
  },
  {
    id: 'ping-pong',
    name: 'Ping Pong',
    category: 'sports-games',
    tags: ['ping pong', 'table tennis', 'paddle', 'racket', 'game', 'sport'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [14.5, 16.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M14.2 15.2L18.8 19.8C19.6 20.6 20.8 19.4 20 18.6L15.4 14C16.8 11.4 16.2 7.8 13.8 5.6C11.2 3.2 7.2 3.4 4.8 6C2.4 8.6 2.6 12.6 5.2 15C7.6 17.2 11.4 17.2 14.2 15.2Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [14.5, 16.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 11.6, y1: 15.2, x2: 15.2, y2: 11.6 }
        ]
      },
      {
        role: 'secondary',
        pivot: [18.5, 6.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 18.5, cy: 6.5, r: 2.3 }
        ]
      }
    ]
  },
  {
    id: 'shuttlecock',
    name: 'Shuttlecock',
    category: 'sports-games',
    tags: ['badminton', 'shuttlecock', 'birdie', 'racket', 'feather', 'sport'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M5.2 4.8C5.8 3.8 7 3.8 7.8 4.4L9.2 5.4L11 4C11.6 3.5 12.4 3.5 13 4L14.8 5.4L16.2 4.4C17 3.8 18.2 3.8 18.8 4.8L15.4 15.5H8.6L5.2 4.8Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12, y1: 5.2, x2: 12, y2: 14.8 },
          { type: 'line', x1: 7.8, y1: 12.5, x2: 16.2, y2: 12.5 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 18],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M8.8 15.5H15.2V17.4C15.2 19.2 13.8 20.6 12 20.6C10.2 20.6 8.8 19.2 8.8 17.4V15.5Z' }
        ]
      }
    ]
  },
  {
    id: 'boxing-glove',
    name: 'Boxing Glove',
    category: 'sports-games',
    tags: ['boxing', 'glove', 'fight', 'punch', 'mma', 'fitness'],
    sound: 'soft-thud',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M5 10.5C5 6.4 7.8 3.6 12.2 3.6C16.6 3.6 19.5 6.4 19.5 10.4C19.5 13.2 18.2 15.2 16.5 16.2H7.5C6.2 15.4 5.2 14.2 4.4 12.8C3.8 11.8 4.2 10.5 5 10.5Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 11.5],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M8.2 11.8C8.2 9.8 9.8 8.8 11.8 9.4' }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 7.4, y: 16.2, width: 9.2, height: 4.3, rx: 1.4 }
        ]
      }
    ]
  },
  {
    id: 'dumbbell',
    name: 'Dumbbell',
    category: 'sports-games',
    tags: ['dumbbell', 'weights', 'gym', 'fitness', 'workout', 'strength'],
    sound: 'metal-clink',
    preset: 'double-thump',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 8.5, y1: 12, x2: 15.5, y2: 12 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 5.5, y: 6.2, width: 3.2, height: 11.6, rx: 1.4 },
          { type: 'rect', x: 15.3, y: 6.2, width: 3.2, height: 11.6, rx: 1.4 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 3, y: 8.2, width: 2.5, height: 7.6, rx: 1.1 },
          { type: 'rect', x: 18.5, y: 8.2, width: 2.5, height: 7.6, rx: 1.1 }
        ]
      }
    ]
  },
  {
    id: 'kettlebell',
    name: 'Kettlebell',
    category: 'sports-games',
    tags: ['kettlebell', 'gym', 'workout', 'weights', 'swing', 'fitness'],
    sound: 'soft-thud',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 7.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M8.5 10.2V7.2C8.5 5 10 3.6 12 3.6C14 3.6 15.5 5 15.5 7.2V10.2' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 15],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M7.8 9.8H16.2C18.4 11.4 19.6 13.8 19.2 16.4C18.8 19 16.6 20.6 14 20.6H10C7.4 20.6 5.2 19 4.8 16.4C4.4 13.8 5.6 11.4 7.8 9.8Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.2],
        cutout: true,
        fillable: false,
        shapes: [
          { type: 'circle', cx: 12, cy: 15.4, r: 2.2 }
        ]
      }
    ]
  },
  {
    id: 'barbell',
    name: 'Barbell',
    category: 'sports-games',
    tags: ['barbell', 'olympic', 'lifting', 'gym', 'crossfit', 'weights'],
    sound: 'metal-clink',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 2.5, y1: 12, x2: 21.5, y2: 12 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 5.2, y: 5.5, width: 2.6, height: 13, rx: 1.2 },
          { type: 'rect', x: 16.2, y: 5.5, width: 2.6, height: 13, rx: 1.2 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 3, y: 7.8, width: 2.1, height: 8.4, rx: 1 },
          { type: 'rect', x: 18.9, y: 7.8, width: 2.1, height: 8.4, rx: 1 }
        ]
      }
    ]
  },
  {
    id: 'jump-rope',
    name: 'Jump Rope',
    category: 'sports-games',
    tags: ['jump rope', 'skipping', 'cardio', 'workout', 'fitness', 'gym'],
    sound: 'whoosh-launch',
    preset: 'swing-lag',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M6.5 14V9.5C6.5 5.8 9 3.6 12 3.6C15 3.6 17.5 5.8 17.5 9.5V14' }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 17],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 4.8, y: 14, width: 3.4, height: 6.6, rx: 1.6 },
          { type: 'rect', x: 15.8, y: 14, width: 3.4, height: 6.6, rx: 1.6 }
        ]
      }
    ]
  },
  {
    id: 'snowboard',
    name: 'Snowboard',
    category: 'sports-games',
    tags: ['snowboard', 'winter', 'ski', 'mountain', 'alpine', 'sport'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M15.4 4.4C16.8 3 19.2 3 20.6 4.4C22 5.8 22 8.2 20.6 9.6L9.6 20.6C8.2 22 5.8 22 4.4 20.6C3 19.2 3 16.8 4.4 15.4L15.4 4.4Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 13.2, y1: 8.4, x2: 15.6, y2: 10.8 },
          { type: 'line', x1: 8.4, y1: 13.2, x2: 10.8, y2: 15.6 }
        ]
      }
    ]
  },
  {
    id: 'ski-goggles',
    name: 'Ski Goggles',
    category: 'sports-games',
    tags: ['ski', 'goggles', 'snow', 'winter', 'visor', 'mountain'],
    sound: 'shutter-click',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 2.5, y1: 11.5, x2: 4.2, y2: 11.5 },
          { type: 'line', x1: 19.8, y1: 11.5, x2: 21.5, y2: 11.5 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M4 10.2C4 8.2 5.6 7 7.6 7H16.4C18.4 7 20 8.2 20 10.2V13.8C20 15.8 18.4 17.2 16.4 17.2C14.8 17.2 13.8 16.2 13 15.2C12.5 14.6 11.5 14.6 11 15.2C10.2 16.2 9.2 17.2 7.6 17.2C5.6 17.2 4 15.8 4 13.8V10.2Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.4, y1: 13.2, x2: 10.2, y2: 9.8 },
          { type: 'line', x1: 11.4, y1: 12.4, x2: 13.4, y2: 10 }
        ]
      }
    ]
  },
  {
    id: 'coach-whistle',
    name: 'Coach Whistle',
    category: 'sports-games',
    tags: ['whistle', 'referee', 'coach', 'foul', 'match', 'sport'],
    sound: 'brass-chime',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [11, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M11 8.5H20.2C20.8 8.5 21.2 9 21.2 9.6V11.8C21.2 12.4 20.8 12.9 20.2 13L16.4 13.8C16.2 17.2 13.4 19.8 10 19.8C6.4 19.8 3.6 17 3.6 13.6C3.6 10.5 6.8 8.5 11 8.5Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [10, 14.2],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 10, cy: 14.2, r: 2, fillDot: true }
        ]
      },
      {
        role: 'accent',
        pivot: [15.5, 5.5],
        fillable: false,
        shapes: [
          { type: 'line', x1: 14, y1: 6, x2: 14, y2: 3.6 },
          { type: 'line', x1: 17.5, y1: 6.4, x2: 19.2, y2: 4.4 }
        ]
      }
    ]
  },
  {
    id: 'stopwatch',
    name: 'Stopwatch',
    category: 'sports-games',
    tags: ['stopwatch', 'timer', 'race', 'lap', 'speed', 'track'],
    sound: 'tick-mech',
    preset: 'tick-tock',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 4.8],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 9.8, y1: 3.4, x2: 14.2, y2: 3.4 },
          { type: 'line', x1: 12, y1: 3.4, x2: 12, y2: 5.8 },
          { type: 'line', x1: 17.6, y1: 7.4, x2: 19.2, y2: 5.8 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 13.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 13.5, r: 7.5 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 13.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12, y1: 13.5, x2: 15.6, y2: 10.2 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 13.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 13.5, r: 1, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'scoreboard',
    name: 'Scoreboard',
    category: 'sports-games',
    tags: ['scoreboard', 'score', 'match', 'stadium', 'points', 'game'],
    sound: 'tick-mech',
    preset: 'flip-turn',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5.2],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 7.5, y: 4, width: 9, height: 3, rx: 1.2 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 13.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3.2, y: 7, width: 17.6, height: 12.8, rx: 2.2 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 13.5],
        cutout: true,
        fillable: false,
        shapes: [
          { type: 'line', x1: 12, y1: 7.4, x2: 12, y2: 19.4 },
          { type: 'rect', x: 5.8, y: 10.4, width: 3.8, height: 6, rx: 0.9 },
          { type: 'rect', x: 14.4, y: 10.4, width: 3.8, height: 6, rx: 0.9 }
        ]
      }
    ]
  },
  {
    id: 'dice-cube',
    name: 'Dice Cube',
    category: 'sports-games',
    tags: ['dice', 'die', 'board game', 'roll', 'luck', 'tabletop'],
    sound: 'wood-tap',
    preset: 'flip-turn',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3.8, y: 3.8, width: 16.4, height: 16.4, rx: 3.4 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 8.4, cy: 8.4, r: 1.15, fillDot: true },
          { type: 'circle', cx: 15.6, cy: 8.4, r: 1.15, fillDot: true },
          { type: 'circle', cx: 12, cy: 12, r: 1.15, fillDot: true },
          { type: 'circle', cx: 8.4, cy: 15.6, r: 1.15, fillDot: true },
          { type: 'circle', cx: 15.6, cy: 15.6, r: 1.15, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'chess-knight',
    name: 'Chess Knight',
    category: 'sports-games',
    tags: ['chess', 'knight', 'horse', 'strategy', 'board game', 'tabletop'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M8 17.5C8 14.5 9.6 12.6 11.4 11.2L8.4 11.8C7.1 12.1 6 11.1 6 9.8C6 8.8 6.5 7.9 7.4 7.4L9.8 6L10.6 3.8C10.9 3.2 11.8 3.2 12.2 3.8L13.6 5.6C16.2 6.8 17.8 9.6 17.6 13.4L17 17.5H8Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 10.6, cy: 8.2, r: 0.85, fillDot: true }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 19.2],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 6, y: 17.5, width: 12, height: 3, rx: 1.4 }
        ]
      }
    ]
  },
  {
    id: 'chess-king',
    name: 'Chess King',
    category: 'sports-games',
    tags: ['chess', 'king', 'crown', 'checkmate', 'strategy', 'board game'],
    sound: 'wood-tap',
    preset: 'double-thump',
    layers: [
      {
        role: 'accent',
        pivot: [12, 5.2],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 3, x2: 12, y2: 7.4 },
          { type: 'line', x1: 10, y1: 5, x2: 14, y2: 5 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M8.2 9.4C8.2 8 9.8 7.2 12 7.2C14.2 7.2 15.8 8 15.8 9.4L14.5 13L16 17.5H8L9.5 13L8.2 9.4Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.8, y1: 12.8, x2: 14.2, y2: 12.8 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 19.2],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 6.2, y: 17.5, width: 11.6, height: 3, rx: 1.4 }
        ]
      }
    ]
  },
  {
    id: 'playing-card',
    name: 'Playing Card',
    category: 'sports-games',
    tags: ['card', 'poker', 'ace', 'deck', 'casino', 'tabletop'],
    sound: 'paper-rustle',
    preset: 'flip-turn',
    layers: [
      {
        role: 'secondary',
        pivot: [8.5, 13],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M7.5 19.5H5.8C4.8 19.5 4 18.7 4 17.7V6.8C4 5.8 4.8 5 5.8 5H7.5' }
        ]
      },
      {
        role: 'primary',
        pivot: [13.5, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 7.5, y: 3.5, width: 12.2, height: 17, rx: 2.2 }
        ]
      },
      {
        role: 'detail',
        pivot: [13.5, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M13.6 9.2L16.2 12L13.6 14.8L11 12L13.6 9.2Z', fillDot: true },
          { type: 'circle', cx: 10.2, cy: 6.6, r: 0.75, fillDot: true },
          { type: 'circle', cx: 17, cy: 17.4, r: 0.75, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'puzzle-piece',
    name: 'Puzzle Piece',
    category: 'sports-games',
    tags: ['puzzle', 'jigsaw', 'piece', 'solve', 'plugin', 'game'],
    sound: 'wood-tap',
    preset: 'press-click',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M5.5 7.5H9.6C9.4 5.9 10.4 4.5 12 4.5C13.6 4.5 14.6 5.9 14.4 7.5H17.2C18 7.5 18.6 8.1 18.6 8.9V11.8C20.2 11.6 21.4 12.6 21.4 14.1C21.4 15.6 20.2 16.6 18.6 16.4V18.8C18.6 19.6 18 20.2 17.2 20.2H13.8C14 18.8 13.1 17.6 11.8 17.6C10.5 17.6 9.6 18.8 9.8 20.2H5.5C4.7 20.2 4.1 19.6 4.1 18.8V8.9C4.1 8.1 4.7 7.5 5.5 7.5Z' }
        ]
      },
      {
        role: 'accent',
        pivot: [19.5, 5.5],
        fillable: false,
        shapes: [
          { type: 'line', x1: 19.5, y1: 4, x2: 19.5, y2: 6.5 },
          { type: 'line', x1: 18.2, y1: 5.2, x2: 20.8, y2: 5.2 }
        ]
      }
    ]
  },
  {
    id: 'domino-tile',
    name: 'Domino Tile',
    category: 'sports-games',
    tags: ['domino', 'tile', 'tabletop', 'pips', 'game', 'classic'],
    sound: 'wood-tap',
    preset: 'flip-turn',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 6.4, y: 3, width: 11.2, height: 18, rx: 2.4 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.4, y1: 12, x2: 16.6, y2: 12 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 7.5, r: 1.05, fillDot: true },
          { type: 'circle', cx: 9.8, cy: 15.2, r: 0.95, fillDot: true },
          { type: 'circle', cx: 14.2, cy: 17.8, r: 0.95, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'dartboard',
    name: 'Dartboard',
    category: 'sports-games',
    tags: ['darts', 'dartboard', 'bullseye', 'target', 'pub', 'aim'],
    sound: 'soft-thud',
    preset: 'shutter-snap',
    layers: [
      {
        role: 'primary',
        pivot: [11, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 11, cy: 13, r: 8 }
        ]
      },
      {
        role: 'detail',
        pivot: [11, 13],
        cutout: true,
        fillable: false,
        shapes: [
          { type: 'circle', cx: 11, cy: 13, r: 4.5 },
          { type: 'circle', cx: 11, cy: 13, r: 1.4, fillDot: true }
        ]
      },
      {
        role: 'secondary',
        pivot: [11, 13],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 11.6, y1: 12.4, x2: 18.8, y2: 5.2 },
          { type: 'path', d: 'M17.2 6.8L17.4 3.8L20.4 3.6L20.2 6.6L17.2 6.8Z' }
        ]
      }
    ]
  },
  {
    id: 'archery-target',
    name: 'Archery Target',
    category: 'sports-games',
    tags: ['archery', 'bow', 'arrow', 'target', 'aim', 'bullseye'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 8.5, y1: 17.5, x2: 6.2, y2: 21 },
          { type: 'line', x1: 15.5, y1: 17.5, x2: 17.8, y2: 21 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 11.5, r: 7.4 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 11.5],
        cutout: true,
        fillable: false,
        shapes: [
          { type: 'circle', cx: 12, cy: 11.5, r: 4.1 },
          { type: 'circle', cx: 12, cy: 11.5, r: 1.2, fillDot: true }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 11.5],
        fillable: false,
        shapes: [
          { type: 'line', x1: 12.6, y1: 10.9, x2: 20.5, y2: 3 },
          { type: 'polyline', points: '17.8,3.2 20.5,3 20.3,5.7' }
        ]
      }
    ]
  },
  {
    id: 'retro-arcade',
    name: 'Arcade Joystick',
    category: 'sports-games',
    tags: ['arcade', 'joystick', 'retro', 'gaming', 'controller', 'play'],
    sound: 'shutter-click',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [9, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 9, y1: 14.2, x2: 9, y2: 8.8 },
          { type: 'circle', cx: 9, cy: 6.4, r: 2.8 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 17],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.5, y: 13.8, width: 17, height: 6.4, rx: 2.2 }
        ]
      },
      {
        role: 'detail',
        pivot: [15.5, 17],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 14.6, cy: 17, r: 1.05, fillDot: true },
          { type: 'circle', cx: 17.6, cy: 16.4, r: 1.05, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'poker-chip',
    name: 'Poker Chip',
    category: 'sports-games',
    tags: ['poker', 'chip', 'casino', 'token', 'bet', 'tabletop'],
    sound: 'wood-tap',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 8.8 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        fillable: false,
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 5 },
          { type: 'line', x1: 12, y1: 3.4, x2: 12, y2: 6.6 },
          { type: 'line', x1: 12, y1: 17.4, x2: 12, y2: 20.6 },
          { type: 'line', x1: 3.4, y1: 12, x2: 6.6, y2: 12 },
          { type: 'line', x1: 17.4, y1: 12, x2: 20.6, y2: 12 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M12 9.8L14.2 12L12 14.2L9.8 12L12 9.8Z', fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'bowling-pin',
    name: 'Bowling Pin',
    category: 'sports-games',
    tags: ['bowling', 'pin', 'strike', 'spare', 'alley', 'game'],
    sound: 'wood-tap',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 20],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M12 3.2C13.6 3.2 14.6 4.4 14.6 5.8C14.6 6.8 14 7.7 13.7 8.8C13.5 9.8 14.8 11.4 15.6 13.4C16.3 15.2 16 17.8 14.6 20.2C14.3 20.7 13.8 20.8 13.2 20.8H10.8C10.2 20.8 9.7 20.7 9.4 20.2C8 17.8 7.7 15.2 8.4 13.4C9.2 11.4 10.5 9.8 10.3 8.8C10 7.7 9.4 6.8 9.4 5.8C9.4 4.4 10.4 3.2 12 3.2Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 20],
        cutout: true,
        shapes: [
          { type: 'line', x1: 10.2, y1: 9.8, x2: 13.8, y2: 9.8 },
          { type: 'line', x1: 9.6, y1: 12, x2: 14.4, y2: 12 }
        ]
      }
    ]
  },
  {
    id: 'billiard-eight',
    name: 'Billiard 8-Ball',
    category: 'sports-games',
    tags: ['billiard', 'pool', '8-ball', 'snooker', 'cue', 'game'],
    sound: 'wood-tap',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 9 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        fillable: false,
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 5 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        fillable: false,
        shapes: [
          { type: 'circle', cx: 12, cy: 10.3, r: 1.45 },
          { type: 'circle', cx: 12, cy: 13.5, r: 1.75 }
        ]
      }
    ]
  },
  {
    id: 'roller-skate',
    name: 'Roller Skate',
    category: 'sports-games',
    tags: ['skate', 'roller', 'quad', 'retro', 'wheels', 'rink'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M5.5 4.8H11.5V10.2C13.6 10.6 16.5 11.2 18.2 12.6C19 13.2 19.4 14.2 19.4 15.2V16H5.5V4.8Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 11.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 11.5, y1: 8.2, x2: 9.2, y2: 8.2 },
          { type: 'line', x1: 12.2, y1: 10.6, x2: 10.2, y2: 11.4 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 18.8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 8, cy: 18.8, r: 2 },
          { type: 'circle', cx: 16.2, cy: 18.8, r: 2 }
        ]
      }
    ]
  },
  {
    id: 'surf-medal',
    name: 'Surf Medal',
    category: 'sports-games',
    tags: ['medal', 'surf', 'award', 'champion', 'trophy', 'wave'],
    sound: 'brass-chime',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M6.8 3.2H10.2L12 9.4L8.8 9.4L6.8 3.2Z' },
          { type: 'path', d: 'M17.2 3.2H13.8L12 9.4L15.2 9.4L17.2 3.2Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 9.4],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 15, r: 5.8 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 9.4],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M8.8 15.8C10 14.2 11.2 14.2 12 15.2C12.8 16.2 14 16.2 15.2 14.6' },
          { type: 'path', d: 'M10.2 13.4C11.2 12.4 12.8 12.4 13.8 13.4' }
        ]
      }
    ]
  }
];
