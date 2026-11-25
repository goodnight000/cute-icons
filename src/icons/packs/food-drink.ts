import type { IconDef } from '../../types';

export const FOOD_DRINK_ICONS: IconDef[] = [
  {
    id: 'coffee-cup',
    name: 'Coffee Cup',
    category: 'food-drink',
    tags: ['coffee', 'espresso', 'cafe', 'morning', 'latte', 'hot'],
    sound: 'water-drop',
    preset: 'peek-pop',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [11.5, 19.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.8, y: 18.5, width: 15.4, height: 2.2, rx: 1.1 },
        ],
      },
      {
        role: 'primary',
        pivot: [11, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.8 9.2h11.6v4.6a4.7 4.7 0 0 1-4.7 4.7H9.5a4.7 4.7 0 0 1-4.7-4.7V9.2Z',
          },
          {
            type: 'path',
            d: 'M16.4 10.4h1.9a2.5 2.5 0 0 1 0 5h-2.1',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [10.6, 6],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M8.5 6.8c0-1.2 1-1.6 1-2.8' },
          { type: 'path', d: 'M12.5 6.8c0-1.2 1-1.6 1-2.8' },
        ],
      },
    ],
  },

  {
    id: 'tea-mug',
    name: 'Tea Mug',
    category: 'food-drink',
    tags: ['tea', 'mug', 'herbal', 'steep', 'cozy', 'drink'],
    sound: 'water-drop',
    preset: 'swing-lag',
    spring: { stiffness: 280, damping: 14 },
    layers: [
      {
        role: 'primary',
        pivot: [10.5, 14],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 7.8h11.4v8.2a3.8 3.8 0 0 1-3.8 3.8H8.3a3.8 3.8 0 0 1-3.8-3.8V7.8Z',
          },
          {
            type: 'path',
            d: 'M15.9 9.5h2.2a2.6 2.6 0 0 1 0 5.2h-2.2',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [10.2, 8],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 10.2, y1: 7.8, x2: 10.2, y2: 12.2 },
          { type: 'rect', x: 8.3, y: 12.2, width: 3.8, height: 3.8, rx: 0.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [10.2, 4.8],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M9.8 5.6c0-1.1 1-1.5 1-2.5' },
        ],
      },
    ],
  },

  {
    id: 'wine-glass',
    name: 'Wine Glass',
    category: 'food-drink',
    tags: ['wine', 'drink', 'cheers', 'dinner', 'celebrate', 'bar'],
    sound: 'metal-clink',
    preset: 'tilt-pour',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 14, x2: 12, y2: 20.4 },
          { type: 'line', x1: 8.2, y1: 20.4, x2: 15.8, y2: 20.4 },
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
            d: 'M7.5 3.6h9l0.6 4.7a5.1 5.1 0 0 1-10.2 0l0.6-4.7Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 9.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M7.4 8.6c1.5 0.9 3.1-0.9 4.6 0s3.1 0.9 4.6 0' },
        ],
      },
    ],
  },

  {
    id: 'beer-mug',
    name: 'Beer Mug',
    category: 'food-drink',
    tags: ['beer', 'ale', 'pub', 'cheers', 'foam', 'pint'],
    sound: 'bubble-pop',
    preset: 'bounce-squash',
    spring: { stiffness: 320, damping: 14 },
    layers: [
      {
        role: 'primary',
        pivot: [10.5, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 4.8, y: 8.6, width: 11, height: 12, rx: 2 },
          { type: 'path', d: 'M15.8 10.6h2.3a2.4 2.4 0 0 1 0 4.8h-2.3' },
        ],
      },
      {
        role: 'accent',
        pivot: [10.3, 6.8],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M5.3 8.8a2.5 2.5 0 0 1 1.6-4.1 3 3 0 0 1 5.4-0.6 2.6 2.6 0 0 1 3.8 2.9 2.2 2.2 0 0 1-0.4 1.8H5.3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [10.3, 14.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 8.3, y1: 11.4, x2: 8.3, y2: 17.8 },
          { type: 'line', x1: 12.3, y1: 11.4, x2: 12.3, y2: 17.8 },
        ],
      },
    ],
  },

  {
    id: 'cocktail',
    name: 'Cocktail',
    category: 'food-drink',
    tags: ['martini', 'bar', 'drink', 'party', 'olive', 'lounge'],
    sound: 'metal-clink',
    preset: 'wiggle-ring',
    spring: { stiffness: 330, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 17],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 13.5, x2: 12, y2: 20.5 },
          { type: 'line', x1: 8, y1: 20.5, x2: 16, y2: 20.5 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 9.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 5.4h15a0.8 0.8 0 0 1 0.6 1.3L12.6 14a0.8 0.8 0 0 1-1.2 0L3.9 6.7a0.8 0.8 0 0 1 0.6-1.3Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [14.5, 7],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12.6, y1: 9.2, x2: 18.8, y2: 3.3 },
          { type: 'circle', cx: 14.8, cy: 7.1, r: 1.7 },
        ],
      },
    ],
  },

  {
    id: 'glass-bottle',
    name: 'Glass Bottle',
    category: 'food-drink',
    tags: ['bottle', 'soda', 'drink', 'beverage', 'water', 'glass'],
    sound: 'lid-pop',
    preset: 'tilt-pour',
    spring: { stiffness: 320, damping: 15 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 4.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 9.8, y: 3, width: 4.4, height: 2.3, rx: 0.9 },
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
            d: 'M10.3 5.3h3.4v2.9c0 0.8 0.5 1.5 1.2 2a3.3 3.3 0 0 1 1.4 2.7v5.7a2.2 2.2 0 0 1-2.2 2.2H9.9a2.2 2.2 0 0 1-2.2-2.2v-5.7a3.3 3.3 0 0 1 1.4-2.7c0.7-0.5 1.2-1.2 1.2-2V5.3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15],
        cutout: true,
        shapes: [
          { type: 'rect', x: 9.4, y: 13.2, width: 5.2, height: 4.4, rx: 0.9 },
        ],
      },
    ],
  },

  {
    id: 'milk-carton',
    name: 'Milk Carton',
    category: 'food-drink',
    tags: ['milk', 'dairy', 'breakfast', 'carton', 'drink', 'calcium'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    spring: { stiffness: 310, damping: 15 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7.5 5.2h9l1.5 3.6H6l1.5-3.6Z',
          },
          { type: 'rect', x: 7.5, y: 3.2, width: 9, height: 2, rx: 0.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 6, y: 8.8, width: 12, height: 12, rx: 1.8 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12.2, y1: 8.8, x2: 12.2, y2: 20.6 },
          { type: 'circle', cx: 9.1, cy: 14.5, r: 1.4 },
        ],
      },
    ],
  },

  {
    id: 'pizza-slice',
    name: 'Pizza Slice',
    category: 'food-drink',
    tags: ['pizza', 'pepperoni', 'cheese', 'italian', 'fast-food', 'slice'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    spring: { stiffness: 330, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.4 7.4a14.2 14.2 0 0 1 15.2 0l-1.1 2.4a11.5 11.5 0 0 0-13 0L4.4 7.4Z',
          },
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
            d: 'M5.5 9.8a11.5 11.5 0 0 1 13 0L12.9 20.2a1 1 0 0 1-1.8 0L5.5 9.8Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 10, cy: 11.8, r: 1.25, fillDot: true },
          { type: 'circle', cx: 14.1, cy: 12.4, r: 1.15, fillDot: true },
          { type: 'circle', cx: 11.8, cy: 15.9, r: 1.15, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'burger',
    name: 'Burger',
    category: 'food-drink',
    tags: ['hamburger', 'cheeseburger', 'fast-food', 'lunch', 'sandwich', 'grill'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    spring: { stiffness: 320, damping: 13 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 8.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.2 11a7.8 5.8 0 0 1 15.6 0H4.2Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 16.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 4, y: 13.6, width: 16, height: 2.7, rx: 1.3 },
          {
            type: 'path',
            d: 'M4.8 16.5h14.4v1.1a2.6 2.6 0 0 1-2.6 2.6H7.4a2.6 2.6 0 0 1-2.6-2.6v-1.1Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12.3],
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M3.8 12.2c1.2 1 2.4-1 3.6 0s2.4 1 3.6 0 2.4-1 3.6 0 2.4 1 3.6 0 1.4-0.5 2 0',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 8.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9.2, cy: 7.8, r: 0.65, fillDot: true },
          { type: 'circle', cx: 12, cy: 7.1, r: 0.65, fillDot: true },
          { type: 'circle', cx: 14.8, cy: 7.9, r: 0.65, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'taco',
    name: 'Taco',
    category: 'food-drink',
    tags: ['taco', 'mexican', 'tortilla', 'street-food', 'lunch', 'fiesta'],
    sound: 'soft-thud',
    preset: 'wiggle-ring',
    spring: { stiffness: 330, damping: 14 },
    layers: [
      {
        role: 'accent',
        pivot: [12, 9.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M5.2 11.4a3.2 3.2 0 0 1 4.4-2.6 3.5 3.5 0 0 1 5.6-0.4 3 3 0 0 1 3.7 3',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.6 16.5a8.4 7.8 0 0 1 16.8 0 2.2 2.2 0 0 1-2.2 2.2H5.8a2.2 2.2 0 0 1-2.2-2.2Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 8.8, cy: 14.8, r: 0.75, fillDot: true },
          { type: 'circle', cx: 12.2, cy: 13.4, r: 0.75, fillDot: true },
          { type: 'circle', cx: 15.2, cy: 15.3, r: 0.75, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'sushi-roll',
    name: 'Sushi Roll',
    category: 'food-drink',
    tags: ['sushi', 'maki', 'japanese', 'rice', 'fish', 'chopsticks'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    spring: { stiffness: 320, damping: 15 },
    layers: [
      {
        role: 'secondary',
        pivot: [15, 7],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 6.2, y1: 6.2, x2: 20.5, y2: 4 },
          { type: 'line', x1: 6.8, y1: 9.2, x2: 20.8, y2: 7.4 },
        ],
      },
      {
        role: 'primary',
        pivot: [10.8, 15.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.8 13.2a6 3.1 0 0 1 12 0v4.3a6 3.1 0 0 1-12 0v-4.3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [10.8, 13.2],
        cutout: true,
        shapes: [
          { type: 'ellipse', cx: 10.8, cy: 13.2, rx: 4.1, ry: 1.7 },
        ],
      },
      {
        role: 'accent',
        pivot: [10.8, 13.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'ellipse', cx: 10.8, cy: 13.2, rx: 1.6, ry: 0.75 },
        ],
      },
    ],
  },

  {
    id: 'ramen-bowl',
    name: 'Ramen Bowl',
    category: 'food-drink',
    tags: ['ramen', 'noodles', 'soup', 'japanese', 'bowl', 'hot'],
    sound: 'water-drop',
    preset: 'peek-pop',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 8],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 9.5, y1: 4.5, x2: 20.4, y2: 4.5 },
          { type: 'line', x1: 9.5, y1: 7.4, x2: 20.4, y2: 6.4 },
          { type: 'path', d: 'M11.2 7.4v4.4' },
          { type: 'path', d: 'M14.2 7.1v4.7' },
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
            d: 'M3.6 11.8h16.8a8.4 7.8 0 0 1-16.8 0Z',
          },
          { type: 'rect', x: 8.6, y: 18.8, width: 6.8, height: 1.8, rx: 0.9 },
        ],
      },
      {
        role: 'accent',
        pivot: [7, 8],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M6.2 9.2c0-1.1 1-1.6 1-2.8' },
          { type: 'line', x1: 6.5, y1: 14.8, x2: 17.5, y2: 14.8 },
        ],
      },
    ],
  },

  {
    id: 'layer-cake',
    name: 'Layer Cake',
    category: 'food-drink',
    tags: ['cake', 'birthday', 'dessert', 'frosting', 'celebrate', 'sweet'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    spring: { stiffness: 310, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 20],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 3.5, y1: 20.2, x2: 20.5, y2: 20.2 },
          { type: 'line', x1: 12, y1: 7.5, x2: 12, y2: 10.6 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 15.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 4.8, y: 10.6, width: 14.4, height: 9.4, rx: 2.2 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15],
        cutout: true,
        shapes: [
          {
            type: 'path',
            d: 'M5.2 14.4c1.5 1.3 2.9 1.3 4.4 0 1.6 1.3 3.2 1.3 4.8 0 1.5 1.3 2.9 1.3 4.4 0',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 5.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.2c1.2 1.4 1.6 2.3 1.6 3.1a1.6 1.6 0 0 1-3.2 0c0-0.8 0.4-1.7 1.6-3.1Z',
          },
        ],
      },
    ],
  },

  {
    id: 'cupcake',
    name: 'Cupcake',
    category: 'food-drink',
    tags: ['cupcake', 'muffin', 'bakery', 'dessert', 'frosting', 'sweet'],
    sound: 'bubble-pop',
    preset: 'peek-pop',
    spring: { stiffness: 320, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 16.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6.2 13.2h11.6l-1.3 6a1.8 1.8 0 0 1-1.8 1.4H9.3a1.8 1.8 0 0 1-1.8-1.4l-1.3-6Z',
          },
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
            d: 'M6.3 13.2a2.4 2.4 0 0 1-0.6-4.6 4.4 4.4 0 0 1 4.1-3.2h4.4a4.4 4.4 0 0 1 4.1 3.2 2.4 2.4 0 0 1-0.6 4.6H6.3Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 4.4],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 4.6, r: 1.5 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 17],
        cutout: true,
        shapes: [
          { type: 'line', x1: 10.2, y1: 15.2, x2: 10.6, y2: 18.8 },
          { type: 'line', x1: 13.8, y1: 15.2, x2: 13.4, y2: 18.8 },
        ],
      },
    ],
  },

  {
    id: 'donut',
    name: 'Donut',
    category: 'food-drink',
    tags: ['donut', 'doughnut', 'sweet', 'bakery', 'pastry', 'sprinkles'],
    sound: 'bubble-pop',
    preset: 'spin-spring',
    spring: { stiffness: 290, damping: 14 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 8.3 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 2.9 },
          { type: 'line', x1: 8.4, y1: 7.4, x2: 9.7, y2: 6.8 },
          { type: 'line', x1: 14.5, y1: 6.9, x2: 15.7, y2: 7.8 },
          { type: 'line', x1: 16.4, y1: 12.1, x2: 17.3, y2: 13.2 },
          { type: 'line', x1: 7.1, y1: 13.4, x2: 8, y2: 14.4 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M4.4 13.4c1.5 1.1 2.8-0.9 4.3 0.2M15.3 13.6c1.5-1.1 2.8 0.9 4.3-0.2',
          },
        ],
      },
    ],
  },

  {
    id: 'cookie',
    name: 'Cookie',
    category: 'food-drink',
    tags: ['cookie', 'biscuit', 'snack', 'chocolate', 'dessert', 'privacy'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    spring: { stiffness: 340, damping: 15 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.5a8.5 8.5 0 1 0 8.5 8.5 2.7 2.7 0 0 1-3.4-3.4 2.7 2.7 0 0 1-3.4-3.4A2.7 2.7 0 0 1 12 3.5Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 8.6, cy: 9.2, r: 1, fillDot: true },
          { type: 'circle', cx: 11.4, cy: 13.4, r: 1.05, fillDot: true },
          { type: 'circle', cx: 15.4, cy: 14.5, r: 0.95, fillDot: true },
          { type: 'circle', cx: 8.2, cy: 15.2, r: 0.9, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [18.5, 5.5],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 18.6, cy: 5.1, r: 0.8, fillDot: true },
          { type: 'circle', cx: 20.3, cy: 7.4, r: 0.65, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'croissant',
    name: 'Croissant',
    category: 'food-drink',
    tags: ['croissant', 'bakery', 'pastry', 'french', 'breakfast', 'bread'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.2 15.6c-1.1-2.5 0.5-6.6 3.5-9.2 3-2.6 7.3-3.1 9.8-1.4 2.5 1.7 3.3 5.2 2.4 7.7-0.8 2.2-2.7 2.4-4 1.3-1-0.9-1.9-2.8-4.4-2.5-2.4 0.3-3.4 2.4-4.2 3.8-0.9 1.6-2.4 1.8-3.1 0.3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M8.4 6.7c1.6 1.5 2.4 3.2 2.6 5.1' },
          { type: 'path', d: 'M13.5 5.3c0.3 2.2-0.1 4.1-1 5.9' },
          { type: 'path', d: 'M5.6 10.6c1.8 0.5 3.1 1.4 4.1 2.7' },
        ],
      },
    ],
  },

  {
    id: 'bread-loaf',
    name: 'Bread Loaf',
    category: 'food-drink',
    tags: ['bread', 'toast', 'bakery', 'loaf', 'breakfast', 'slice'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 13.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5.8 11.4A3.5 3.5 0 0 1 6.8 5.2h10.4a3.5 3.5 0 0 1 1 6.2v6.8a2.2 2.2 0 0 1-2.2 2.2H8a2.2 2.2 0 0 1-2.2-2.2v-6.8Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M9 11.2l1.6-2.2' },
          { type: 'path', d: 'M13.4 11.2l1.6-2.2' },
          { type: 'rect', x: 8.6, y: 13.6, width: 6.8, height: 4.1, rx: 1.2 },
        ],
      },
    ],
  },

  {
    id: 'apple-fruit',
    name: 'Apple',
    category: 'food-drink',
    tags: ['apple', 'fruit', 'healthy', 'produce', 'snack', 'orchard'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    spring: { stiffness: 330, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 7],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M12 7.8c0-2.1 0.8-3.5 2.2-4.4' },
          {
            type: 'path',
            d: 'M12.5 5.8c0.6-2 2.4-2.8 4.4-2.4-0.3 2-1.8 3.2-4.4 2.4Z',
          },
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
            d: 'M12 8.4c-1.8-1.4-4.7-1.2-6.1 0.8-1.7 2.4-1.3 6.6 0.8 9.2 1.3 1.7 2.9 2.4 4.2 1.8 0.7-0.3 1.5-0.3 2.2 0 1.3 0.6 2.9-0.1 4.2-1.8 2.1-2.6 2.5-6.8 0.8-9.2-1.4-2-4.3-2.2-6.1-0.8Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [8.5, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M7.8 11.4a3.8 3.8 0 0 0 0.6 3.5' },
        ],
      },
    ],
  },

  {
    id: 'cherries',
    name: 'Cherries',
    category: 'food-drink',
    tags: ['cherry', 'fruit', 'berry', 'sweet', 'summer', 'produce'],
    sound: 'bubble-pop',
    preset: 'swing-lag',
    spring: { stiffness: 280, damping: 13 },
    layers: [
      {
        role: 'secondary',
        pivot: [12.5, 4.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M8 13.5c0.4-3.7 2.2-7 5-9.5' },
          { type: 'path', d: 'M15.8 14.5c0.2-3.5-0.8-7.4-2.8-10.5' },
          {
            type: 'path',
            d: 'M13.4 4.2c2.1-0.7 4.2 0.2 5.2 2-2 0.8-4.2 0.2-5.2-2Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 16.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 8, cy: 16.4, r: 3.8 },
          { type: 'circle', cx: 15.8, cy: 17, r: 3.6 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 16.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 6.9, cy: 15.3, r: 0.75, fillDot: true },
          { type: 'circle', cx: 14.8, cy: 15.9, r: 0.7, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'lemon',
    name: 'Lemon',
    category: 'food-drink',
    tags: ['lemon', 'citrus', 'sour', 'fruit', 'fresh', 'zest'],
    sound: 'water-drop',
    preset: 'wiggle-ring',
    spring: { stiffness: 320, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [17, 6.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M16.2 7.2c-0.3-2.2 1.2-3.9 3.6-3.8 0.1 2.3-1.5 3.9-3.6 3.8Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [11.5, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M17.8 6.8c1.5 1.8 1.5 6.4-2.1 10s-8.2 3.6-10 2.1c-0.7-0.6-1.5-0.9-1.9-1.3-0.4-0.4-0.1-1.2 0.4-1.8 0.3-2.5 1.7-5.6 4.1-8 2.4-2.4 5.5-3.8 8-4.1 0.6-0.5 1.4-0.8 1.8-0.4 0.4 0.4 0.3 2.5-0.3 3.5Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [11.5, 13],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M8.2 12.2a5.5 5.5 0 0 1 4-4' },
          { type: 'circle', cx: 13.6, cy: 14.8, r: 0.65, fillDot: true },
          { type: 'circle', cx: 11.4, cy: 16.4, r: 0.65, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'watermelon',
    name: 'Watermelon',
    category: 'food-drink',
    tags: ['watermelon', 'melon', 'fruit', 'summer', 'juicy', 'slice'],
    sound: 'water-drop',
    preset: 'bounce-squash',
    spring: { stiffness: 320, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 14],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3.5 10.6a9.2 9.2 0 0 0 17 0l-2-0.8a7 7 0 0 1-13 0l-2 0.8Z',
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
            d: 'M5.2 9.8h13.6a7 7 0 0 1-13.6 0Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9.2, cy: 12.2, r: 0.75, fillDot: true },
          { type: 'circle', cx: 12, cy: 13.8, r: 0.75, fillDot: true },
          { type: 'circle', cx: 14.8, cy: 12.2, r: 0.75, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'carrot',
    name: 'Carrot',
    category: 'food-drink',
    tags: ['carrot', 'vegetable', 'healthy', 'garden', 'produce', 'crunch'],
    sound: 'wood-tap',
    preset: 'float-bob',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [16.5, 7.5],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M16.2 7.8c0.3-2.1 1.4-3.6 3.2-4.2' },
          { type: 'path', d: 'M16.2 7.8c2.1-0.3 3.6-1.4 4.2-3.2' },
          { type: 'path', d: 'M16.2 7.8c1.9 0.6 3.5 0.3 4.6-0.9' },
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
            d: 'M13.5 6.8a3.2 3.2 0 0 1 4.5 4.5l-9.9 8.7a1.5 1.5 0 0 1-2.1-2.1l7.5-11.1Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [11, 13],
        cutout: true,
        shapes: [
          { type: 'line', x1: 11.4, y1: 10.4, x2: 13.6, y2: 12.6 },
          { type: 'line', x1: 9.1, y1: 13.5, x2: 10.9, y2: 15.3 },
        ],
      },
    ],
  },

  {
    id: 'chili-pepper',
    name: 'Chili Pepper',
    category: 'food-drink',
    tags: ['chili', 'spicy', 'hot', 'pepper', 'jalapeno', 'flavor'],
    sound: 'sparkle-chime',
    preset: 'wiggle-ring',
    spring: { stiffness: 380, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [16, 6.5],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M15.4 7.5c0.8-1.9 2.3-3.1 4.2-3.3' },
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
            d: 'M13.8 7.5c1.7-0.8 3.8 0.3 4.1 2.2 0.6 3.9-2 8.2-6.1 10-2.6 1.1-5.8 0.9-7.5-0.6-0.6-0.5-0.3-1.4 0.5-1.5 2.7-0.3 5.2-1.8 6.4-4.7 0.7-1.6 1-4.6 2.6-5.4Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 13],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M14.7 11.1a6.4 6.4 0 0 1-3.3 5.1' },
        ],
      },
      {
        role: 'accent',
        pivot: [6.5, 8],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 6.4, y1: 6.6, x2: 7.4, y2: 8.1 },
          { type: 'line', x1: 4.5, y1: 9.6, x2: 6.2, y2: 10.2 },
        ],
      },
    ],
  },

  {
    id: 'fried-egg',
    name: 'Fried Egg',
    category: 'food-drink',
    tags: ['egg', 'breakfast', 'brunch', 'sunny', 'protein', 'cook'],
    sound: 'bubble-pop',
    preset: 'bounce-squash',
    spring: { stiffness: 310, damping: 13 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M9.8 4.2c3.2-1.2 6.6 0.4 8.2 2.9 1.6 2.4 2.8 4.9 1.9 7.8-0.9 2.8-3.8 5.2-7.2 5.4-3.4 0.2-7.1-1.3-8.4-4.3-1.2-2.7 0.3-5.3 1.4-7.6 1-2.1 1.7-3.3 4.1-4.2Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12.3, 12.6],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12.3, cy: 12.6, r: 3.4 },
        ],
      },
      {
        role: 'detail',
        pivot: [12.3, 12.6],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M11 11.4a1.9 1.9 0 0 1 1.8-0.7' },
        ],
      },
    ],
  },

  {
    id: 'cheese-wedge',
    name: 'Cheese Wedge',
    category: 'food-drink',
    tags: ['cheese', 'swiss', 'dairy', 'cheddar', 'snack', 'deli'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    spring: { stiffness: 320, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 8.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.2 10.6L14.5 5.4a5.4 5.4 0 0 1 5.3 5.2H4.2Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.2 10.6h15.6v7.1a1.8 1.8 0 0 1-1.8 1.8H6a1.8 1.8 0 0 1-1.8-1.8v-7.1Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 8.6, cy: 14.6, r: 1.55 },
          { type: 'circle', cx: 14.3, cy: 16.1, r: 1.15 },
          { type: 'circle', cx: 15.8, cy: 13, r: 0.9, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'ice-cream-cone',
    name: 'Ice Cream Cone',
    category: 'food-drink',
    tags: ['ice-cream', 'cone', 'gelato', 'dessert', 'summer', 'sweet'],
    sound: 'bubble-pop',
    preset: 'float-bob',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 16],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7.5 11.4h9l-3.7 8.8a0.9 0.9 0 0 1-1.6 0l-3.7-8.8Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M7.4 11.4a2.3 2.3 0 0 1-0.6-4.5 5 5 0 0 1 10.4 0 2.3 2.3 0 0 1-0.6 4.5H7.4Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.8, y1: 14.2, x2: 14.2, y2: 14.2 },
          { type: 'line', x1: 10.8, y1: 16.8, x2: 13.2, y2: 16.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 7],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M10.2 6.4a2.4 2.4 0 0 1 2.4-1.4' },
        ],
      },
    ],
  },

  {
    id: 'popsicle',
    name: 'Popsicle',
    category: 'food-drink',
    tags: ['popsicle', 'ice-pop', 'frozen', 'summer', 'treat', 'dessert'],
    sound: 'water-drop',
    preset: 'float-bob',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 10.4, y: 15.6, width: 3.2, height: 5.2, rx: 1.5 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 9.6],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M7.2 8.2a4.8 4.8 0 0 1 9.6 0v6.3a1.6 1.6 0 0 1-1.6 1.6H8.8a1.6 1.6 0 0 1-1.6-1.6V8.2Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 9.6],
        cutout: true,
        shapes: [
          { type: 'line', x1: 10.2, y1: 7.4, x2: 10.2, y2: 13.2 },
          { type: 'line', x1: 13.8, y1: 7.4, x2: 13.8, y2: 13.2 },
        ],
      },
      {
        role: 'accent',
        pivot: [17, 17],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 17.5, cy: 17.5, r: 0.85, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'wrapped-candy',
    name: 'Wrapped Candy',
    category: 'food-drink',
    tags: ['candy', 'sweet', 'treat', 'sugar', 'halloween', 'bonbon'],
    sound: 'paper-rustle',
    preset: 'wiggle-ring',
    spring: { stiffness: 340, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M8.5 15.5l-3.4 4.4a1 1 0 0 1-1.5 0.1l-0.7-0.7a1 1 0 0 1 0.1-1.5l4.4-3.4',
          },
          {
            type: 'path',
            d: 'M15.5 8.5l3.4-4.4a1 1 0 0 1 1.5-0.1l0.7 0.7a1 1 0 0 1-0.1 1.5l-4.4 3.4',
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
            d: 'M8.3 8.3a5.2 5.2 0 0 1 7.4 0c2 2 2 5.4 0 7.4a5.2 5.2 0 0 1-7.4 0c-2-2-2-5.4 0-7.4Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M9.8 10.2c1.4 0.2 2.4 1.2 2.6 2.6' },
          { type: 'path', d: 'M11.6 11.4c1.2 0.2 2 1 2.4 2.4' },
        ],
      },
    ],
  },

  {
    id: 'lollipop',
    name: 'Lollipop',
    category: 'food-drink',
    tags: ['lollipop', 'candy', 'swirl', 'sweet', 'treat', 'carnival'],
    sound: 'bubble-pop',
    preset: 'spin-spring',
    spring: { stiffness: 280, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 15.2, x2: 12, y2: 20.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 9.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 9.2, r: 6 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 9.2],
        cutout: true,
        shapes: [
          {
            type: 'path',
            d: 'M12 9.2a1.2 1.2 0 1 1 1.2-1.2 2.5 2.5 0 0 1-2.5 2.5A3.6 3.6 0 0 1 7.8 7',
          },
        ],
      },
    ],
  },

  {
    id: 'utensils',
    name: 'Utensils',
    category: 'food-drink',
    tags: ['fork', 'knife', 'restaurant', 'dining', 'eat', 'cutlery'],
    sound: 'metal-clink',
    preset: 'wiggle-ring',
    spring: { stiffness: 340, damping: 15 },
    layers: [
      {
        role: 'primary',
        pivot: [8, 12],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M5.6 3.6v4.6a2.4 2.4 0 0 0 4.8 0V3.6' },
          { type: 'line', x1: 8, y1: 3.6, x2: 8, y2: 20.4 },
        ],
      },
      {
        role: 'secondary',
        pivot: [16, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M17.4 3.6c-2.2 0.4-3.4 2.5-3.4 5.4v4.2h3.4V3.6Z',
          },
          { type: 'line', x1: 17.4, y1: 13.2, x2: 17.4, y2: 20.4 },
        ],
      },
    ],
  },

  {
    id: 'chef-hat',
    name: 'Chef Hat',
    category: 'food-drink',
    tags: ['chef', 'cook', 'kitchen', 'recipe', 'culinary', 'baker'],
    sound: 'soft-thud',
    preset: 'float-bob',
    spring: { stiffness: 290, damping: 14 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 10],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6.8 14.5A3.6 3.6 0 0 1 6.2 7.6 4.4 4.4 0 0 1 12 4.1a4.4 4.4 0 0 1 5.8 3.5 3.6 3.6 0 0 1-0.6 6.9H6.8Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 17.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 6.5, y: 14.5, width: 11, height: 5.5, rx: 1.6 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 11],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.8, y1: 10.6, x2: 9.8, y2: 13.2 },
          { type: 'line', x1: 12, y1: 9.8, x2: 12, y2: 13.2 },
          { type: 'line', x1: 14.2, y1: 10.6, x2: 14.2, y2: 13.2 },
        ],
      },
    ],
  },

  {
    id: 'cooking-pot',
    name: 'Cooking Pot',
    category: 'food-drink',
    tags: ['pot', 'soup', 'stew', 'cook', 'kitchen', 'simmer'],
    sound: 'lid-pop',
    preset: 'lid-pop',
    spring: { stiffness: 320, damping: 14 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 15.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5.5 11.4h13v5.8a3 3 0 0 1-3 3H8.5a3 3 0 0 1-3-3v-5.8Z',
          },
          { type: 'line', x1: 3.2, y1: 12.8, x2: 5.5, y2: 12.8 },
          { type: 'line', x1: 18.5, y1: 12.8, x2: 20.8, y2: 12.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 9.6],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M5.2 10.4a6.8 2.8 0 0 1 13.6 0H5.2Z',
          },
          { type: 'path', d: 'M10.2 7.8a1.8 1.4 0 0 1 3.6 0' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 4.5],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M9 5.3c0-0.9 0.7-1.3 0.7-2.1' },
          { type: 'path', d: 'M14.8 5.3c0-0.9 0.7-1.3 0.7-2.1' },
        ],
      },
    ],
  },

  {
    id: 'tea-kettle',
    name: 'Tea Kettle',
    category: 'food-drink',
    tags: ['kettle', 'teapot', 'boil', 'tea', 'kitchen', 'steam'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    spring: { stiffness: 300, damping: 14 },
    layers: [
      {
        role: 'secondary',
        pivot: [12, 9.5],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M6.8 10.6a5.4 5.4 0 0 1 10.4 0' },
          { type: 'path', d: 'M17.2 13.5l3.5-2.6a0.8 0.8 0 0 1 1 1.2l-3.1 4.2' },
        ],
      },
      {
        role: 'primary',
        pivot: [11.5, 15.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5.8 13.4a5.8 4.4 0 0 1 11.4 0l1.1 4.1a2.2 2.2 0 0 1-2.1 2.8H6.8a2.2 2.2 0 0 1-2.1-2.8l1.1-4.1Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [11.5, 9],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 11.5, cy: 8.6, r: 1.2 },
          { type: 'path', d: 'M20.3 7.6c0.4-0.9 0.9-1.2 0.8-2.2' },
        ],
      },
    ],
  },

  {
    id: 'pretzel',
    name: 'Pretzel',
    category: 'food-drink',
    tags: ['pretzel', 'bakery', 'snack', 'twisted', 'salty', 'bavarian'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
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
            d: 'M12 19.6c-4.5 0-8.2-3.4-8.2-7.8 0-3.4 2.4-6.2 5.4-6.2 1.2 0 2.2 0.5 2.8 1.3 0.6-0.8 1.6-1.3 2.8-1.3 3 0 5.4 2.8 5.4 6.2 0 4.4-3.7 7.8-8.2 7.8Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 8.6, cy: 10.6, r: 1.65 },
          { type: 'circle', cx: 15.4, cy: 10.6, r: 1.65 },
          { type: 'ellipse', cx: 12, cy: 15.8, rx: 2.3, ry: 1.45 },
          { type: 'line', x1: 9.8, y1: 12.6, x2: 14.2, y2: 12.6 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 6.2, cy: 8.2, r: 0.65, fillDot: true },
          { type: 'circle', cx: 17.8, cy: 8.2, r: 0.65, fillDot: true },
          { type: 'circle', cx: 12, cy: 19.3, r: 0.65, fillDot: true },
        ],
      },
    ],
  },

  {
    id: 'avocado',
    name: 'Avocado',
    category: 'food-drink',
    tags: ['avocado', 'guacamole', 'healthy', 'fruit', 'brunch', 'green'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    spring: { stiffness: 310, damping: 14 },
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.3c2.4 0 4.1 2.4 5.2 5.4 1.2 3.1 2.1 5.6 1.2 8.2-0.9 2.5-3.3 3.9-6.4 3.9s-5.5-1.4-6.4-3.9c-0.9-2.6 0-5.1 1.2-8.2C7.9 5.7 9.6 3.3 12 3.3Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'ellipse', cx: 12, cy: 14.6, rx: 3.1, ry: 3.5 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M10.7 13.5a2 2 0 0 1 1.7-0.8' },
        ],
      },
    ],
  },
];
