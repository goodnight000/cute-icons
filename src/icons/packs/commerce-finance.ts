import type { IconDef } from '../../types';

export const COMMERCE_FINANCE_ICONS: IconDef[] = [
  {
    id: 'shopping-cart',
    name: 'Shopping Cart',
    category: 'commerce-finance',
    tags: ['cart', 'shopping', 'checkout', 'buy', 'ecommerce', 'store'],
    sound: 'metal-clink',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12.5, 11],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6 7.5H19.4A1.2 1.2 0 0 1 20.5 9L19.1 14.8A2 2 0 0 1 17.2 16.3H9A2 2 0 0 1 7.1 14.7L5.6 5.5A1.5 1.5 0 0 0 4.1 4.3H3',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [13.3, 19.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 9.5, cy: 19.5, r: 1.5 },
          { type: 'circle', cx: 17.2, cy: 19.5, r: 1.5 },
        ],
      },
      {
        role: 'detail',
        pivot: [13.2, 11.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.2, y1: 11.8, x2: 17.4, y2: 11.8 },
        ],
      },
    ],
  },
  {
    id: 'shopping-bag',
    name: 'Shopping Bag',
    category: 'commerce-finance',
    tags: ['bag', 'shopping', 'tote', 'purchase', 'retail', 'boutique'],
    sound: 'paper-rustle',
    preset: 'swing-lag',
    layers: [
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5.5 8.5H18.5A1.5 1.5 0 0 1 20 9.8L20.6 18.3A2.2 2.2 0 0 1 18.4 20.5H5.6A2.2 2.2 0 0 1 3.4 18.3L4 9.8A1.5 1.5 0 0 1 5.5 8.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 8.5],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M8.5 8.5V6.8A3.5 3.5 0 0 1 15.5 6.8V8.5' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 11.8],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 8.5, cy: 11.8, r: 0.75, fillDot: true },
          { type: 'circle', cx: 15.5, cy: 11.8, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'storefront',
    name: 'Storefront',
    category: 'commerce-finance',
    tags: ['store', 'shop', 'market', 'retail', 'awning', 'merchant'],
    sound: 'brass-chime',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 15.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5 10.5H19V18.5A2 2 0 0 1 17 20.5H7A2 2 0 0 1 5 18.5V10.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 7.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5 4H19A1.2 1.2 0 0 1 20.1 4.9L20.7 8.5A2.8 2.4 0 0 1 15.1 8.8A3.1 2.4 0 0 1 8.9 8.8A2.8 2.4 0 0 1 3.3 8.5L3.9 4.9A1.2 1.2 0 0 1 5 4Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 17],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M9.8 20.5V15.5A2.2 2.2 0 0 1 14.2 15.5V20.5' },
        ],
      },
    ],
  },
  {
    id: 'shopping-basket',
    name: 'Shopping Basket',
    category: 'commerce-finance',
    tags: ['basket', 'shopping', 'groceries', 'market', 'carry', 'cart'],
    sound: 'wood-tap',
    preset: 'swing-lag',
    layers: [
      {
        role: 'primary',
        pivot: [12, 15],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4 10H20L18.6 18A2.2 2.2 0 0 1 16.4 19.8H7.6A2.2 2.2 0 0 1 5.4 18L4 10Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 10],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 7.5, y1: 10, x2: 10.2, y2: 5 },
          { type: 'line', x1: 16.5, y1: 10, x2: 13.8, y2: 5 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.2, y1: 13, x2: 9.7, y2: 16.8 },
          { type: 'line', x1: 12, y1: 13, x2: 12, y2: 16.8 },
          { type: 'line', x1: 14.8, y1: 13, x2: 14.3, y2: 16.8 },
        ],
      },
    ],
  },
  {
    id: 'credit-card',
    name: 'Credit Card',
    category: 'commerce-finance',
    tags: ['credit card', 'debit', 'payment', 'billing', 'pay', 'card'],
    sound: 'shutter-click',
    preset: 'flip-turn',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3, y: 5.5, width: 18, height: 13, rx: 2.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 9.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 3, y1: 9.5, x2: 21, y2: 9.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 6.2, y: 13, width: 3.8, height: 2.8, rx: 0.7 },
          { type: 'line', x1: 13.5, y1: 14.5, x2: 17.5, y2: 14.5 },
        ],
      },
    ],
  },
  {
    id: 'wallet',
    name: 'Wallet',
    category: 'commerce-finance',
    tags: ['wallet', 'money', 'cash', 'purse', 'finance', 'balance'],
    sound: 'soft-thud',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [11.5, 13],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5.5 6.5H18A2 2 0 0 1 20 8.5V17.5A2 2 0 0 1 18 19.5H5.5A2.2 2.2 0 0 1 3.3 17.3V8.7A2.2 2.2 0 0 1 5.5 6.5Z',
          },
          {
            type: 'path',
            d: 'M3.3 8.7V7A2.5 2.5 0 0 1 5.8 4.5H16.5A1.5 1.5 0 0 1 18 6V6.5',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [17.5, 13],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 14.5, y: 10.8, width: 6.2, height: 4.4, rx: 1.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [17, 13],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 17, cy: 13, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'banknote',
    name: 'Banknote',
    category: 'commerce-finance',
    tags: ['banknote', 'cash', 'dollar', 'currency', 'money', 'bill'],
    sound: 'paper-rustle',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3, y: 6, width: 18, height: 12, rx: 2.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 2.6 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 6.5, cy: 12, r: 0.85, fillDot: true },
          { type: 'circle', cx: 17.5, cy: 12, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'coins-stack',
    name: 'Coins Stack',
    category: 'commerce-finance',
    tags: ['coins', 'money', 'savings', 'wealth', 'stack', 'currency'],
    sound: 'metal-clink',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [9.5, 14],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4 8.8V16.8C4 18.2 6.5 19.3 9.5 19.3C12.5 19.3 15 18.2 15 16.8V8.8',
          },
          { type: 'ellipse', cx: 9.5, cy: 8.8, rx: 5.5, ry: 2.4 },
        ],
      },
      {
        role: 'detail',
        pivot: [9.5, 13],
        cutout: true,
        shapes: [
          {
            type: 'path',
            d: 'M4 12.8C4 14.2 6.5 15.3 9.5 15.3C12.5 15.3 15 14.2 15 12.8',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [15.5, 15.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M11 13.8V18C11 19.2 13 20.2 15.5 20.2C18 20.2 20 19.2 20 18V13.8',
          },
          { type: 'ellipse', cx: 15.5, cy: 13.8, rx: 4.5, ry: 2 },
        ],
      },
    ],
  },
  {
    id: 'piggy-bank',
    name: 'Piggy Bank',
    category: 'commerce-finance',
    tags: ['piggy bank', 'savings', 'budget', 'deposit', 'finance', 'pig'],
    sound: 'brass-chime',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M18.5 12H20A1 1 0 0 1 21 13V14.5A1 1 0 0 1 20 15.5H18.4A5.5 5.5 0 0 1 16.5 17.8V19.5A1 1 0 0 1 15.5 20.5H14A1 1 0 0 1 13 19.5V18.6H9.8V19.5A1 1 0 0 1 8.8 20.5H7.3A1 1 0 0 1 6.3 19.5V17.6A5.6 5.6 0 0 1 4.5 13.3C4.5 9.8 7.5 7.5 11.8 7.5C14.7 7.5 17.2 8.7 18.2 10.6Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [15.5, 7.5],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M14.5 7.8L15.6 5.2A.8.8 0 0 1 16.9 5.5L17.3 8.6' },
          { type: 'path', d: 'M4.5 13C3.3 13 2.8 11.8 3.6 11' },
        ],
      },
      {
        role: 'accent',
        pivot: [12.5, 11],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 9.8, y1: 10.2, x2: 13.2, y2: 10.2 },
          { type: 'circle', cx: 15.8, cy: 12, r: 0.8, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'gem-stone',
    name: 'Gem Stone',
    category: 'commerce-finance',
    tags: ['gem', 'jewel', 'premium', 'crystal', 'luxury', 'ruby'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M7.2 4.5H16.8L20.5 9.5L12 20L3.5 9.5Z' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 11],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 3.5, y1: 9.5, x2: 20.5, y2: 9.5 },
          { type: 'path', d: 'M7.2 4.5L9.5 9.5L12 20' },
          { type: 'path', d: 'M16.8 4.5L14.5 9.5L12 20' },
        ],
      },
      {
        role: 'accent',
        pivot: [19, 4.2],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 19, y1: 3, x2: 19, y2: 5.4 },
          { type: 'line', x1: 17.8, y1: 4.2, x2: 20.2, y2: 4.2 },
        ],
      },
    ],
  },
  {
    id: 'diamond',
    name: 'Diamond',
    category: 'commerce-finance',
    tags: ['diamond', 'rhombus', 'precious', 'vip', 'shine', 'luxury'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M12 3L19.5 12L12 21L4.5 12Z' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M12 7.2L15.8 12L12 16.8L8.2 12Z' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 3, x2: 12, y2: 7.2 },
          { type: 'line', x1: 12, y1: 16.8, x2: 12, y2: 21 },
          { type: 'line', x1: 4.5, y1: 12, x2: 8.2, y2: 12 },
          { type: 'line', x1: 15.8, y1: 12, x2: 19.5, y2: 12 },
        ],
      },
    ],
  },
  {
    id: 'price-tag',
    name: 'Price Tag',
    category: 'commerce-finance',
    tags: ['price', 'tag', 'label', 'sale', 'discount', 'cost'],
    sound: 'wood-tap',
    preset: 'swing-lag',
    layers: [
      {
        role: 'primary',
        pivot: [8, 8],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 10.6V5.5A1.5 1.5 0 0 1 6 4H11.1A2 2 0 0 1 12.5 4.6L19.9 12A2 2 0 0 1 19.9 14.8L14.8 19.9A2 2 0 0 1 12 19.9L4.6 12.5A2 2 0 0 1 4.5 10.6Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [8.5, 8.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 8.5, cy: 8.5, r: 1.35 },
        ],
      },
      {
        role: 'detail',
        pivot: [13.5, 13.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 11.5, y1: 15, x2: 15, y2: 11.5 },
        ],
      },
    ],
  },
  {
    id: 'percent-badge',
    name: 'Percent Badge',
    category: 'commerce-finance',
    tags: ['percent', 'discount', 'sale', 'offer', 'promo', 'deal'],
    sound: 'sparkle-chime',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.8],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12 2.8L14.5 4.4L17.4 4.2L18.6 6.9L21 8.7L20.3 11.6L21 14.5L18.6 16.3L17.4 19L14.5 18.8L12 20.4L9.5 18.8L6.6 19L5.4 16.3L3 14.5L3.7 11.6L3 8.7L5.4 6.9L6.6 4.2L9.5 4.4Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 11.6],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 9.2, y1: 14.4, x2: 14.8, y2: 8.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 11.6],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 9.5, cy: 9.2, r: 1.1, fillDot: true },
          { type: 'circle', cx: 14.5, cy: 14, r: 1.1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'barcode',
    name: 'Barcode',
    category: 'commerce-finance',
    tags: ['barcode', 'scan', 'sku', 'product', 'upc', 'inventory'],
    sound: 'shutter-click',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3, y: 5, width: 18, height: 14, rx: 2.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 6.5, y1: 8.2, x2: 6.5, y2: 15.8 },
          { type: 'line', x1: 9.2, y1: 8.2, x2: 9.2, y2: 15.8 },
          { type: 'line', x1: 17.5, y1: 8.2, x2: 17.5, y2: 15.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [13, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 11.8, y1: 8.2, x2: 11.8, y2: 14.2 },
          { type: 'line', x1: 14.5, y1: 8.2, x2: 14.5, y2: 15.8 },
        ],
      },
    ],
  },
  {
    id: 'qr-code',
    name: 'QR Code',
    category: 'commerce-finance',
    tags: ['qr', 'code', 'scan', 'mobile pay', 'link', 'matrix'],
    sound: 'shutter-click',
    preset: 'shutter-snap',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.5, y: 3.5, width: 6.5, height: 6.5, rx: 1.4 },
          { type: 'rect', x: 14, y: 3.5, width: 6.5, height: 6.5, rx: 1.4 },
          { type: 'rect', x: 3.5, y: 14, width: 6.5, height: 6.5, rx: 1.4 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 6.75, cy: 6.75, r: 1, fillDot: true },
          { type: 'circle', cx: 17.25, cy: 6.75, r: 1, fillDot: true },
          { type: 'circle', cx: 6.75, cy: 17.25, r: 1, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [17.2, 17.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 14, y: 14, width: 2.8, height: 2.8, rx: 0.7 },
          { type: 'rect', x: 17.7, y: 17.7, width: 2.8, height: 2.8, rx: 0.7 },
          { type: 'circle', cx: 19.1, cy: 15.4, r: 1, fillDot: true },
          { type: 'circle', cx: 15.4, cy: 19.1, r: 1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'gift',
    name: 'Gift Box',
    category: 'commerce-finance',
    tags: ['gift', 'present', 'reward', 'bonus', 'surprise', 'box'],
    sound: 'lid-pop',
    preset: 'lid-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 15.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 4.5, y: 10.5, width: 15, height: 10, rx: 1.8 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12, y1: 10.5, x2: 12, y2: 20.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 9],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3.5, y: 7, width: 17, height: 3.8, rx: 1.3 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 6],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M12 7C10.8 4.2 7.5 3.6 7.5 5.6C7.5 7 9.8 7 12 7Z' },
          { type: 'path', d: 'M12 7C13.2 4.2 16.5 3.6 16.5 5.6C16.5 7 14.2 7 12 7Z' },
        ],
      },
    ],
  },
  {
    id: 'award-ribbon',
    name: 'Award Ribbon',
    category: 'commerce-finance',
    tags: ['award', 'ribbon', 'badge', 'prize', 'honor', 'certified'],
    sound: 'brass-chime',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 15],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M8.8 14.2L7.5 21L12 19L16.5 21L15.2 14.2Z' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 9.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 9.5, r: 5.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 9.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 9.5, r: 2.3 },
        ],
      },
    ],
  },
  {
    id: 'trophy',
    name: 'Trophy',
    category: 'commerce-finance',
    tags: ['trophy', 'winner', 'champion', 'cup', 'award', 'victory'],
    sound: 'brass-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 15, x2: 12, y2: 18 },
          { type: 'rect', x: 7.5, y: 18, width: 9, height: 2.5, rx: 1.2 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 9.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M7 4.5H17V10A5 5 0 0 1 7 10V4.5Z' },
          { type: 'path', d: 'M7 6H4.5A1.5 1.5 0 0 0 3.2 7.8C3.5 10 5 11.4 7.2 11.5' },
          { type: 'path', d: 'M17 6H19.5A1.5 1.5 0 0 1 20.8 7.8C20.5 10 19 11.4 16.8 11.5' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 9.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M12 7.2L12.7 8.8L14.3 9.5L12.7 10.2L12 11.8L11.3 10.2L9.7 9.5L11.3 8.8Z',
          },
        ],
      },
    ],
  },
  {
    id: 'medal',
    name: 'Medal',
    category: 'commerce-finance',
    tags: ['medal', 'gold', 'achievement', 'rank', 'award', 'podium'],
    sound: 'brass-chime',
    preset: 'pendulum',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6.5],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M7.5 3.5L10.4 9.7' },
          { type: 'path', d: 'M16.5 3.5L13.6 9.7' },
          { type: 'path', d: 'M10.4 3.5L12 7L13.6 3.5' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 15],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 15, r: 5.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 15],
        cutout: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M12 12.2L12.9 14L14.8 14.3L13.4 15.6L13.7 17.5L12 16.6L10.3 17.5L10.6 15.6L9.2 14.3L11.1 14Z',
          },
        ],
      },
    ],
  },
  {
    id: 'crown',
    name: 'Crown',
    category: 'commerce-finance',
    tags: ['crown', 'king', 'queen', 'royal', 'pro', 'premium', 'vip'],
    sound: 'sparkle-chime',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.2 17.5L3.3 8.5L8.2 11.8L12 5.8L15.8 11.8L20.7 8.5L19.8 17.5A1.8 1.8 0 0 1 18 19H6A1.8 1.8 0 0 1 4.2 17.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 15.8],
        cutout: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 5, y1: 15.8, x2: 19, y2: 15.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 5],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 4.1, r: 0.95, fillDot: true },
          { type: 'circle', cx: 3.3, cy: 7.1, r: 0.85, fillDot: true },
          { type: 'circle', cx: 20.7, cy: 7.1, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'balance-scale',
    name: 'Balance Scale',
    category: 'commerce-finance',
    tags: ['scale', 'balance', 'justice', 'legal', 'compare', 'weight'],
    sound: 'metal-clink',
    preset: 'pendulum',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 12, y1: 4.5, x2: 12, y2: 18.5 },
          { type: 'rect', x: 7.5, y: 18.5, width: 9, height: 2, rx: 1 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 7.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 5.8, y1: 7.2, x2: 18.2, y2: 7.2 },
          { type: 'path', d: 'M6 7.2L3.6 13H8.4L6 7.2' },
          { type: 'path', d: 'M3.5 13A2.6 2.3 0 0 0 8.5 13Z' },
          { type: 'path', d: 'M18 7.2L15.6 13H20.4L18 7.2' },
          { type: 'path', d: 'M15.5 13A2.6 2.3 0 0 0 20.5 13Z' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 7.2],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 7.2, r: 1.1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'calculator',
    name: 'Calculator',
    category: 'commerce-finance',
    tags: ['calculator', 'math', 'accounting', 'tax', 'budget', 'numbers'],
    sound: 'tick-mech',
    preset: 'press-click',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 5, y: 3, width: 14, height: 18, rx: 2.4 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 7.4],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 7.8, y: 5.8, width: 8.4, height: 3.2, rx: 0.9 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14.8],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 8.6, cy: 12, r: 0.85, fillDot: true },
          { type: 'circle', cx: 12, cy: 12, r: 0.85, fillDot: true },
          { type: 'circle', cx: 15.4, cy: 12, r: 0.85, fillDot: true },
          { type: 'circle', cx: 8.6, cy: 14.8, r: 0.85, fillDot: true },
          { type: 'circle', cx: 12, cy: 14.8, r: 0.85, fillDot: true },
          { type: 'circle', cx: 8.6, cy: 17.6, r: 0.85, fillDot: true },
          { type: 'circle', cx: 12, cy: 17.6, r: 0.85, fillDot: true },
          { type: 'line', x1: 15.4, y1: 14.8, x2: 15.4, y2: 17.6 },
        ],
      },
    ],
  },
  {
    id: 'chart-bar',
    name: 'Bar Chart',
    category: 'commerce-finance',
    tags: ['chart', 'bar', 'analytics', 'metrics', 'stats', 'revenue'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 19.5],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 3.5, y1: 19.5, x2: 20.5, y2: 19.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [9.4, 19.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 5, y: 12, width: 3.6, height: 7.5, rx: 1.2 },
          { type: 'rect', x: 10.2, y: 8.5, width: 3.6, height: 11, rx: 1.2 },
        ],
      },
      {
        role: 'accent',
        pivot: [17.2, 19.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 15.4, y: 4.5, width: 3.6, height: 15, rx: 1.2 },
        ],
      },
    ],
  },
  {
    id: 'chart-line',
    name: 'Line Chart',
    category: 'commerce-finance',
    tags: ['chart', 'line', 'graph', 'analytics', 'growth', 'report'],
    sound: 'sparkle-chime',
    preset: 'draw-write',
    layers: [
      {
        role: 'primary',
        pivot: [5, 19],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M4 4.5V18A1.5 1.5 0 0 0 5.5 19.5H20' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12.5, 12],
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '6.8,15.2 10.5,11 14,13.2 18.8,7.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [18.8, 7.2],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 10.5, cy: 11, r: 1.1, fillDot: true },
          { type: 'circle', cx: 14, cy: 13.2, r: 1.1, fillDot: true },
          { type: 'circle', cx: 18.8, cy: 7.2, r: 1.25, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'chart-pie',
    name: 'Pie Chart',
    category: 'commerce-finance',
    tags: ['chart', 'pie', 'donut', 'share', 'breakdown', 'analytics'],
    sound: 'bubble-pop',
    preset: 'lid-pop',
    layers: [
      {
        role: 'primary',
        pivot: [11.5, 12.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M11.5 4.8A7.7 7.7 0 1 0 19.2 12.5H11.5Z' },
        ],
      },
      {
        role: 'secondary',
        pivot: [14, 10],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M14 3.5A7.2 7.2 0 0 1 20.5 10H14Z' },
        ],
      },
    ],
  },
  {
    id: 'trending-up',
    name: 'Trending Up',
    category: 'commerce-finance',
    tags: ['trending', 'up', 'growth', 'profit', 'bull', 'stocks'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          { type: 'polyline', points: '3.5,16.8 9.2,11.1 13.2,15.1 20.2,7.5' },
        ],
      },
      {
        role: 'accent',
        pivot: [19.5, 8],
        glass: 'accent',
        shapes: [
          { type: 'polyline', points: '15.5,7.5 20.2,7.5 20.2,12.2' },
        ],
      },
    ],
  },
  {
    id: 'trending-down',
    name: 'Trending Down',
    category: 'commerce-finance',
    tags: ['trending', 'down', 'decline', 'loss', 'bear', 'drop'],
    sound: 'soft-thud',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          { type: 'polyline', points: '3.5,7.2 9.2,12.9 13.2,8.9 20.2,16.5' },
        ],
      },
      {
        role: 'accent',
        pivot: [19.5, 16],
        glass: 'accent',
        shapes: [
          { type: 'polyline', points: '15.5,16.5 20.2,16.5 20.2,11.8' },
        ],
      },
    ],
  },
  {
    id: 'briefcase',
    name: 'Briefcase',
    category: 'commerce-finance',
    tags: ['briefcase', 'business', 'work', 'portfolio', 'corporate', 'job'],
    sound: 'metal-clink',
    preset: 'swing-lag',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.5, y: 7.5, width: 17, height: 12, rx: 2.4 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 7.5],
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M9 7.5V5.5A1.8 1.8 0 0 1 10.8 3.7H13.2A1.8 1.8 0 0 1 15 5.5V7.5',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12.6],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 3.5, y1: 12.5, x2: 20.5, y2: 12.5 },
          { type: 'rect', x: 10.6, y: 11.2, width: 2.8, height: 2.8, rx: 0.8 },
        ],
      },
    ],
  },
  {
    id: 'office-building',
    name: 'Office Building',
    category: 'commerce-finance',
    tags: ['office', 'building', 'company', 'enterprise', 'headquarters', 'tower'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [9.8, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 4.5, y: 3.5, width: 10.5, height: 17, rx: 1.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [17.5, 15],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 15, y: 9.5, width: 5, height: 11, rx: 1.4 },
        ],
      },
      {
        role: 'detail',
        pivot: [9.8, 11.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.4, y1: 7.2, x2: 8.8, y2: 7.2 },
          { type: 'line', x1: 10.8, y1: 7.2, x2: 12.2, y2: 7.2 },
          { type: 'line', x1: 7.4, y1: 10.5, x2: 8.8, y2: 10.5 },
          { type: 'line', x1: 10.8, y1: 10.5, x2: 12.2, y2: 10.5 },
          { type: 'line', x1: 7.4, y1: 13.8, x2: 8.8, y2: 13.8 },
          { type: 'line', x1: 10.8, y1: 13.8, x2: 12.2, y2: 13.8 },
          { type: 'line', x1: 9.8, y1: 17.2, x2: 9.8, y2: 20.5 },
        ],
      },
    ],
  },
  {
    id: 'bank-temple',
    name: 'Bank',
    category: 'commerce-finance',
    tags: ['bank', 'temple', 'institution', 'treasury', 'finance', 'columns'],
    sound: 'brass-chime',
    preset: 'press-click',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 15],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 6.5, y1: 10, x2: 6.5, y2: 17.5 },
          { type: 'line', x1: 12, y1: 10, x2: 12, y2: 17.5 },
          { type: 'line', x1: 17.5, y1: 10, x2: 17.5, y2: 17.5 },
          { type: 'rect', x: 3.5, y: 17.5, width: 17, height: 3, rx: 1 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 7],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.5L20.5 8.2A.8.8 0 0 1 20.1 9.5H3.9A.8.8 0 0 1 3.5 8.2Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 6.9],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 6.9, r: 0.9, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'safe-box',
    name: 'Safe Box',
    category: 'commerce-finance',
    tags: ['safe', 'security', 'lockbox', 'deposit', 'protect', 'dial'],
    sound: 'tick-mech',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.5, y: 4, width: 17, height: 15, rx: 2.5 },
          { type: 'line', x1: 6.5, y1: 19, x2: 6.5, y2: 20.8 },
          { type: 'line', x1: 17.5, y1: 19, x2: 17.5, y2: 20.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12.8, 11.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12.8, cy: 11.5, r: 3.3 },
          { type: 'line', x1: 12.8, y1: 8.2, x2: 12.8, y2: 9.7 },
          { type: 'line', x1: 12.8, y1: 13.3, x2: 12.8, y2: 14.8 },
          { type: 'line', x1: 9.5, y1: 11.5, x2: 11, y2: 11.5 },
          { type: 'line', x1: 14.6, y1: 11.5, x2: 16.1, y2: 11.5 },
        ],
      },
      {
        role: 'detail',
        pivot: [5.8, 11.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 5.8, y1: 8, x2: 5.8, y2: 9.8 },
          { type: 'line', x1: 5.8, y1: 13.2, x2: 5.8, y2: 15 },
        ],
      },
    ],
  },
  {
    id: 'vault-door',
    name: 'Vault Door',
    category: 'commerce-finance',
    tags: ['vault', 'bank', 'fortress', 'wheel', 'security', 'lock'],
    sound: 'metal-clink',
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
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 5.4 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 1.4 },
          { type: 'line', x1: 12, y1: 10.6, x2: 12, y2: 7.2 },
          { type: 'line', x1: 10.8, y1: 12.7, x2: 7.9, y2: 14.4 },
          { type: 'line', x1: 13.2, y1: 12.7, x2: 16.1, y2: 14.4 },
        ],
      },
    ],
  },
  {
    id: 'invoice',
    name: 'Invoice',
    category: 'commerce-finance',
    tags: ['invoice', 'billing', 'statement', 'payment', 'dollar', 'quote'],
    sound: 'paper-rustle',
    preset: 'draw-write',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 5, y: 3, width: 14, height: 18, rx: 2 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 8.2],
        cutout: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M13.5 6.8C13.5 6.1 12.8 5.7 12 5.7C11.1 5.7 10.5 6.2 10.5 6.9C10.5 7.6 11.1 7.9 12 8.2C12.9 8.5 13.5 8.8 13.5 9.5C13.5 10.2 12.9 10.7 12 10.7C11.1 10.7 10.5 10.3 10.5 9.6',
          },
          { type: 'line', x1: 12, y1: 4.8, x2: 12, y2: 11.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 15.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 8.2, y1: 14.2, x2: 15.8, y2: 14.2 },
          { type: 'line', x1: 8.2, y1: 17.2, x2: 13.2, y2: 17.2 },
        ],
      },
    ],
  },
  {
    id: 'handshake',
    name: 'Handshake',
    category: 'commerce-finance',
    tags: ['handshake', 'deal', 'partner', 'agreement', 'contract', 'trust'],
    sound: 'soft-thud',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [7.5, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3 11.2L6.2 8A2 2 0 0 1 8.8 7.8L12.5 10.2L15.8 13.5A1.6 1.6 0 0 1 13.5 15.8L12 14.5L10.8 15.7A1.5 1.5 0 0 1 8.7 15.7L3 11.2Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [16.5, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M21 11.2L17.8 8A2 2 0 0 0 15.2 7.8L11.5 10.2A1.4 1.4 0 0 0 11.4 12.4L13.5 14.5A1.6 1.6 0 0 0 15.8 14.5L21 11.2Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12.5, 14.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 11.2, y1: 15.2, x2: 12.6, y2: 16.6 },
          { type: 'line', x1: 13, y1: 13.6, x2: 14.5, y2: 15.1 },
        ],
      },
    ],
  },
  {
    id: 'coupon-ticket',
    name: 'Coupon Ticket',
    category: 'commerce-finance',
    tags: ['coupon', 'ticket', 'voucher', 'promo', 'pass', 'discount'],
    sound: 'paper-rustle',
    preset: 'snip-clamp',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 6.5H19.5A1.5 1.5 0 0 1 21 8V10.2A1.8 1.8 0 0 0 21 13.8V16A1.5 1.5 0 0 1 19.5 17.5H4.5A1.5 1.5 0 0 1 3 16V13.8A1.8 1.8 0 0 0 3 10.2V8A1.5 1.5 0 0 1 4.5 6.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [9.5, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 9.5, y1: 8.2, x2: 9.5, y2: 9.5 },
          { type: 'line', x1: 9.5, y1: 11.3, x2: 9.5, y2: 12.7 },
          { type: 'line', x1: 9.5, y1: 14.5, x2: 9.5, y2: 15.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [15, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 13.2, y1: 14, x2: 16.8, y2: 10 },
          { type: 'circle', cx: 13.5, cy: 10.3, r: 0.85, fillDot: true },
          { type: 'circle', cx: 16.5, cy: 13.7, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'cash-register',
    name: 'Cash Register',
    category: 'commerce-finance',
    tags: ['cash register', 'pos', 'checkout', 'till', 'retail', 'point of sale'],
    sound: 'brass-chime',
    preset: 'shackle-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 15],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.5, y: 14.5, width: 17, height: 5.5, rx: 1.8 },
          {
            type: 'path',
            d: 'M5 14.5L6.5 9.2A1.8 1.8 0 0 1 8.2 8H15.8A1.8 1.8 0 0 1 17.5 9.2L19 14.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [14.5, 5.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 11, y: 3.5, width: 7, height: 3.4, rx: 1 },
          { type: 'line', x1: 14.5, y1: 6.9, x2: 14.5, y2: 8 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 10, y1: 17.2, x2: 14, y2: 17.2 },
          { type: 'circle', cx: 9.2, cy: 11.2, r: 0.75, fillDot: true },
          { type: 'circle', cx: 12, cy: 11.2, r: 0.75, fillDot: true },
          { type: 'circle', cx: 14.8, cy: 11.2, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
];
