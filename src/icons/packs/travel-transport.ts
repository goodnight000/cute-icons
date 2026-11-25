import type { IconDef } from '../../types';

export const TRAVEL_TRANSPORT_ICONS: IconDef[] = [
  {
    id: 'rocket',
    name: 'Rocket',
    category: 'travel-transport',
    tags: ['rocket', 'space', 'launch', 'ship', 'boost', 'startup', 'blastoff'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'accent',
        pivot: [6.5, 17.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7.4 14.6C4.7 15.3 3.6 17.7 3.4 20.6C6.3 20.4 8.7 19.3 9.4 16.6Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M9.5 9.8L5.4 10.3C4.4 10.4 3.9 11.4 4.5 12.2L6.8 14.3Z'
          },
          {
            type: 'path',
            d: 'M14.2 14.5L13.7 18.6C13.6 19.6 12.6 20.1 11.8 19.5L9.7 17.2Z'
          }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M20.3 3.7C15.8 4 11.7 6 8.6 9.5L6.7 13.7L10.3 17.3L14.5 15.4C18 12.3 20 8.2 20.3 3.7Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [13.8, 10.2],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 13.8, cy: 10.2, r: 1.7 },
          { type: 'line', x1: 15.8, y1: 5.3, x2: 18.7, y2: 8.2 }
        ]
      }
    ]
  },

  {
    id: 'airplane',
    name: 'Airplane',
    category: 'travel-transport',
    tags: ['airplane', 'plane', 'flight', 'jet', 'airport', 'aviation', 'travel'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M13.4 9.2L5.2 6.2C4.5 5.9 3.8 6.4 3.8 7.1L4.1 7.9L9.8 12.6Z'
          },
          {
            type: 'path',
            d: 'M14.8 10.6L17.8 18.8C18.1 19.5 17.6 20.2 16.9 20.2L16.1 19.9L11.4 14.2Z'
          },
          {
            type: 'path',
            d: 'M6.6 15.8L3.8 15.2L3.2 16.2L5.6 18.2Z'
          },
          {
            type: 'path',
            d: 'M8.2 17.4L8.8 20.2L7.8 20.8L5.8 18.4Z'
          }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M20.2 3.8C19.3 3.4 18 3.9 16.7 5.2L6.2 15.7C5.4 16.5 5.1 17.5 5.6 18.4C6.5 18.9 7.5 18.6 8.3 17.8L18.8 7.3C20.1 6 20.6 4.7 20.2 3.8Z'
          }
        ]
      },
      {
        role: 'accent',
        pivot: [5, 19],
        fillable: false,
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M3.2 20.8L4.6 19.4' }]
      }
    ]
  },

  {
    id: 'helicopter',
    name: 'Helicopter',
    category: 'travel-transport',
    tags: ['helicopter', 'chopper', 'rotor', 'aviation', 'rescue', 'fly'],
    sound: 'whoosh-launch',
    preset: 'tick-tock',
    layers: [
      {
        role: 'accent',
        pivot: [12, 17],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M8.6 12.6L4.2 11.6' },
          { type: 'circle', cx: 3.8, cy: 11.5, r: 1.3 },
          { type: 'line', x1: 10.5, y1: 16.5, x2: 10.5, y2: 19.2 },
          { type: 'line', x1: 16.5, y1: 16.5, x2: 16.5, y2: 19.2 },
          { type: 'path', d: 'M7.5 19.2H19.4C20.3 19.2 21 18.6 21.2 17.8' }
        ]
      },
      {
        role: 'primary',
        pivot: [14, 12.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M8.5 12.6C8.5 9.9 10.8 8.3 14.2 8.3C18.1 8.3 20.6 10.5 20.6 13.5C20.6 15.4 19.2 16.5 17 16.5H11C9.5 16.5 8.5 15.1 8.5 12.6Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [16, 11.8],
        cutout: true,
        shapes: [
          {
            type: 'path',
            d: 'M14 10H16.2C17.8 10 18.8 11.2 18.8 12.8H14V10Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [13.5, 5.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 6.5, y1: 5.5, x2: 20.5, y2: 5.5 },
          { type: 'line', x1: 13.5, y1: 5.5, x2: 13.5, y2: 8.3 }
        ]
      }
    ]
  },

  {
    id: 'car-sedan',
    name: 'Sedan Car',
    category: 'travel-transport',
    tags: ['car', 'sedan', 'auto', 'drive', 'vehicle', 'road', 'commute'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.2 15.6V13.4C3.2 12.2 4.1 11.3 5.3 11.1L7.3 7.9C7.9 7 8.9 6.5 10 6.5H14.6C15.7 6.5 16.7 7 17.3 7.9L19.1 11.1C20.3 11.3 21.2 12.3 21.2 13.5V15.6C21.2 16.4 20.5 17 19.7 17H4.7C3.9 17 3.2 16.4 3.2 15.6Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12.3, 9.6],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M8.3 11L9.7 8.3H14.8L16.3 11H8.3Z' },
          { type: 'line', x1: 12.2, y1: 8.3, x2: 12.2, y2: 11 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12.2, 17],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 7.4, cy: 17, r: 2.2 },
          { type: 'circle', cx: 17, cy: 17, r: 2.2 }
        ]
      },
      {
        role: 'accent',
        pivot: [12.2, 17],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 7.4, cy: 17, r: 0.7, fillDot: true },
          { type: 'circle', cx: 17, cy: 17, r: 0.7, fillDot: true }
        ]
      }
    ]
  },

  {
    id: 'taxi-cab',
    name: 'Taxi Cab',
    category: 'travel-transport',
    tags: ['taxi', 'cab', 'rideshare', 'uber', 'car', 'city', 'fare'],
    sound: 'brass-chime',
    preset: 'slide-glide',
    layers: [
      {
        role: 'accent',
        pivot: [12, 5.4],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'rect', x: 9.8, y: 4.3, width: 4.4, height: 2.2, rx: 0.9 }]
      },
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.2 15.8V13.6C3.2 12.4 4.1 11.5 5.3 11.3L7.2 8.2C7.8 7.2 8.8 6.7 9.9 6.7H14.5C15.6 6.7 16.6 7.3 17.2 8.2L19 11.3C20.2 11.5 21.1 12.5 21.1 13.7V15.8C21.1 16.5 20.5 17.1 19.7 17.1H4.6C3.8 17.1 3.2 16.5 3.2 15.8Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12.2, 10.6],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M8.4 11.2L9.7 8.5H14.7L16.1 11.2H8.4Z' },
          { type: 'line', x1: 6.2, y1: 13.8, x2: 8.6, y2: 13.8 },
          { type: 'line', x1: 11, y1: 13.8, x2: 13.4, y2: 13.8 },
          { type: 'line', x1: 15.8, y1: 13.8, x2: 18.2, y2: 13.8 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12.2, 17.1],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 7.4, cy: 17.1, r: 2.1 },
          { type: 'circle', cx: 17, cy: 17.1, r: 2.1 }
        ]
      }
    ]
  },

  {
    id: 'city-bus',
    name: 'City Bus',
    category: 'travel-transport',
    tags: ['bus', 'transit', 'coach', 'shuttle', 'commute', 'public'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 6.2, y: 18.2, width: 2.6, height: 2.4, rx: 1 },
          { type: 'rect', x: 15.2, y: 18.2, width: 2.6, height: 2.4, rx: 1 },
          { type: 'line', x1: 3.2, y1: 8.2, x2: 3.2, y2: 11.2 },
          { type: 'line', x1: 20.8, y1: 8.2, x2: 20.8, y2: 11.2 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 5, y: 3.6, width: 14, height: 15, rx: 2.6 }]
      },
      {
        role: 'detail',
        pivot: [12, 11.5],
        cutout: true,
        shapes: [
          { type: 'rect', x: 7, y: 6.2, width: 10, height: 6.2, rx: 1.2 },
          { type: 'circle', cx: 8, cy: 15.5, r: 1, fillDot: true },
          { type: 'circle', cx: 16, cy: 15.5, r: 1, fillDot: true },
          { type: 'line', x1: 10.6, y1: 15.5, x2: 13.4, y2: 15.5 }
        ]
      }
    ]
  },

  {
    id: 'bullet-train',
    name: 'Bullet Train',
    category: 'travel-transport',
    tags: ['train', 'bullet', 'shinkansen', 'rail', 'express', 'high-speed'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'accent',
        pivot: [12, 18.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 3, y1: 18.6, x2: 21, y2: 18.6 },
          { type: 'line', x1: 3.5, y1: 9.2, x2: 5.5, y2: 9.2 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.5 8C3.5 6.9 4.4 6 5.5 6H12.4C15.5 6 18.2 7.5 20.1 10.1L21 11.5C21.5 12.3 21.4 13.4 20.7 14.1C20.1 14.7 19.3 15 18.4 15H5.5C4.4 15 3.5 14.1 3.5 13V8Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12.5, 10.6],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M13.5 8.2H15.8C17.2 8.2 18.4 9.1 19.1 10.5H13.5V8.2Z' },
          { type: 'rect', x: 6, y: 8.2, width: 5.2, height: 2.3, rx: 0.8 },
          { type: 'line', x1: 5.5, y1: 12.7, x2: 18.2, y2: 12.7 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 16.6],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 8, cy: 16.6, r: 1.4 },
          { type: 'circle', cx: 15.5, cy: 16.6, r: 1.4 }
        ]
      }
    ]
  },

  {
    id: 'street-tram',
    name: 'Street Tram',
    category: 'travel-transport',
    tags: ['tram', 'trolley', 'streetcar', 'transit', 'rail', 'city'],
    sound: 'brass-chime',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5.2],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 7.5, y1: 3.4, x2: 16.5, y2: 3.4 },
          { type: 'polyline', points: '9.5,6.4 12,3.4 14.5,6.4' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12.4],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 5.5, y: 6.4, width: 13, height: 11.8, rx: 2.4 }]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'rect', x: 7.6, y: 8.6, width: 8.8, height: 4.4, rx: 1 },
          { type: 'circle', cx: 12, cy: 15.6, r: 1, fillDot: true }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 19.8],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 7.6, y1: 18.2, x2: 6.4, y2: 20.8 },
          { type: 'line', x1: 16.4, y1: 18.2, x2: 17.6, y2: 20.8 },
          { type: 'line', x1: 5.2, y1: 20.6, x2: 18.8, y2: 20.6 }
        ]
      }
    ]
  },

  {
    id: 'bicycle',
    name: 'Bicycle',
    category: 'travel-transport',
    tags: ['bicycle', 'bike', 'cycling', 'ride', 'pedal', 'eco', 'commute'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 16],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 6.3, cy: 16, r: 3.3 },
          { type: 'circle', cx: 17.7, cy: 16, r: 3.3 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 16],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 6.3, cy: 16, r: 1.1, fillDot: true },
          { type: 'circle', cx: 17.7, cy: 16, r: 1.1, fillDot: true }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12.2],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '6.3,16 10.6,10 15.8,10 12.2,16 6.3,16' },
          { type: 'line', x1: 17.7, y1: 16, x2: 15, y2: 8 },
          { type: 'line', x1: 10.6, y1: 10, x2: 9.6, y2: 8.2 }
        ]
      },
      {
        role: 'accent',
        pivot: [13, 8],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 8, y1: 8.2, x2: 11.4, y2: 8.2 },
          { type: 'path', d: 'M14.2 7.8H16.6C17.4 7.8 18 8.3 18 9.1' }
        ]
      }
    ]
  },

  {
    id: 'kick-scooter',
    name: 'Kick Scooter',
    category: 'travel-transport',
    tags: ['scooter', 'kick', 'micro', 'commute', 'ride', 'electric', 'street'],
    sound: 'spring-boing',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 17.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 6.4, cy: 17.4, r: 2.3 },
          { type: 'circle', cx: 17.8, cy: 17.4, r: 2.3 }
        ]
      },
      {
        role: 'primary',
        pivot: [13, 12.5],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M8.5 16.8H14.5C15.4 16.8 16.1 16.2 16.4 15.3L17.4 11.5L15.4 5.4H13.4' },
          { type: 'line', x1: 17.4, y1: 15.2, x2: 16.3, y2: 11.6 }
        ]
      },
      {
        role: 'accent',
        pivot: [15.4, 5.4],
        fillable: false,
        glass: 'accent',
        shapes: [{ type: 'line', x1: 13.2, y1: 5.4, x2: 17.2, y2: 5.4 }]
      }
    ]
  },

  {
    id: 'motorcycle',
    name: 'Motorcycle',
    category: 'travel-transport',
    tags: ['motorcycle', 'motorbike', 'vespa', 'moto', 'chopper', 'ride', 'speed'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 16.4],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 6.2, cy: 16.4, r: 2.8 },
          { type: 'circle', cx: 17.8, cy: 16.4, r: 2.8 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.8 12.2H9.6L11.8 9.6C12.4 8.9 13.3 8.5 14.2 8.5H16.4C17.6 8.5 18.6 9.4 18.8 10.6L19.2 12.6L15 15.2H9.4L4.8 12.2Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 16.4],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 6.2, cy: 16.4, r: 0.9, fillDot: true },
          { type: 'circle', cx: 17.8, cy: 16.4, r: 0.9, fillDot: true }
        ]
      },
      {
        role: 'accent',
        pivot: [16.5, 8],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M14.6 6.2H16.8L18 9.2' },
          { type: 'line', x1: 3.2, y1: 14.8, x2: 5.2, y2: 14.8 }
        ]
      }
    ]
  },

  {
    id: 'skateboard',
    name: 'Skateboard',
    category: 'travel-transport',
    tags: ['skateboard', 'skate', 'deck', 'ollie', 'board', 'street', 'wheels'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.2 10.5C3.5 9.8 4.4 9.5 5.1 9.9L6.8 10.8H17.2L18.9 9.9C19.6 9.5 20.5 9.8 20.8 10.5C21.1 11.2 20.8 12 20.1 12.4L17.9 13.6H6.1L3.9 12.4C3.2 12 2.9 11.2 3.2 10.5Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 16.6],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 7.5, cy: 16.6, r: 1.9 },
          { type: 'circle', cx: 16.5, cy: 16.6, r: 1.9 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 7],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 8.5, y1: 7.4, x2: 15.5, y2: 7.4 },
          { type: 'line', x1: 7.5, y1: 13.6, x2: 7.5, y2: 14.8 },
          { type: 'line', x1: 16.5, y1: 13.6, x2: 16.5, y2: 14.8 }
        ]
      }
    ]
  },

  {
    id: 'cruise-ship',
    name: 'Cruise Ship',
    category: 'travel-transport',
    tags: ['ship', 'cruise', 'ferry', 'boat', 'ocean', 'voyage', 'marine'],
    sound: 'water-drop',
    preset: 'float-bob',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 7.5, y: 7.4, width: 9, height: 4.4, rx: 1.4 },
          { type: 'rect', x: 10.2, y: 4.2, width: 3.6, height: 3.2, rx: 0.9 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.6 12.2C3.6 11.5 4.2 11 4.9 11H19.1C19.8 11 20.4 11.5 20.4 12.2L19 16.6C18.7 17.5 17.8 18 16.9 18H7.1C6.2 18 5.3 17.5 5 16.6L3.6 12.2Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14.2],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 8.8, cy: 14.2, r: 0.85, fillDot: true },
          { type: 'circle', cx: 12, cy: 14.2, r: 0.85, fillDot: true },
          { type: 'circle', cx: 15.2, cy: 14.2, r: 0.85, fillDot: true }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 20.2],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M3 20.2C4.5 19.2 6 19.2 7.5 20.2C9 21.2 10.5 21.2 12 20.2C13.5 19.2 15 19.2 16.5 20.2C18 21.2 19.5 21.2 21 20.2' }
        ]
      }
    ]
  },

  {
    id: 'sailboat',
    name: 'Sailboat',
    category: 'travel-transport',
    tags: ['sailboat', 'yacht', 'sailing', 'boat', 'wind', 'sea', 'nautical'],
    sound: 'water-drop',
    preset: 'float-bob',
    layers: [
      {
        role: 'secondary',
        pivot: [11.5, 9.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M11.6 3.8L18.4 13.8H11.6V3.8Z' },
          { type: 'path', d: 'M9.6 6.8L5.2 13.8H9.6V6.8Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 16.6],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3.8 15.6H20.2L18.5 18.2C18 18.9 17.2 19.3 16.3 19.3H7.7C6.8 19.3 6 18.9 5.5 18.2L3.8 15.6Z'
          }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 20.8],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M3.4 20.8C5.2 20 6.8 20 8.6 20.8C10.4 21.6 12 21.6 13.8 20.8C15.6 20 17.2 20 19 20.8' }
        ]
      }
    ]
  },

  {
    id: 'ship-anchor',
    name: 'Ship Anchor',
    category: 'travel-transport',
    tags: ['anchor', 'marine', 'nautical', 'harbor', 'port', 'navy', 'dock'],
    sound: 'metal-clink',
    preset: 'pendulum',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5.2],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 5.2, r: 2 }]
      },
      {
        role: 'primary',
        pivot: [12, 5.2],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 7.2, x2: 12, y2: 20.2 },
          { type: 'line', x1: 8.2, y1: 10, x2: 15.8, y2: 10 },
          { type: 'path', d: 'M4.5 14C4.5 18 7.8 20.5 12 20.5C16.2 20.5 19.5 18 19.5 14' }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 14],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'polyline', points: '3.2,15.2 4.5,13.5 6.4,14.8' },
          { type: 'polyline', points: '20.8,15.2 19.5,13.5 17.6,14.8' }
        ]
      }
    ]
  },

  {
    id: 'submarine',
    name: 'Submarine',
    category: 'travel-transport',
    tags: ['submarine', 'sub', 'underwater', 'deep', 'ocean', 'dive', 'periscope'],
    sound: 'water-drop',
    preset: 'float-bob',
    layers: [
      {
        role: 'secondary',
        pivot: [12.5, 8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M9.8 10.6V8.2C9.8 7.4 10.4 6.8 11.2 6.8H14C14.8 6.8 15.4 7.4 15.4 8.2V10.6Z' },
          { type: 'path', d: 'M12.6 6.8V4.4H15' }
        ]
      },
      {
        role: 'primary',
        pivot: [13, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6.8 14C6.8 11.6 9.1 10.2 13.2 10.2C17.8 10.2 20.8 11.8 20.8 14C20.8 16.2 17.8 17.8 13.2 17.8C9.1 17.8 6.8 16.4 6.8 14Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [13.8, 14],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 10.8, cy: 14, r: 1.15 },
          { type: 'circle', cx: 14.3, cy: 14, r: 1.15 },
          { type: 'circle', cx: 17.6, cy: 14, r: 0.9, fillDot: true }
        ]
      },
      {
        role: 'accent',
        pivot: [4.5, 14],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 4.5, y1: 14, x2: 6.8, y2: 14 },
          { type: 'path', d: 'M3.4 11.5L5 14L3.4 16.5Z' },
          { type: 'circle', cx: 18.6, cy: 6.2, r: 0.9 }
        ]
      }
    ]
  },

  {
    id: 'hot-air-balloon',
    name: 'Hot Air Balloon',
    category: 'travel-transport',
    tags: ['balloon', 'hot-air', 'float', 'sky', 'adventure', 'festival', 'flight'],
    sound: 'bubble-pop',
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
            d: 'M12 3.2C7.8 3.2 5 6.1 5 9.8C5 13 7.6 15.3 9.8 16.8H14.2C16.4 15.3 19 13 19 9.8C19 6.1 16.2 3.2 12 3.2Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 9.8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M12 3.4C9.7 5.8 9.2 10.6 10.6 16.4' },
          { type: 'path', d: 'M12 3.4C14.3 5.8 14.8 10.6 13.4 16.4' }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 19.6],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 9.8, y: 18.2, width: 4.4, height: 2.8, rx: 0.8 },
          { type: 'line', x1: 10.4, y1: 16.8, x2: 10.4, y2: 18.2 },
          { type: 'line', x1: 13.6, y1: 16.8, x2: 13.6, y2: 18.2 }
        ]
      }
    ]
  },

  {
    id: 'parachute',
    name: 'Parachute',
    category: 'travel-transport',
    tags: ['parachute', 'skydive', 'drop', 'airdrop', 'glide', 'float', 'canopy'],
    sound: 'whoosh-launch',
    preset: 'float-bob',
    layers: [
      {
        role: 'primary',
        pivot: [12, 8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.5 11.4C3.5 6.8 7.3 3.4 12 3.4C16.7 3.4 20.5 6.8 20.5 11.4C19.1 10.4 17.5 10.4 16.2 11.4C14.8 10.4 13.4 10.4 12 11.4C10.6 10.4 9.2 10.4 7.8 11.4C6.5 10.4 4.9 10.4 3.5 11.4Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14.2],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 4.8, y1: 11, x2: 10.8, y2: 17.6 },
          { type: 'line', x1: 9.2, y1: 11, x2: 11.4, y2: 17.6 },
          { type: 'line', x1: 14.8, y1: 11, x2: 12.6, y2: 17.6 },
          { type: 'line', x1: 19.2, y1: 11, x2: 13.2, y2: 17.6 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 19.2],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 9.8, y: 17.6, width: 4.4, height: 3.4, rx: 1.1 }]
      }
    ]
  },

  {
    id: 'camping-tent',
    name: 'Camping Tent',
    category: 'travel-transport',
    tags: ['tent', 'camping', 'camp', 'outdoors', 'hike', 'nature', 'glamping'],
    sound: 'paper-rustle',
    preset: 'hinge-open',
    layers: [
      {
        role: 'accent',
        pivot: [12, 5.2],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 10.5, y1: 4.2, x2: 13.5, y2: 7.4 },
          { type: 'line', x1: 13.5, y1: 4.2, x2: 10.5, y2: 7.4 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 6.2L3.5 18.2C3.1 18.8 3.5 19.6 4.3 19.6H19.7C20.5 19.6 20.9 18.8 20.5 18.2L12 6.2Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 19.6],
        cutout: true,
        fillable: true,
        shapes: [{ type: 'path', d: 'M12 12.4L9 19.6H15L12 12.4Z' }]
      }
    ]
  },

  {
    id: 'backpack',
    name: 'Backpack',
    category: 'travel-transport',
    tags: ['backpack', 'bag', 'pack', 'hiking', 'school', 'travel', 'gear'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5.2],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M9.4 6.6V5C9.4 4 10.2 3.2 11.2 3.2H12.8C13.8 3.2 14.6 4 14.6 5V6.6' },
          { type: 'path', d: 'M5.6 11.2H4.4C3.8 11.2 3.4 11.6 3.4 12.2V16.6C3.4 17.2 3.8 17.6 4.4 17.6H5.6' },
          { type: 'path', d: 'M18.4 11.2H19.6C20.2 11.2 20.6 11.6 20.6 12.2V16.6C20.6 17.2 20.2 17.6 19.6 17.6H18.4' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 13.4],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5.8 11.4C5.8 8.3 8.3 6.2 12 6.2C15.7 6.2 18.2 8.3 18.2 11.4V18.4C18.2 19.7 17.2 20.6 15.9 20.6H8.1C6.8 20.6 5.8 19.7 5.8 18.4V11.4Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.6],
        cutout: true,
        shapes: [
          { type: 'rect', x: 8.2, y: 13.6, width: 7.6, height: 4.8, rx: 1.4 },
          { type: 'line', x1: 9.2, y1: 10.6, x2: 14.8, y2: 10.6 }
        ]
      }
    ]
  },

  {
    id: 'luggage-suitcase',
    name: 'Rolling Luggage',
    category: 'travel-transport',
    tags: ['luggage', 'suitcase', 'baggage', 'carry-on', 'vacation', 'trip', 'airport'],
    sound: 'lid-pop',
    preset: 'peek-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M9.5 7.4V4.5C9.5 3.8 10.1 3.2 10.8 3.2H13.2C13.9 3.2 14.5 3.8 14.5 4.5V7.4' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 13.5],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 6, y: 7.4, width: 12, height: 11.8, rx: 2.2 }]
      },
      {
        role: 'detail',
        pivot: [12, 13.3],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.6, y1: 10.2, x2: 9.6, y2: 16.4 },
          { type: 'line', x1: 14.4, y1: 10.2, x2: 14.4, y2: 16.4 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 20.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 8.5, cy: 20.2, r: 1.1 },
          { type: 'circle', cx: 15.5, cy: 20.2, r: 1.1 }
        ]
      }
    ]
  },

  {
    id: 'passport',
    name: 'Passport',
    category: 'travel-transport',
    tags: ['passport', 'visa', 'border', 'id', 'international', 'travel', 'customs'],
    sound: 'paper-rustle',
    preset: 'flip-turn',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 4.4],
        fillable: false,
        glass: 'back',
        shapes: [{ type: 'path', d: 'M6.8 5.2L15.4 3.4C16.2 3.2 17 3.8 17 4.6V5.6' }]
      },
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 5.4, y: 5.4, width: 13.2, height: 15.4, rx: 2.2 }]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 11.4, r: 3.1 },
          { type: 'ellipse', cx: 12, cy: 11.4, rx: 1.4, ry: 3.1 },
          { type: 'line', x1: 8.9, y1: 11.4, x2: 15.1, y2: 11.4 },
          { type: 'line', x1: 9.2, y1: 17.5, x2: 14.8, y2: 17.5 }
        ]
      }
    ]
  },

  {
    id: 'lighthouse',
    name: 'Lighthouse',
    category: 'travel-transport',
    tags: ['lighthouse', 'beacon', 'coast', 'harbor', 'light', 'guide', 'tower'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'accent',
        pivot: [12, 7.6],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 3.5, y1: 6.2, x2: 6.8, y2: 7.4 },
          { type: 'line', x1: 3.5, y1: 9.2, x2: 6.8, y2: 8.2 },
          { type: 'line', x1: 20.5, y1: 6.2, x2: 17.2, y2: 7.4 },
          { type: 'line', x1: 20.5, y1: 9.2, x2: 17.2, y2: 8.2 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 6.4],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M9 6.6C9 4.7 10.3 3.4 12 3.4C13.7 3.4 15 4.7 15 6.6V9.6H9V6.6Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 15.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M8.8 9.6H15.2L17 20.4H7L8.8 9.6Z' },
          { type: 'line', x1: 5.2, y1: 20.4, x2: 18.8, y2: 20.4 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15],
        cutout: true,
        shapes: [
          { type: 'line', x1: 8.6, y1: 13.2, x2: 15.4, y2: 13.2 },
          { type: 'line', x1: 8, y1: 16.8, x2: 16, y2: 16.8 }
        ]
      }
    ]
  },

  {
    id: 'suspension-bridge',
    name: 'Suspension Bridge',
    category: 'travel-transport',
    tags: ['bridge', 'golden-gate', 'suspension', 'span', 'landmark', 'crossing'],
    sound: 'metal-clink',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 10.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M3 13.8C4.8 12.6 6.2 10.2 7.2 6.8C8.6 11.8 10.2 13.6 12 13.6C13.8 13.6 15.4 11.8 16.8 6.8C17.8 10.2 19.2 12.6 21 13.8' },
          { type: 'line', x1: 9.6, y1: 11.8, x2: 9.6, y2: 15.6 },
          { type: 'line', x1: 12, y1: 13.6, x2: 12, y2: 15.6 },
          { type: 'line', x1: 14.4, y1: 11.8, x2: 14.4, y2: 15.6 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 6.4, y: 5.5, width: 1.8, height: 13.2, rx: 0.7 },
          { type: 'rect', x: 15.8, y: 5.5, width: 1.8, height: 13.2, rx: 0.7 },
          { type: 'rect', x: 2.8, y: 15.4, width: 18.4, height: 2, rx: 0.8 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 20.2],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M3.5 20.2C5.2 19.4 6.8 19.4 8.5 20.2C10.2 21 11.8 21 13.5 20.2C15.2 19.4 16.8 19.4 18.5 20.2' }
        ]
      }
    ]
  },

  {
    id: 'ferris-wheel',
    name: 'Ferris Wheel',
    category: 'travel-transport',
    tags: ['ferris', 'wheel', 'carnival', 'fair', 'amusement', 'park', 'ride'],
    sound: 'tick-mech',
    preset: 'tick-tock',
    layers: [
      {
        role: 'primary',
        pivot: [12, 16],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'polyline', points: '7.2,20.8 12,10.6 16.8,20.8' },
          { type: 'line', x1: 5.5, y1: 20.8, x2: 18.5, y2: 20.8 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 10.6],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 10.6, r: 6.6 },
          { type: 'line', x1: 12, y1: 4, x2: 12, y2: 17.2 },
          { type: 'line', x1: 5.4, y1: 10.6, x2: 18.6, y2: 10.6 },
          { type: 'line', x1: 7.3, y1: 5.9, x2: 16.7, y2: 15.3 },
          { type: 'line', x1: 16.7, y1: 5.9, x2: 7.3, y2: 15.3 },
          { type: 'circle', cx: 12, cy: 4, r: 1.1, fillDot: true },
          { type: 'circle', cx: 18.6, cy: 10.6, r: 1.1, fillDot: true },
          { type: 'circle', cx: 5.4, cy: 10.6, r: 1.1, fillDot: true },
          { type: 'circle', cx: 12, cy: 17.2, r: 1.1, fillDot: true }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 10.6],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 12, cy: 10.6, r: 1.5 }]
      }
    ]
  },

  {
    id: 'beach-umbrella',
    name: 'Beach Umbrella',
    category: 'travel-transport',
    tags: ['beach', 'umbrella', 'parasol', 'summer', 'vacation', 'shade', 'sun'],
    sound: 'paper-rustle',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 16],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12.6, y1: 11.4, x2: 10.4, y2: 19.6 },
          { type: 'path', d: 'M4.5 20.4C7.5 19.1 16.5 19.1 19.5 20.4' }
        ]
      },
      {
        role: 'primary',
        pivot: [12.8, 10.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.2 10.2C5.2 5.4 10 2.8 14.8 4C18.6 5 21 8.5 20.4 12.6L4.2 10.2Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [13, 8.2],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M14.2 4C11.6 5.6 10.2 7.8 9.6 10.8' },
          { type: 'path', d: 'M14.2 4C15.5 6.4 15.8 8.9 15.4 11.8' }
        ]
      }
    ]
  },

  {
    id: 'surfboard',
    name: 'Surfboard',
    category: 'travel-transport',
    tags: ['surfboard', 'surf', 'wave', 'beach', 'ocean', 'summer', 'board'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M18.6 3.8C14.2 4.6 10 7.6 6.8 11.8C5.4 13.7 4.6 15.7 4.4 17.5L6.6 19.7C8.4 19.5 10.4 18.7 12.3 17.3C16.5 14.1 19.5 9.9 20.3 5.5C20.4 4.5 19.6 3.6 18.6 3.8Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12.2, 11.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 6.2, y1: 17.8, x2: 18.4, y2: 5.6 },
          { type: 'path', d: 'M10.5 9.2L14.8 13.5' }
        ]
      },
      {
        role: 'accent',
        pivot: [15.5, 19.4],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M12.5 20.2C14.3 19.2 15.9 19.2 17.5 20.2C18.8 20.9 20 20.8 21 20' }
        ]
      }
    ]
  },

  {
    id: 'ski-poles',
    name: 'Ski Poles',
    category: 'travel-transport',
    tags: ['ski', 'poles', 'winter', 'snow', 'alpine', 'mountain', 'resort'],
    sound: 'metal-clink',
    preset: 'snip-clamp',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: false,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 5.5, y1: 4.5, x2: 18.5, y2: 19.8 },
          { type: 'path', d: 'M4.2 5.6L6.8 3.4' },
          { type: 'path', d: 'M14.4 18.2L18.4 14.8' }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 18.5, y1: 4.5, x2: 5.5, y2: 19.8 },
          { type: 'path', d: 'M19.8 5.6L17.2 3.4' },
          { type: 'path', d: 'M9.6 18.2L5.6 14.8' }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 16.4, cy: 17.2, r: 1.2 },
          { type: 'circle', cx: 7.6, cy: 17.2, r: 1.2 }
        ]
      }
    ]
  },

  {
    id: 'cable-car',
    name: 'Cable Car',
    category: 'travel-transport',
    tags: ['cable-car', 'gondola', 'ski-lift', 'mountain', 'alpine', 'aerial'],
    sound: 'metal-clink',
    preset: 'pendulum',
    layers: [
      {
        role: 'accent',
        pivot: [12, 4.5],
        fillable: false,
        glass: 'accent',
        shapes: [{ type: 'line', x1: 3, y1: 6, x2: 21, y2: 3.4 }]
      },
      {
        role: 'secondary',
        pivot: [12, 4.7],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 4.7, x2: 12, y2: 9.4 },
          { type: 'circle', cx: 12, cy: 4.7, r: 1.2, fillDot: true }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 4.7],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 5.5, y: 9.4, width: 13, height: 10.6, rx: 2.8 }]
      },
      {
        role: 'detail',
        pivot: [12, 4.7],
        cutout: true,
        shapes: [
          { type: 'rect', x: 7.5, y: 11.4, width: 3.6, height: 4.2, rx: 0.9 },
          { type: 'rect', x: 12.9, y: 11.4, width: 3.6, height: 4.2, rx: 0.9 }
        ]
      }
    ]
  },

  {
    id: 'ufo-saucer',
    name: 'UFO Saucer',
    category: 'travel-transport',
    tags: ['ufo', 'saucer', 'spaceship', 'alien', 'beam', 'sci-fi', 'space'],
    sound: 'sparkle-chime',
    preset: 'float-bob',
    layers: [
      {
        role: 'accent',
        pivot: [12, 17.5],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M9.6 15.2H14.4L16.6 20.6H7.4L9.6 15.2Z' }]
      },
      {
        role: 'secondary',
        pivot: [12, 8.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M7.8 10.4C7.8 7.5 9.6 5.5 12 5.5C14.4 5.5 16.2 7.5 16.2 10.4Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12.4],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'ellipse', cx: 12, cy: 12.4, rx: 8.8, ry: 3.1 }]
      },
      {
        role: 'detail',
        pivot: [12, 12.4],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 8, cy: 12.4, r: 0.85, fillDot: true },
          { type: 'circle', cx: 12, cy: 12.8, r: 0.85, fillDot: true },
          { type: 'circle', cx: 16, cy: 12.4, r: 0.85, fillDot: true }
        ]
      }
    ]
  },

  {
    id: 'gas-pump',
    name: 'Gas Pump',
    category: 'travel-transport',
    tags: ['gas', 'fuel', 'petrol', 'station', 'pump', 'energy', 'roadtrip'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'primary',
        pivot: [9.5, 12.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 6.4C4.5 5 5.6 3.8 7 3.8H12C13.4 3.8 14.5 5 14.5 6.4V20.2H4.5V6.4Z'
          },
          { type: 'line', x1: 3.4, y1: 20.2, x2: 15.6, y2: 20.2 }
        ]
      },
      {
        role: 'detail',
        pivot: [9.5, 8.6],
        cutout: true,
        shapes: [{ type: 'rect', x: 6.8, y: 6.4, width: 5.4, height: 4.2, rx: 1 }]
      },
      {
        role: 'secondary',
        pivot: [16.5, 11.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M14.5 10.6H16.2C17.2 10.6 18 11.4 18 12.4V16.6C18 17.6 18.7 18.2 19.5 18.2C20.3 18.2 20.8 17.5 20.8 16.6V9.2L18.4 6.6' }
        ]
      },
      {
        role: 'accent',
        pivot: [19.4, 9.5],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 19.4, cy: 8.6, r: 1 }]
      }
    ]
  },

  {
    id: 'traffic-light',
    name: 'Traffic Light',
    category: 'travel-transport',
    tags: ['traffic', 'signal', 'stoplight', 'road', 'intersection', 'status'],
    sound: 'tick-mech',
    preset: 'press-click',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M7.4 6.8H5.2L6.2 8.8' },
          { type: 'path', d: 'M7.4 11.6H5.2L6.2 13.6' },
          { type: 'path', d: 'M16.6 6.8H18.8L17.8 8.8' },
          { type: 'path', d: 'M16.6 11.6H18.8L17.8 13.6' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 7.4, y: 3.2, width: 9.2, height: 17.6, rx: 3.2 }]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 7.4, r: 1.5, fillDot: true },
          { type: 'circle', cx: 12, cy: 12, r: 1.5, fillDot: true },
          { type: 'circle', cx: 12, cy: 16.6, r: 1.5, fillDot: true }
        ]
      }
    ]
  },

  {
    id: 'rv-camper',
    name: 'RV Camper',
    category: 'travel-transport',
    tags: ['rv', 'camper', 'van', 'motorhome', 'roadtrip', 'vanlife', 'camping'],
    sound: 'soft-thud',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.2 8.2C3.2 6.8 4.3 5.8 5.7 5.8H16.4C18 5.8 19.2 7 19.4 8.6L19.8 11.2L20.5 11.6C21 11.9 21.3 12.5 21.3 13.1V15.8C21.3 16.6 20.6 17.2 19.8 17.2H4.7C3.9 17.2 3.2 16.6 3.2 15.8V8.2Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 10.6],
        cutout: true,
        shapes: [
          { type: 'rect', x: 5.5, y: 8.2, width: 4.6, height: 3.4, rx: 0.9 },
          { type: 'rect', x: 11.6, y: 8.2, width: 2.6, height: 6.4, rx: 0.7 },
          { type: 'path', d: 'M15.8 8.2H17.6L18.2 11.6H15.8V8.2Z' }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 17.2],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 7.4, cy: 17.2, r: 2.1 },
          { type: 'circle', cx: 17.2, cy: 17.2, r: 2.1 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 17.2],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 7.4, cy: 17.2, r: 0.65, fillDot: true },
          { type: 'circle', cx: 17.2, cy: 17.2, r: 0.65, fillDot: true }
        ]
      }
    ]
  },

  {
    id: 'canoe-paddle',
    name: 'Canoe Paddle',
    category: 'travel-transport',
    tags: ['canoe', 'paddle', 'oar', 'kayak', 'river', 'lake', 'rowing'],
    sound: 'water-drop',
    preset: 'pendulum',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 18.8, y1: 5.2, x2: 11.8, y2: 12.2 },
          { type: 'line', x1: 17.2, y1: 3.6, x2: 20.4, y2: 6.8 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M11.8 12.2C10.5 11.6 8.8 12.1 7.4 13.5L4.5 16.4C3.5 17.4 3.5 18.8 4.4 19.6C5.2 20.5 6.6 20.5 7.6 19.5L10.5 16.6C11.9 15.2 12.4 13.5 11.8 12.2Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [{ type: 'line', x1: 6.4, y1: 17.6, x2: 9.6, y2: 14.4 }]
      },
      {
        role: 'accent',
        pivot: [16, 19.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M12.5 19.8C14.1 19 15.6 19 17.1 19.8C18.5 20.5 19.8 20.4 21 19.6' }
        ]
      }
    ]
  }
];
