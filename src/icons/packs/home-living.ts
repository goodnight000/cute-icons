import type { IconDef } from '../../types';

export const HOME_LIVING_ICONS: IconDef[] = [
  {
    id: 'door-open',
    name: 'Open Door',
    category: 'home-living',
    tags: ['door', 'entry', 'welcome', 'room', 'home', 'interior'],
    sound: 'wood-tap',
    preset: 'hinge-open',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 20.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M5.5 20.5V4.8C5.5 3.8 6.3 3 7.3 3H16.7C17.7 3 18.5 3.8 18.5 4.8V20.5' },
          { type: 'line', x1: 3.5, y1: 20.5, x2: 20.5, y2: 20.5 }
        ]
      },
      {
        role: 'primary',
        pivot: [5.5, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M5.5 4.6C5.5 3.7 6.3 3 7.2 3.2L14.2 4.7C14.9 4.9 15.5 5.5 15.5 6.3V19C15.5 19.8 14.9 20.4 14.1 20.5H5.5V4.6Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [5.5, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12.6, cy: 12.2, r: 0.95, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'window-frame',
    name: 'Window Frame',
    category: 'home-living',
    tags: ['window', 'glass', 'sill', 'home', 'daylight', 'room'],
    sound: 'wood-tap',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 4.5, y: 3.5, width: 15, height: 15.5, rx: 2.2 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 11.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12, y1: 3.8, x2: 12, y2: 18.7 },
          { type: 'line', x1: 4.8, y1: 11.2, x2: 19.2, y2: 11.2 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 19.8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3, y: 18.8, width: 18, height: 2.2, rx: 1.1 }
        ]
      }
    ]
  },
  {
    id: 'bed-cozy',
    name: 'Cozy Bed',
    category: 'home-living',
    tags: ['bed', 'bedroom', 'sleep', 'pillow', 'mattress', 'rest'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 17],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M3.5 19.5V8C3.5 7.2 4.2 6.5 5 6.5H5.5C6.3 6.5 7 7.2 7 8V13' },
          { type: 'line', x1: 3.5, y1: 17, x2: 3.5, y2: 20 },
          { type: 'line', x1: 20.5, y1: 17, x2: 20.5, y2: 20 }
        ]
      },
      {
        role: 'accent',
        pivot: [8.5, 10.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 6.2, y: 8.5, width: 5.2, height: 3.6, rx: 1.6 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M3.5 13.5C3.5 12.4 4.4 11.5 5.5 11.5H18.2C19.6 11.5 20.8 12.7 20.8 14.1V17.5C20.8 18.1 20.3 18.5 19.7 18.5H4.5C3.9 18.5 3.5 18.1 3.5 17.5V13.5Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 11.8, y1: 11.8, x2: 11.8, y2: 18.2 },
          { type: 'line', x1: 4.5, y1: 15.5, x2: 19.8, y2: 15.5 }
        ]
      }
    ]
  },
  {
    id: 'sofa-couch',
    name: 'Sofa Couch',
    category: 'home-living',
    tags: ['sofa', 'couch', 'living room', 'lounge', 'seating', 'furniture'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 9.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M5.2 12.2V7.8C5.2 6.3 6.4 5.2 7.8 5.2H16.2C17.6 5.2 18.8 6.3 18.8 7.8V12.2Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M3.2 12.2C3.2 11 4.1 10.2 5.2 10.2C6.3 10.2 7 11 7 12V12.8H17V12C17 11 17.7 10.2 18.8 10.2C19.9 10.2 20.8 11 20.8 12.2V16.6C20.8 17.6 20 18.4 19 18.4H5C4 18.4 3.2 17.6 3.2 16.6V12.2Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12, y1: 12.8, x2: 12, y2: 17.8 },
          { type: 'line', x1: 6.5, y1: 15.4, x2: 17.5, y2: 15.4 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 19.5],
        fillable: false,
        shapes: [
          { type: 'line', x1: 5.5, y1: 18.5, x2: 5.5, y2: 20.5 },
          { type: 'line', x1: 18.5, y1: 18.5, x2: 18.5, y2: 20.5 }
        ]
      }
    ]
  },
  {
    id: 'armchair',
    name: 'Armchair',
    category: 'home-living',
    tags: ['chair', 'armchair', 'recliner', 'reading', 'living room', 'seat'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 9],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M6.5 12.5V7.5C6.5 5.6 8 4.2 9.8 4.2H14.2C16 4.2 17.5 5.6 17.5 7.5V12.5Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M4.2 12.2C4.2 11 5.1 10.2 6.2 10.2C7.2 10.2 8 11 8 12V12.8H16V12C16 11 16.8 10.2 17.8 10.2C18.9 10.2 19.8 11 19.8 12.2V16.8C19.8 17.8 19 18.6 18 18.6H6C5 18.6 4.2 17.8 4.2 16.8V12.2Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.5, y1: 15.6, x2: 16.5, y2: 15.6 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 19.8],
        fillable: false,
        shapes: [
          { type: 'line', x1: 6.8, y1: 18.6, x2: 6.2, y2: 20.8 },
          { type: 'line', x1: 17.2, y1: 18.6, x2: 17.8, y2: 20.8 }
        ]
      }
    ]
  },
  {
    id: 'table-lamp',
    name: 'Table Lamp',
    category: 'home-living',
    tags: ['lamp', 'light', 'nightstand', 'shade', 'lighting', 'decor'],
    sound: 'shutter-click',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 12.5, x2: 12, y2: 18.2 },
          { type: 'path', d: 'M8 20.5C8 19 9.8 18 12 18C14.2 18 16 19 16 20.5H8Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 8.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M7.5 4.2C7.8 3.6 8.4 3.2 9.1 3.2H14.9C15.6 3.2 16.2 3.6 16.5 4.2L19.2 11.2C19.5 12 18.9 12.8 18 12.8H6C5.1 12.8 4.5 12 4.8 11.2L7.5 4.2Z' }
        ]
      },
      {
        role: 'accent',
        pivot: [15.5, 12.8],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 15.5, y1: 12.8, x2: 15.5, y2: 15.6 },
          { type: 'circle', cx: 15.5, cy: 16.4, r: 0.9, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'table-fan',
    name: 'Table Fan',
    category: 'home-living',
    tags: ['fan', 'cooling', 'breeze', 'airflow', 'desk', 'summer'],
    sound: 'whoosh-launch',
    preset: 'spin-spring',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 19.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 15.5, x2: 12, y2: 18.6 },
          { type: 'rect', x: 7.5, y: 18.5, width: 9, height: 2.4, rx: 1.2 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 10],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M12 10C10.4 7.8 10.6 3.6 12.8 3.6C14.8 3.6 14.4 7.8 12 10Z' },
          { type: 'path', d: 'M12 10C14.2 8.4 18.4 8.6 18.4 10.8C18.4 12.8 14.2 12.4 12 10Z' },
          { type: 'path', d: 'M12 10C13.6 12.2 13.4 16.4 11.2 16.4C9.2 16.4 9.6 12.2 12 10Z' },
          { type: 'path', d: 'M12 10C9.8 11.6 5.6 11.4 5.6 9.2C5.6 7.2 9.8 7.6 12 10Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 10],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 10, r: 1.4, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'air-conditioner',
    name: 'Air Conditioner',
    category: 'home-living',
    tags: ['ac', 'cooling', 'hvac', 'climate', 'air', 'breeze'],
    sound: 'whoosh-launch',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [12, 8.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3, y: 4.2, width: 18, height: 8.6, rx: 2.2 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 8.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 6, y1: 10.2, x2: 18, y2: 10.2 },
          { type: 'circle', cx: 17.5, cy: 7.2, r: 0.85, fillDot: true }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 16.5],
        fillable: false,
        shapes: [
          { type: 'path', d: 'M7.5 15C6.7 16.2 8.3 17.4 7.5 18.8' },
          { type: 'path', d: 'M12 15.2C11.2 16.5 12.8 17.8 12 19.5' },
          { type: 'path', d: 'M16.5 15C15.7 16.2 17.3 17.4 16.5 18.8' }
        ]
      }
    ]
  },
  {
    id: 'radiator-heater',
    name: 'Radiator Heater',
    category: 'home-living',
    tags: ['heater', 'radiator', 'warmth', 'winter', 'heat', 'home'],
    sound: 'metal-clink',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 14.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 3, y1: 11.5, x2: 21, y2: 11.5 },
          { type: 'line', x1: 3, y1: 17.5, x2: 21, y2: 17.5 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 4.5, y: 9.2, width: 2.6, height: 10.8, rx: 1.3 },
          { type: 'rect', x: 8.6, y: 9.2, width: 2.6, height: 10.8, rx: 1.3 },
          { type: 'rect', x: 12.8, y: 9.2, width: 2.6, height: 10.8, rx: 1.3 },
          { type: 'rect', x: 16.9, y: 9.2, width: 2.6, height: 10.8, rx: 1.3 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 5.5],
        fillable: false,
        shapes: [
          { type: 'path', d: 'M8 6.8C7.4 5.8 8.6 4.8 8 3.6' },
          { type: 'path', d: 'M12 6.8C11.4 5.8 12.6 4.8 12 3.6' },
          { type: 'path', d: 'M16 6.8C15.4 5.8 16.6 4.8 16 3.6' }
        ]
      }
    ]
  },
  {
    id: 'bathtub',
    name: 'Bathtub',
    category: 'home-living',
    tags: ['bath', 'tub', 'bathroom', 'soak', 'bubbles', 'spa'],
    sound: 'bubble-pop',
    preset: 'float-bob',
    layers: [
      {
        role: 'secondary',
        pivot: [6, 9],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M5.5 11.5V6.8C5.5 5.4 6.6 4.5 7.9 4.5C9.1 4.5 10 5.3 10.2 6.4' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 15],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M3.5 11.5H20.5V14.2C20.5 16.8 18.4 18.8 15.8 18.8H8.2C5.6 18.8 3.5 16.8 3.5 14.2V11.5Z' },
          { type: 'line', x1: 6.5, y1: 18.8, x2: 5.5, y2: 20.8 },
          { type: 'line', x1: 17.5, y1: 18.8, x2: 18.5, y2: 20.8 }
        ]
      },
      {
        role: 'accent',
        pivot: [15.5, 7],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 14.2, cy: 8.2, r: 1.5 },
          { type: 'circle', cx: 17.4, cy: 6.2, r: 1.1 }
        ]
      }
    ]
  },
  {
    id: 'shower-head',
    name: 'Shower Head',
    category: 'home-living',
    tags: ['shower', 'water', 'bath', 'spray', 'bathroom', 'clean'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'secondary',
        pivot: [7, 6.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M4 11V7.2C4 5 5.8 3.5 8 3.5H11C12.5 3.5 13.8 4.4 14.3 5.8' }
        ]
      },
      {
        role: 'primary',
        pivot: [14.5, 8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M10.4 9.5C11.2 6.8 14 5.5 16.5 6.4C18.5 7.1 19.6 8.9 19.4 10.9L10.4 9.5Z' }
        ]
      },
      {
        role: 'accent',
        pivot: [15, 16],
        fillable: false,
        shapes: [
          { type: 'line', x1: 11.4, y1: 13.2, x2: 10.8, y2: 15.2 },
          { type: 'line', x1: 14.8, y1: 13.6, x2: 14.6, y2: 16.2 },
          { type: 'line', x1: 18.2, y1: 14.2, x2: 18.6, y2: 16.4 },
          { type: 'line', x1: 13, y1: 18, x2: 12.6, y2: 20 },
          { type: 'line', x1: 16.8, y1: 18.4, x2: 17.2, y2: 20.4 }
        ]
      }
    ]
  },
  {
    id: 'faucet-tap',
    name: 'Faucet Tap',
    category: 'home-living',
    tags: ['faucet', 'tap', 'sink', 'water', 'plumbing', 'kitchen'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'secondary',
        pivot: [9, 5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 6, y1: 5, x2: 12, y2: 5 },
          { type: 'line', x1: 9, y1: 5, x2: 9, y2: 8.5 }
        ]
      },
      {
        role: 'primary',
        pivot: [10.5, 11.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M3.5 9.2H13.8C16.8 9.2 18.8 11.2 18.8 14V15H15.5V14C15.5 12.9 14.7 12.2 13.6 12.2H3.5V9.2Z' }
        ]
      },
      {
        role: 'accent',
        pivot: [17.2, 18.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M17.2 16.4C17.2 16.4 19 18.4 19 19.6C19 20.6 18.2 21.4 17.2 21.4C16.2 21.4 15.4 20.6 15.4 19.6C15.4 18.4 17.2 16.4 17.2 16.4Z' }
        ]
      }
    ]
  },
  {
    id: 'washing-machine',
    name: 'Washing Machine',
    category: 'home-living',
    tags: ['laundry', 'washer', 'appliance', 'clean', 'clothes', 'spin'],
    sound: 'bubble-pop',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 4, y: 3, width: 16, height: 18, rx: 2.4 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 5.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 4.5, y1: 7.5, x2: 19.5, y2: 7.5 },
          { type: 'circle', cx: 7.5, cy: 5.3, r: 0.75, fillDot: true },
          { type: 'circle', cx: 10.2, cy: 5.3, r: 0.75, fillDot: true },
          { type: 'line', x1: 14.5, y1: 5.3, x2: 17.2, y2: 5.3 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 14.2],
        fillable: true,
        glass: 'front',
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 14.2, r: 4.3 },
          { type: 'path', d: 'M9 14.4C10 13.4 11 13.4 12 14.4C13 15.4 14 15.4 15 14.4' }
        ]
      }
    ]
  },
  {
    id: 'refrigerator',
    name: 'Refrigerator',
    category: 'home-living',
    tags: ['fridge', 'freezer', 'kitchen', 'appliance', 'cold', 'food'],
    sound: 'soft-thud',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 5.5, y: 3, width: 13, height: 18, rx: 2.2 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 6, y1: 9.5, x2: 18, y2: 9.5 },
          { type: 'line', x1: 8.5, y1: 5.4, x2: 8.5, y2: 7.4 },
          { type: 'line', x1: 8.5, y1: 12, x2: 8.5, y2: 15.5 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 21],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 7.5, y1: 21, x2: 7.5, y2: 21.8 },
          { type: 'line', x1: 16.5, y1: 21, x2: 16.5, y2: 21.8 }
        ]
      }
    ]
  },
  {
    id: 'kitchen-oven',
    name: 'Kitchen Oven',
    category: 'home-living',
    tags: ['oven', 'stove', 'range', 'bake', 'kitchen', 'cooking'],
    sound: 'metal-clink',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 4, y: 3.5, width: 16, height: 17, rx: 2.2 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 6],
        cutout: true,
        shapes: [
          { type: 'line', x1: 4.5, y1: 8.2, x2: 19.5, y2: 8.2 },
          { type: 'circle', cx: 7.5, cy: 5.9, r: 0.75, fillDot: true },
          { type: 'circle', cx: 12, cy: 5.9, r: 0.75, fillDot: true },
          { type: 'circle', cx: 16.5, cy: 5.9, r: 0.75, fillDot: true }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 15],
        fillable: true,
        glass: 'front',
        cutout: true,
        shapes: [
          { type: 'line', x1: 8.5, y1: 10.6, x2: 15.5, y2: 10.6 },
          { type: 'rect', x: 7, y: 12.4, width: 10, height: 5.6, rx: 1.2 }
        ]
      }
    ]
  },
  {
    id: 'toaster',
    name: 'Toaster',
    category: 'home-living',
    tags: ['toaster', 'bread', 'breakfast', 'kitchen', 'appliance', 'toast'],
    sound: 'lid-pop',
    preset: 'peek-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 9],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M7.5 11V7.6C6.4 7.1 6.3 5.2 7.8 4.6C8.8 4.2 10.4 4.2 12 4.2C13.6 4.2 15.2 4.2 16.2 4.6C17.7 5.2 17.6 7.1 16.5 7.6V11Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 15],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3.8, y: 10.5, width: 15.4, height: 9.2, rx: 2.6 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.2, y1: 13.5, x2: 11.2, y2: 13.5 },
          { type: 'circle', cx: 16, cy: 16.5, r: 0.9, fillDot: true }
        ]
      },
      {
        role: 'accent',
        pivot: [20, 14],
        fillable: false,
        shapes: [
          { type: 'line', x1: 19.2, y1: 14, x2: 21.2, y2: 14 }
        ]
      }
    ]
  },
  {
    id: 'kitchen-blender',
    name: 'Kitchen Blender',
    category: 'home-living',
    tags: ['blender', 'smoothie', 'mixer', 'kitchen', 'appliance', 'juice'],
    sound: 'electric-zap',
    preset: 'spin-spring',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M7.5 15.5H15.5L16.8 20.5H6.2L7.5 15.5Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [11.5, 10.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M6.5 6.2H16.5L15.2 15.5H7.8L6.5 6.2Z' },
          { type: 'path', d: 'M16.2 8.2H18.4C19.3 8.2 20 8.9 20 9.8V12.2C20 13.1 19.3 13.8 18.4 13.8H15.6' }
        ]
      },
      {
        role: 'accent',
        pivot: [11.5, 4.8],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M7.8 6.2C7.8 4.8 9.2 3.8 11.5 3.8C13.8 3.8 15.2 4.8 15.2 6.2H7.8Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [11.5, 10.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 10.2, y1: 9.2, x2: 12.8, y2: 9.2 },
          { type: 'line', x1: 10.5, y1: 12, x2: 12.5, y2: 12 }
        ]
      }
    ]
  },
  {
    id: 'wall-clock',
    name: 'Wall Clock',
    category: 'home-living',
    tags: ['clock', 'time', 'watch', 'hours', 'wall', 'schedule'],
    sound: 'tick-mech',
    preset: 'tick-tock',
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
        shapes: [
          { type: 'line', x1: 12, y1: 12, x2: 12, y2: 6.8 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12, y1: 12, x2: 15.8, y2: 14.2 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 1, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'alarm-clock',
    name: 'Alarm Clock',
    category: 'home-living',
    tags: ['alarm', 'wake', 'morning', 'bell', 'clock', 'timer'],
    sound: 'brass-chime',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M4.2 6.8C4.8 4.4 7.2 3.2 9.4 4.2L4.2 6.8Z' },
          { type: 'path', d: 'M19.8 6.8C19.2 4.4 16.8 3.2 14.6 4.2L19.8 6.8Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 13, r: 7.4 },
          { type: 'line', x1: 6.8, y1: 19, x2: 5.4, y2: 20.8 },
          { type: 'line', x1: 17.2, y1: 19, x2: 18.6, y2: 20.8 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 13],
        cutout: true,
        shapes: [
          { type: 'polyline', points: '12,8.8 12,13 15,14.8' }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 3.5],
        fillable: false,
        shapes: [
          { type: 'line', x1: 12, y1: 3.2, x2: 12, y2: 5.2 }
        ]
      }
    ]
  },
  {
    id: 'calendar-day',
    name: 'Day Calendar',
    category: 'home-living',
    tags: ['calendar', 'date', 'day', 'planner', 'schedule', 'desk'],
    sound: 'paper-rustle',
    preset: 'flip-turn',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 8, y1: 3, x2: 8, y2: 6.2 },
          { type: 'line', x1: 16, y1: 3, x2: 16, y2: 6.2 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3.8, y: 5, width: 16.4, height: 15.5, rx: 2.5 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 13],
        cutout: true,
        shapes: [
          { type: 'line', x1: 4.2, y1: 9.8, x2: 19.8, y2: 9.8 },
          { type: 'circle', cx: 8.5, cy: 13.5, r: 0.9, fillDot: true },
          { type: 'circle', cx: 12, cy: 13.5, r: 0.9, fillDot: true },
          { type: 'circle', cx: 15.5, cy: 13.5, r: 0.9, fillDot: true },
          { type: 'circle', cx: 8.5, cy: 17, r: 0.9, fillDot: true },
          { type: 'circle', cx: 12, cy: 17, r: 0.9, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'vanity-mirror',
    name: 'Vanity Mirror',
    category: 'home-living',
    tags: ['mirror', 'vanity', 'glass', 'reflection', 'decor', 'bedroom'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M5.5 11C5.5 15.2 8.4 18 12 18C15.6 18 18.5 15.2 18.5 11' },
          { type: 'line', x1: 12, y1: 18, x2: 12, y2: 20.8 },
          { type: 'line', x1: 8.5, y1: 20.8, x2: 15.5, y2: 20.8 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 10],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'ellipse', cx: 12, cy: 10, rx: 5.2, ry: 6.4 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 10],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.5, y1: 8.5, x2: 12.2, y2: 5.8 },
          { type: 'line', x1: 10.6, y1: 11.4, x2: 14.2, y2: 7.8 }
        ]
      }
    ]
  },
  {
    id: 'framed-art',
    name: 'Framed Art',
    category: 'home-living',
    tags: ['frame', 'art', 'painting', 'wall', 'gallery', 'decor'],
    sound: 'wood-tap',
    preset: 'pendulum',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 3.2],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'polyline', points: '8,7 12,3.4 16,7' },
          { type: 'circle', cx: 12, cy: 3.4, r: 0.85, fillDot: true }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 3.4],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 4, y: 7, width: 16, height: 13.5, rx: 2 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 3.4],
        cutout: true,
        shapes: [
          { type: 'polyline', points: '6.2,17.5 10.2,13 13.2,15.8 15.6,13.6 18,17.5' },
          { type: 'circle', cx: 15.2, cy: 10.4, r: 1.1, fillDot: true }
        ]
      }
    ]
  },
  {
    id: 'potted-plant',
    name: 'Potted Plant',
    category: 'home-living',
    tags: ['plant', 'houseplant', 'pot', 'leaves', 'botanical', 'indoor'],
    sound: 'paper-rustle',
    preset: 'swing-lag',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M12 13C11.5 9.2 8.8 6.4 5.2 6.8C5.4 10.2 8.2 12.6 12 13Z' },
          { type: 'path', d: 'M12 13C12.5 9.2 15.2 6.4 18.8 6.8C18.6 10.2 15.8 12.6 12 13Z' }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M12 12.5C10.2 9.4 10.2 5.4 12 3.2C13.8 5.4 13.8 9.4 12 12.5Z' }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 17],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M7 13.2H17L15.6 19.6C15.4 20.3 14.8 20.8 14 20.8H10C9.2 20.8 8.6 20.3 8.4 19.6L7 13.2Z' }
        ]
      }
    ]
  },
  {
    id: 'wax-candle',
    name: 'Wax Candle',
    category: 'home-living',
    tags: ['candle', 'wax', 'flame', 'cozy', 'aroma', 'light'],
    sound: 'sparkle-chime',
    preset: 'float-bob',
    layers: [
      {
        role: 'accent',
        pivot: [12, 9.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M12 3.2C12 3.2 14.6 5.8 14.6 7.8C14.6 9.2 13.4 10.2 12 10.2C10.6 10.2 9.4 9.2 9.4 7.8C9.4 5.8 12 3.2 12 3.2Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 15.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 7.5, y: 11.4, width: 9, height: 9.2, rx: 1.8 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M8 14.2C9.5 15.2 10.5 14 11.4 15.6C12 16.6 13.4 16.2 13.8 14.6C14.2 13.4 15.2 13.8 16 14.2' }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 20.8],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 5.5, y1: 20.8, x2: 18.5, y2: 20.8 }
        ]
      }
    ]
  },
  {
    id: 'fireplace',
    name: 'Fireplace',
    category: 'home-living',
    tags: ['fireplace', 'hearth', 'fire', 'cozy', 'winter', 'warm'],
    sound: 'soft-thud',
    preset: 'spark-burst',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5.2],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3, y: 4.2, width: 18, height: 2.6, rx: 1.1 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 13.8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M4.5 7H19.5V20H4.5V7Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.5],
        cutout: true,
        fillable: true,
        shapes: [
          { type: 'path', d: 'M8 20V14.5C8 12.2 9.8 10.5 12 10.5C14.2 10.5 16 12.2 16 14.5V20H8Z' }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 17.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M12 13C12 13 14.2 15.2 14.2 17C14.2 18.3 13.2 19.2 12 19.2C10.8 19.2 9.8 18.3 9.8 17C9.8 15.2 12 13 12 13Z' }
        ]
      }
    ]
  },
  {
    id: 'coat-hanger',
    name: 'Coat Hanger',
    category: 'home-living',
    tags: ['hanger', 'closet', 'wardrobe', 'clothes', 'laundry', 'fashion'],
    sound: 'metal-clink',
    preset: 'pendulum',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M10 6.5C10 5.2 10.9 4.2 12 4.2C13.2 4.2 14.1 5.1 14.1 6.3C14.1 7.6 12 8.2 12 9.6' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 9.6],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M12 9.8L20 15.4C21 16.1 20.5 17.8 19.2 17.8H4.8C3.5 17.8 3 16.1 4 15.4L12 9.8Z' }
        ]
      }
    ]
  },
  {
    id: 't-shirt',
    name: 'T-Shirt',
    category: 'home-living',
    tags: ['shirt', 'tee', 'clothing', 'apparel', 'wardrobe', 'casual'],
    sound: 'paper-rustle',
    preset: 'float-bob',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M8.5 4.2L4 6.2C3.3 6.5 3 7.3 3.2 8L4.4 11.4C4.7 12.1 5.5 12.4 6.2 12.1L7.5 11.5V18.8C7.5 19.8 8.3 20.5 9.2 20.5H14.8C15.7 20.5 16.5 19.8 16.5 18.8V11.5L17.8 12.1C18.5 12.4 19.3 12.1 19.6 11.4L20.8 8C21 7.3 20.7 6.5 20 6.2L15.5 4.2C14.6 5.6 13.4 6.2 12 6.2C10.6 6.2 9.4 5.6 8.5 4.2Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M9.2 6.4C10.2 7.5 13.8 7.5 14.8 6.4' },
          { type: 'line', x1: 13.2, y1: 11.2, x2: 15, y2: 11.2 }
        ]
      }
    ]
  },
  {
    id: 'sneaker-shoe',
    name: 'Sneaker',
    category: 'home-living',
    tags: ['shoe', 'sneaker', 'footwear', 'running', 'trainer', 'walk'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M4.2 15.8V9.2C4.2 8.2 5.2 7.6 6.1 8.1C7.6 9 9.5 9 11 7.8L13.5 11.5C15.6 12.2 18.2 12.8 19.8 14C20.5 14.5 20.8 15.1 20.8 15.8H4.2Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 13],
        cutout: true,
        shapes: [
          { type: 'line', x1: 11.2, y1: 10.6, x2: 12.8, y2: 9.8 },
          { type: 'line', x1: 12.4, y1: 12.4, x2: 14, y2: 11.6 }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 17.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.5, y: 15.8, width: 17.6, height: 2.8, rx: 1.4 }
        ]
      }
    ]
  },
  {
    id: 'eyeglasses',
    name: 'Eyeglasses',
    category: 'home-living',
    tags: ['glasses', 'spectacles', 'reading', 'vision', 'eyewear', 'frames'],
    sound: 'shutter-click',
    preset: 'blink-wink',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 11],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M3.2 12L5 7.2C5.3 6.4 6 6 6.8 6' },
          { type: 'path', d: 'M20.8 12L19 7.2C18.7 6.4 18 6 17.2 6' },
          { type: 'path', d: 'M10.2 13.5C11 12.5 13 12.5 13.8 13.5' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 6.8, cy: 14.2, r: 3.5 },
          { type: 'circle', cx: 17.2, cy: 14.2, r: 3.5 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14],
        cutout: true,
        shapes: [
          { type: 'line', x1: 5.4, y1: 13.5, x2: 6.8, y2: 12.2 },
          { type: 'line', x1: 15.8, y1: 13.5, x2: 17.2, y2: 12.2 }
        ]
      }
    ]
  },
  {
    id: 'umbrella-stand',
    name: 'Umbrella Stand',
    category: 'home-living',
    tags: ['umbrella', 'entryway', 'rain', 'stand', 'hallway', 'storage'],
    sound: 'wood-tap',
    preset: 'swing-lag',
    layers: [
      {
        role: 'primary',
        pivot: [11, 11],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M11.5 12.5V5.5C11.5 4.1 12.6 3.2 13.9 3.2C15.1 3.2 16 4.1 16 5.3' },
          { type: 'path', d: 'M8.5 12.5L10.8 7.2C11.1 6.6 11.9 6.6 12.2 7.2L14.5 12.5H8.5Z' }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 16.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 7, y: 12.2, width: 10, height: 8.6, rx: 1.8 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 16.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.5, y1: 15.5, x2: 14.5, y2: 15.5 }
        ]
      }
    ]
  },
  {
    id: 'house-key',
    name: 'House Key',
    category: 'home-living',
    tags: ['key', 'house', 'home', 'lock', 'access', 'security'],
    sound: 'metal-clink',
    preset: 'spin-spring',
    layers: [
      {
        role: 'secondary',
        pivot: [7.8, 12],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M12.2 12H20.5V15.2' },
          { type: 'line', x1: 17.2, y1: 12, x2: 17.2, y2: 14.5 }
        ]
      },
      {
        role: 'primary',
        pivot: [7.8, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 7.8, cy: 12, r: 4.5 }
        ]
      },
      {
        role: 'detail',
        pivot: [7.8, 12],
        cutout: true,
        fillable: true,
        shapes: [
          { type: 'circle', cx: 7.2, cy: 12, r: 1.4 }
        ]
      }
    ]
  },
  {
    id: 'mailbox',
    name: 'Mailbox',
    category: 'home-living',
    tags: ['mailbox', 'post', 'letter', 'delivery', 'home', 'flag'],
    sound: 'lid-pop',
    preset: 'hinge-open',
    layers: [
      {
        role: 'accent',
        pivot: [12, 18.5],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 15.5, x2: 12, y2: 21 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 11],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M4 11.2C4 8.2 6.4 6 9.4 6H15.8C18.5 6 20.5 8.2 20.5 10.9V14.5C20.5 15.2 19.9 15.8 19.2 15.8H5.2C4.5 15.8 4 15.2 4 14.5V11.2Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [8, 11.5],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M10.2 15.5V10.8C10.2 8.4 8.8 6.5 7 6.5' },
          { type: 'line', x1: 6.2, y1: 11.2, x2: 8.2, y2: 11.2 }
        ]
      },
      {
        role: 'secondary',
        pivot: [15.5, 11.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M15.5 11.5V4.2H18.5V6.6H15.5' }
        ]
      }
    ]
  },
  {
    id: 'trash-pedal',
    name: 'Pedal Bin',
    category: 'home-living',
    tags: ['trash', 'bin', 'garbage', 'pedal', 'waste', 'kitchen'],
    sound: 'lid-pop',
    preset: 'lid-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [6.5, 7.2],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M6 7.4C6 5.4 8.5 4 12 4C15.5 4 18 5.4 18 7.4H6Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M6.8 8.2H17.2L16.2 18.8C16.1 19.8 15.2 20.5 14.2 20.5H9.8C8.8 20.5 7.9 19.8 7.8 18.8L6.8 8.2Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14],
        cutout: true,
        shapes: [
          { type: 'line', x1: 10.2, y1: 11.2, x2: 10.5, y2: 17.5 },
          { type: 'line', x1: 13.8, y1: 11.2, x2: 13.5, y2: 17.5 }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 20.5],
        fillable: false,
        shapes: [
          { type: 'line', x1: 10.5, y1: 21, x2: 13.5, y2: 21 }
        ]
      }
    ]
  },
  {
    id: 'bookshelf',
    name: 'Bookshelf',
    category: 'home-living',
    tags: ['bookshelf', 'bookcase', 'library', 'books', 'shelf', 'study'],
    sound: 'wood-tap',
    preset: 'double-thump',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 4, y: 3.5, width: 16, height: 17, rx: 2 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 6.4, y: 5.5, width: 2.8, height: 5.8, rx: 0.7 },
          { type: 'rect', x: 9.8, y: 6.2, width: 2.8, height: 5.1, rx: 0.7 },
          { type: 'rect', x: 14.8, y: 13.4, width: 2.8, height: 5.1, rx: 0.7 },
          { type: 'rect', x: 11.4, y: 12.8, width: 2.8, height: 5.7, rx: 0.7 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 4.5, y1: 11.8, x2: 19.5, y2: 11.8 },
          { type: 'line', x1: 14.2, y1: 6.4, x2: 16.5, y2: 11.2 },
          { type: 'line', x1: 6.8, y1: 14.2, x2: 9.2, y2: 18.2 }
        ]
      }
    ]
  }
];
