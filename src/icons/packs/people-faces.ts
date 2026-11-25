import type { IconDef } from '../../types';

export const PEOPLE_FACES_ICONS: IconDef[] = [
  {
    id: 'smile-face',
    name: 'Smile Face',
    category: 'people-faces',
    tags: ['smile', 'happy', 'emoji', 'face', 'joy', 'friendly', 'mood'],
    sound: 'bubble-pop',
    preset: 'blink-wink',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9 }]
      },
      {
        role: 'secondary',
        pivot: [12, 10],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9, cy: 10, r: 1.05, fillDot: true },
          { type: 'circle', cx: 15, cy: 10, r: 1.05, fillDot: true }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14.6],
        cutout: true,
        shapes: [{ type: 'path', d: 'M8.4 14.2C9.3 15.8 10.6 16.5 12 16.5C13.4 16.5 14.7 15.8 15.6 14.2' }]
      }
    ]
  },

  {
    id: 'laugh-face',
    name: 'Laugh Face',
    category: 'people-faces',
    tags: ['laugh', 'grin', 'lol', 'happy', 'joy', 'emoji', 'cheerful'],
    sound: 'bubble-pop',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9 }]
      },
      {
        role: 'secondary',
        pivot: [12, 9.6],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M7.5 10.2C8.1 9.1 9.3 9.1 9.9 10.2' },
          { type: 'path', d: 'M14.1 10.2C14.7 9.1 15.9 9.1 16.5 10.2' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15],
        cutout: true,
        fillable: true,
        shapes: [{ type: 'path', d: 'M8 13.5H16C15.6 16.2 14 17.6 12 17.6C10 17.6 8.4 16.2 8 13.5Z' }]
      }
    ]
  },

  {
    id: 'wink-face',
    name: 'Wink Face',
    category: 'people-faces',
    tags: ['wink', 'playful', 'cheeky', 'emoji', 'face', 'fun'],
    sound: 'bubble-pop',
    preset: 'blink-wink',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9 }]
      },
      {
        role: 'secondary',
        pivot: [15, 10],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9, cy: 10, r: 1.05, fillDot: true },
          { type: 'path', d: 'M13.6 10.3C14.4 9.3 15.6 9.3 16.4 10.3' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14.8],
        cutout: true,
        shapes: [{ type: 'path', d: 'M8.5 14.3C9.6 16 11.4 16.6 13.2 16.2C14.4 15.9 15.3 15.1 15.8 14' }]
      }
    ]
  },

  {
    id: 'heart-eyes-face',
    name: 'Heart Eyes Face',
    category: 'people-faces',
    tags: ['love', 'heart', 'adore', 'crush', 'emoji', 'face', 'wow'],
    sound: 'double-thump',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9 }]
      },
      {
        role: 'secondary',
        pivot: [12, 9.8],
        cutout: true,
        fillable: true,
        shapes: [
          {
            type: 'path',
            d: 'M8.8 11.4C8.8 11.4 6.8 10.1 6.8 8.9C6.8 8.1 7.4 7.7 8 7.9C8.4 8 8.6 8.3 8.8 8.6C9 8.3 9.2 8 9.6 7.9C10.2 7.7 10.8 8.1 10.8 8.9C10.8 10.1 8.8 11.4 8.8 11.4Z'
          },
          {
            type: 'path',
            d: 'M15.2 11.4C15.2 11.4 13.2 10.1 13.2 8.9C13.2 8.1 13.8 7.7 14.4 7.9C14.8 8 15 8.3 15.2 8.6C15.4 8.3 15.6 8 16 7.9C16.6 7.7 17.2 8.1 17.2 8.9C17.2 10.1 15.2 11.4 15.2 11.4Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.2],
        cutout: true,
        shapes: [{ type: 'path', d: 'M8.6 14.4C9.5 16 10.7 16.7 12 16.7C13.3 16.7 14.5 16 15.4 14.4' }]
      }
    ]
  },

  {
    id: 'cool-shades-face',
    name: 'Cool Shades Face',
    category: 'people-faces',
    tags: ['cool', 'sunglasses', 'shades', 'chill', 'swag', 'emoji', 'face'],
    sound: 'shutter-click',
    preset: 'shutter-snap',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9 }]
      },
      {
        role: 'secondary',
        pivot: [12, 10.2],
        cutout: true,
        fillable: true,
        shapes: [
          { type: 'rect', x: 5.8, y: 8.6, width: 5.2, height: 3.4, rx: 1.3 },
          { type: 'rect', x: 13, y: 8.6, width: 5.2, height: 3.4, rx: 1.3 },
          { type: 'line', x1: 11, y1: 9.8, x2: 13, y2: 9.8 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.2],
        cutout: true,
        shapes: [{ type: 'path', d: 'M9 15.2C10.5 16.2 13 16.2 15.2 14.6' }]
      },
      {
        role: 'accent',
        pivot: [17, 6],
        fillable: false,
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M18.2 4.6L19.6 3.2' }]
      }
    ]
  },

  {
    id: 'surprised-face',
    name: 'Surprised Face',
    category: 'people-faces',
    tags: ['surprised', 'shock', 'wow', 'gasp', 'amazed', 'emoji', 'face'],
    sound: 'spring-boing',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9 }]
      },
      {
        role: 'secondary',
        pivot: [12, 9.6],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9, cy: 10, r: 1.15, fillDot: true },
          { type: 'circle', cx: 15, cy: 10, r: 1.15, fillDot: true },
          { type: 'path', d: 'M7.5 7.4C8.4 6.7 9.6 6.7 10.4 7.3' },
          { type: 'path', d: 'M13.6 7.3C14.4 6.7 15.6 6.7 16.5 7.4' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.2],
        cutout: true,
        fillable: true,
        shapes: [{ type: 'ellipse', cx: 12, cy: 15.2, rx: 1.9, ry: 2.3 }]
      }
    ]
  },

  {
    id: 'thinking-face',
    name: 'Thinking Face',
    category: 'people-faces',
    tags: ['thinking', 'hmm', 'wonder', 'curious', 'ponder', 'emoji', 'face'],
    sound: 'wood-tap',
    preset: 'pendulum',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 11.4, r: 8.6 }]
      },
      {
        role: 'secondary',
        pivot: [12, 9.6],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9.2, cy: 10.2, r: 1, fillDot: true },
          { type: 'circle', cx: 14.8, cy: 9.6, r: 1, fillDot: true },
          { type: 'path', d: 'M13.3 7.4C14.2 6.7 15.4 6.7 16.3 7.5' }
        ]
      },
      {
        role: 'detail',
        pivot: [12.2, 14.2],
        cutout: true,
        shapes: [{ type: 'path', d: 'M10.2 14.4C11.4 13.8 13.2 13.9 14.4 14.6' }]
      },
      {
        role: 'accent',
        pivot: [8.8, 19.6],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6.4 17.4C6.4 16.5 7.1 15.8 8 15.8H9.2L10.4 17.4H12.4C13.1 17.4 13.6 18 13.6 18.6C13.6 19.3 13.1 19.8 12.4 19.8H9.6L8.4 20.6C7.3 20.6 6.4 19.7 6.4 18.6V17.4Z'
          }
        ]
      }
    ]
  },

  {
    id: 'sleepy-face',
    name: 'Sleepy Face',
    category: 'people-faces',
    tags: ['sleepy', 'tired', 'zzz', 'nap', 'rest', 'snooze', 'emoji'],
    sound: 'soft-thud',
    preset: 'float-bob',
    layers: [
      {
        role: 'primary',
        pivot: [11.2, 12.6],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 11.2, cy: 12.6, r: 8.4 }]
      },
      {
        role: 'secondary',
        pivot: [11.2, 11.5],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M7 11.2C7.7 12.2 8.9 12.2 9.6 11.2' },
          { type: 'path', d: 'M12.8 11.2C13.5 12.2 14.7 12.2 15.4 11.2' }
        ]
      },
      {
        role: 'detail',
        pivot: [11.2, 15.6],
        cutout: true,
        fillable: true,
        shapes: [{ type: 'ellipse', cx: 11.2, cy: 15.6, rx: 1.5, ry: 1.8 }]
      },
      {
        role: 'accent',
        pivot: [18.8, 5.4],
        fillable: false,
        glass: 'accent',
        shapes: [{ type: 'polyline', points: '17.2,3.6 20.6,3.6 17.2,7.2 20.6,7.2' }]
      }
    ]
  },

  {
    id: 'angry-face',
    name: 'Angry Face',
    category: 'people-faces',
    tags: ['angry', 'mad', 'grumpy', 'rage', 'upset', 'emoji', 'face'],
    sound: 'soft-thud',
    preset: 'shake-no',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9 }]
      },
      {
        role: 'secondary',
        pivot: [12, 9.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.4, y1: 8.2, x2: 10.6, y2: 9.6 },
          { type: 'line', x1: 16.6, y1: 8.2, x2: 13.4, y2: 9.6 },
          { type: 'circle', cx: 9, cy: 11, r: 1, fillDot: true },
          { type: 'circle', cx: 15, cy: 11, r: 1, fillDot: true }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.8],
        cutout: true,
        shapes: [{ type: 'path', d: 'M8.8 16.4C9.7 14.9 10.8 14.4 12 14.4C13.2 14.4 14.3 14.9 15.2 16.4' }]
      }
    ]
  },

  {
    id: 'crying-face',
    name: 'Crying Face',
    category: 'people-faces',
    tags: ['cry', 'sad', 'tear', 'teardrop', 'upset', 'emoji', 'face'],
    sound: 'water-drop',
    preset: 'tilt-pour',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9 }]
      },
      {
        role: 'secondary',
        pivot: [12, 10],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9, cy: 10.2, r: 1.05, fillDot: true },
          { type: 'circle', cx: 15, cy: 10.2, r: 1.05, fillDot: true },
          { type: 'path', d: 'M7.5 8.2C8.3 7.6 9.3 7.4 10.2 7.5' },
          { type: 'path', d: 'M16.5 8.2C15.7 7.6 14.7 7.4 13.8 7.5' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.8],
        cutout: true,
        shapes: [{ type: 'path', d: 'M9 16.2C9.8 14.9 10.9 14.4 12 14.4C13.1 14.4 14.2 14.9 15 16.2' }]
      },
      {
        role: 'accent',
        pivot: [17.4, 14.8],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M17.4 12.6C17.4 12.6 19.2 14.9 19.2 16.1C19.2 17.1 18.4 17.9 17.4 17.9C16.4 17.9 15.6 17.1 15.6 16.1C15.6 14.9 17.4 12.6 17.4 12.6Z'
          }
        ]
      }
    ]
  },

  {
    id: 'ghost',
    name: 'Ghost',
    category: 'people-faces',
    tags: ['ghost', 'boo', 'spooky', 'halloween', 'spirit', 'cute', 'phantom'],
    sound: 'spring-boing',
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
            d: 'M5 10.6C5 6.5 8.1 3.4 12 3.4C15.9 3.4 19 6.5 19 10.6V19.6C19 20.3 18.1 20.6 17.6 20.1L15.7 18.4C15.2 18 14.5 18 14 18.4L12.8 19.5C12.3 20 11.7 20 11.2 19.5L10 18.4C9.5 18 8.8 18 8.3 18.4L6.4 20.1C5.9 20.6 5 20.3 5 19.6V10.6Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 10.4],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9.4, cy: 10.4, r: 1.15, fillDot: true },
          { type: 'circle', cx: 14.6, cy: 10.4, r: 1.15, fillDot: true }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 13.8],
        cutout: true,
        shapes: [{ type: 'path', d: 'M10.4 13.8C10.9 14.6 13.1 14.6 13.6 13.8' }]
      }
    ]
  },

  {
    id: 'skull',
    name: 'Skull',
    category: 'people-faces',
    tags: ['skull', 'skeleton', 'pirate', 'spooky', 'danger', 'bones', 'halloween'],
    sound: 'wood-tap',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.4],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.4C7.4 3.4 4.2 6.8 4.2 11C4.2 13.5 5.4 15.5 7.4 16.6V18.8C7.4 19.7 8.1 20.4 9 20.4H15C15.9 20.4 16.6 19.7 16.6 18.8V16.6C18.6 15.5 19.8 13.5 19.8 11C19.8 6.8 16.6 3.4 12 3.4Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 11.4],
        cutout: true,
        fillable: true,
        shapes: [
          { type: 'circle', cx: 8.8, cy: 11.4, r: 1.9 },
          { type: 'circle', cx: 15.2, cy: 11.4, r: 1.9 }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 16.8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M11.2 15.4L12 14L12.8 15.4Z' },
          { type: 'line', x1: 10.3, y1: 18, x2: 10.3, y2: 20.2 },
          { type: 'line', x1: 13.7, y1: 18, x2: 13.7, y2: 20.2 }
        ]
      }
    ]
  },

  {
    id: 'alien-head',
    name: 'Alien Head',
    category: 'people-faces',
    tags: ['alien', 'martian', 'et', 'space', 'sci-fi', 'extraterrestrial', 'ufo'],
    sound: 'electric-zap',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.2C7.4 3.2 4.6 6.5 4.8 10.8C5 15.2 8.7 20.8 12 20.8C15.3 20.8 19 15.2 19.2 10.8C19.4 6.5 16.6 3.2 12 3.2Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 11.5],
        cutout: true,
        fillable: true,
        shapes: [
          { type: 'path', d: 'M6.8 10.2C7.4 9.2 9.4 9.6 10.4 11.1C11.1 12.1 10.7 13.4 9.7 13.4C8.2 13.4 6.4 11.4 6.8 10.2Z' },
          { type: 'path', d: 'M17.2 10.2C16.6 9.2 14.6 9.6 13.6 11.1C12.9 12.1 13.3 13.4 14.3 13.4C15.8 13.4 17.6 11.4 17.2 10.2Z' }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 16.8],
        cutout: true,
        shapes: [{ type: 'path', d: 'M10.4 16.6C11.2 17.3 12.8 17.3 13.6 16.6' }]
      }
    ]
  },

  {
    id: 'cat-face',
    name: 'Cat Face',
    category: 'people-faces',
    tags: ['cat', 'kitty', 'feline', 'meow', 'pet', 'animal', 'cute'],
    sound: 'bubble-pop',
    preset: 'blink-wink',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.6],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5.2 11.8L4.4 5.4C4.3 4.5 5.3 3.9 6.1 4.4L9.6 6.8C10.4 6.6 11.2 6.5 12 6.5C12.8 6.5 13.6 6.6 14.4 6.8L17.9 4.4C18.7 3.9 19.7 4.5 19.6 5.4L18.8 11.8C19.4 12.9 19.6 14.1 19.3 15.4C18.6 18.2 15.6 19.8 12 19.8C8.4 19.8 5.4 18.2 4.7 15.4C4.4 14.1 4.6 12.9 5.2 11.8Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 11.8],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9, cy: 11.8, r: 1, fillDot: true },
          { type: 'circle', cx: 15, cy: 11.8, r: 1, fillDot: true }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.2],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M11.2 14H12.8L12 15Z' },
          { type: 'path', d: 'M9.8 16.2C10.5 16.8 11.4 16.6 12 15.7C12.6 16.6 13.5 16.8 14.2 16.2' }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 14.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 2.8, y1: 13.6, x2: 5.2, y2: 14 },
          { type: 'line', x1: 3, y1: 16, x2: 5.4, y2: 15.6 },
          { type: 'line', x1: 21.2, y1: 13.6, x2: 18.8, y2: 14 },
          { type: 'line', x1: 21, y1: 16, x2: 18.6, y2: 15.6 }
        ]
      }
    ]
  },

  {
    id: 'dog-face',
    name: 'Dog Face',
    category: 'people-faces',
    tags: ['dog', 'puppy', 'woof', 'canine', 'pet', 'animal', 'cute'],
    sound: 'bubble-pop',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 9],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M7.4 6.6C5 6.4 3.4 8.6 3.5 11.4C3.6 13.2 4.6 14.4 5.8 14.4C6.6 14.4 7.2 13.5 7.4 12.2Z' },
          { type: 'path', d: 'M16.6 6.6C19 6.4 20.6 8.6 20.5 11.4C20.4 13.2 19.4 14.4 18.2 14.4C17.4 14.4 16.8 13.5 16.6 12.2Z' }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12.6],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M6 12C6 8.2 8.4 5.6 12 5.6C15.6 5.6 18 8.2 18 12C18 16.3 15.6 19.4 12 19.4C8.4 19.4 6 16.3 6 12Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 13.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9.4, cy: 10.6, r: 1, fillDot: true },
          { type: 'circle', cx: 14.6, cy: 10.6, r: 1, fillDot: true },
          { type: 'ellipse', cx: 12, cy: 13.4, rx: 1.7, ry: 1.2 },
          { type: 'path', d: 'M9.8 15.8C10.5 16.7 11.4 16.6 12 15.5C12.6 16.6 13.5 16.7 14.2 15.8' }
        ]
      }
    ]
  },

  {
    id: 'bear-face',
    name: 'Bear Face',
    category: 'people-faces',
    tags: ['bear', 'teddy', 'cub', 'forest', 'animal', 'cute', 'wildlife'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6.8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 6.4, cy: 6.8, r: 2.6 },
          { type: 'circle', cx: 17.6, cy: 6.8, r: 2.6 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12.8],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12.8, r: 7.4 }]
      },
      {
        role: 'detail',
        pivot: [12, 13.6],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9.2, cy: 11, r: 0.95, fillDot: true },
          { type: 'circle', cx: 14.8, cy: 11, r: 0.95, fillDot: true },
          { type: 'ellipse', cx: 12, cy: 14.8, rx: 2.8, ry: 2.2 },
          { type: 'circle', cx: 12, cy: 14, r: 0.85, fillDot: true }
        ]
      }
    ]
  },

  {
    id: 'panda-face',
    name: 'Panda Face',
    category: 'people-faces',
    tags: ['panda', 'bear', 'bamboo', 'cute', 'animal', 'mascot'],
    sound: 'bubble-pop',
    preset: 'blink-wink',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6.6],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 6.4, cy: 6.6, r: 2.5 },
          { type: 'circle', cx: 17.6, cy: 6.6, r: 2.5 }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 12.8],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'ellipse', cx: 12, cy: 13, rx: 7.8, ry: 7 }]
      },
      {
        role: 'detail',
        pivot: [12, 12.8],
        cutout: true,
        fillable: true,
        shapes: [
          { type: 'path', d: 'M7.2 11.4C7.6 10.2 9.4 10 10.2 11.2C10.8 12.2 10.1 13.8 8.8 13.8C7.6 13.8 6.8 12.5 7.2 11.4Z' },
          { type: 'path', d: 'M16.8 11.4C16.4 10.2 14.6 10 13.8 11.2C13.2 12.2 13.9 13.8 15.2 13.8C16.4 13.8 17.2 12.5 16.8 11.4Z' },
          { type: 'path', d: 'M11 15.2H13L12 16.3Z' }
        ]
      }
    ]
  },

  {
    id: 'owl-face',
    name: 'Owl Face',
    category: 'people-faces',
    tags: ['owl', 'bird', 'wise', 'night', 'hoot', 'animal', 'nature'],
    sound: 'wood-tap',
    preset: 'blink-wink',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.4],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.8 10.4L4.2 5.2L8.4 6.6C9.5 6.2 10.7 6 12 6C13.3 6 14.5 6.2 15.6 6.6L19.8 5.2L19.2 10.4C19.6 11.4 19.8 12.5 19.6 13.6C19 17.6 15.9 20.2 12 20.2C8.1 20.2 5 17.6 4.4 13.6C4.2 12.5 4.4 11.4 4.8 10.4Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [12, 11.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 8.9, cy: 11.5, r: 2.3 },
          { type: 'circle', cx: 15.1, cy: 11.5, r: 2.3 },
          { type: 'circle', cx: 8.9, cy: 11.5, r: 0.85, fillDot: true },
          { type: 'circle', cx: 15.1, cy: 11.5, r: 0.85, fillDot: true }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.4],
        cutout: true,
        fillable: true,
        shapes: [{ type: 'path', d: 'M10.8 14.4L12 16.8L13.2 14.4L12 13.4Z' }]
      }
    ]
  },

  {
    id: 'user-plus',
    name: 'Add User',
    category: 'people-faces',
    tags: ['user', 'add', 'invite', 'follow', 'member', 'person', 'account'],
    sound: 'bubble-pop',
    preset: 'peek-pop',
    layers: [
      {
        role: 'primary',
        pivot: [9.5, 12.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 9.5, cy: 7.6, r: 3.4 },
          {
            type: 'path',
            d: 'M3.5 19.6C3.5 16.1 6.1 13.8 9.5 13.8C12.9 13.8 15.5 16.1 15.5 19.6C15.5 20.1 15.1 20.5 14.6 20.5H4.4C3.9 20.5 3.5 20.1 3.5 19.6Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [18.5, 10.8],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 18.5, y1: 8.2, x2: 18.5, y2: 13.4 },
          { type: 'line', x1: 15.9, y1: 10.8, x2: 21.1, y2: 10.8 }
        ]
      }
    ]
  },

  {
    id: 'users-group',
    name: 'Users Group',
    category: 'people-faces',
    tags: ['users', 'group', 'team', 'people', 'community', 'friends', 'members'],
    sound: 'bubble-pop',
    preset: 'peek-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [16.2, 13],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'circle', cx: 15.6, cy: 8.2, r: 2.7 },
          {
            type: 'path',
            d: 'M14.2 13.4C17.2 13.4 20.5 15.2 20.5 18.8C20.5 19.4 20 19.8 19.4 19.8H14.8'
          }
        ]
      },
      {
        role: 'primary',
        pivot: [9.2, 13.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 9.2, cy: 7.8, r: 3.3 },
          {
            type: 'path',
            d: 'M3.4 19.4C3.4 16 5.9 13.8 9.2 13.8C12.5 13.8 15 16 15 19.4C15 19.9 14.6 20.3 14.1 20.3H4.3C3.8 20.3 3.4 19.9 3.4 19.4Z'
          }
        ]
      }
    ]
  },

  {
    id: 'baby-face',
    name: 'Baby Face',
    category: 'people-faces',
    tags: ['baby', 'infant', 'toddler', 'kid', 'child', 'cute', 'family'],
    sound: 'bubble-pop',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'accent',
        pivot: [12, 4.8],
        fillable: false,
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M11.6 5.4C10.8 4 12.2 2.8 13.4 3.6C14.2 4.2 13.7 5.4 12.8 5.4' }]
      },
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 13, r: 7.6 }]
      },
      {
        role: 'secondary',
        pivot: [12, 11.8],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 9.4, cy: 11.8, r: 1, fillDot: true },
          { type: 'circle', cx: 14.6, cy: 11.8, r: 1, fillDot: true }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 15.8],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 12, cy: 15.8, r: 1.5 },
          { type: 'circle', cx: 12, cy: 15.8, r: 0.55, fillDot: true }
        ]
      }
    ]
  },

  {
    id: 'royal-person',
    name: 'Royal Person',
    category: 'people-faces',
    tags: ['royal', 'king', 'queen', 'prince', 'princess', 'crown', 'vip'],
    sound: 'sparkle-chime',
    preset: 'peek-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 5.8],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M7.4 7.6L6.6 3.8L9.6 5.6L12 3.2L14.4 5.6L17.4 3.8L16.6 7.6H7.4Z'
          }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 11.2, r: 3.6 },
          {
            type: 'path',
            d: 'M5.2 20.2C5.2 16.9 8.1 15 12 15C15.9 15 18.8 16.9 18.8 20.2C18.8 20.6 18.4 20.9 18 20.9H6C5.6 20.9 5.2 20.6 5.2 20.2Z'
          }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 17.5],
        cutout: true,
        shapes: [{ type: 'path', d: 'M10.4 17.6L12 19.2L13.6 17.6' }]
      }
    ]
  },

  {
    id: 'astronaut-helmet',
    name: 'Astronaut Helmet',
    category: 'people-faces',
    tags: ['astronaut', 'space', 'helmet', 'cosmonaut', 'explorer', 'nasa', 'avatar'],
    sound: 'shutter-click',
    preset: 'float-bob',
    layers: [
      {
        role: 'accent',
        pivot: [19.4, 9],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'line', x1: 19.8, y1: 11.6, x2: 19.8, y2: 5.4 },
          { type: 'circle', cx: 19.8, cy: 4.5, r: 1, fillDot: true },
          { type: 'rect', x: 3.4, y: 10.4, width: 1.8, height: 4.4, rx: 0.9 }
        ]
      },
      {
        role: 'primary',
        pivot: [11.8, 12.4],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5.2 11.8C5.2 7.4 8 4.4 11.8 4.4C15.6 4.4 18.4 7.4 18.4 11.8V16.4C18.4 18.8 16.5 20.2 14.2 20.2H9.4C7.1 20.2 5.2 18.8 5.2 16.4V11.8Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [11.8, 12.2],
        cutout: true,
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 7.4, y: 8.6, width: 8.8, height: 6.4, rx: 2.6 }]
      },
      {
        role: 'detail',
        pivot: [11.8, 18.2],
        cutout: true,
        shapes: [{ type: 'line', x1: 9.6, y1: 17.8, x2: 14, y2: 17.8 }]
      }
    ]
  },

  {
    id: 'wizard-hat-face',
    name: 'Wizard',
    category: 'people-faces',
    tags: ['wizard', 'mage', 'magic', 'sorcerer', 'hat', 'fantasy', 'spell'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 16.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7.4 13.6H16.6V15.6C16.6 18.5 14.5 20.6 12 20.6C9.5 20.6 7.4 18.5 7.4 15.6V13.6Z'
          }
        ]
      },
      {
        role: 'primary',
        pivot: [12, 10],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.6 13.4C6.8 12.4 17.2 12.4 20.4 13.4C20.9 13.6 20.9 14.3 20.3 14.4C16.8 14.9 7.2 14.9 3.7 14.4C3.1 14.3 3.1 13.6 3.6 13.4Z'
          },
          {
            type: 'path',
            d: 'M6.8 13.2L10.8 3.8C11.2 3 12.3 2.9 12.9 3.5L15.6 6.2L14.2 7.2L17.2 13.2H6.8Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 16.5],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 10.2, cy: 16.4, r: 0.8, fillDot: true },
          { type: 'circle', cx: 13.8, cy: 16.4, r: 0.8, fillDot: true }
        ]
      },
      {
        role: 'accent',
        pivot: [18.8, 6.2],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 18.8, y1: 4.5, x2: 18.8, y2: 7.9 },
          { type: 'line', x1: 17.1, y1: 6.2, x2: 20.5, y2: 6.2 }
        ]
      }
    ]
  },

  {
    id: 'ninja-mask',
    name: 'Ninja',
    category: 'people-faces',
    tags: ['ninja', 'stealth', 'mask', 'warrior', 'shinobi', 'avatar', 'secret'],
    sound: 'whoosh-launch',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [17.4, 9],
        fillable: false,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M17.4 8.6L21 7' },
          { type: 'path', d: 'M17.6 10.2L20.8 11.2' }
        ]
      },
      {
        role: 'primary',
        pivot: [11.2, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 11.2, cy: 12, r: 8.2 }]
      },
      {
        role: 'detail',
        pivot: [11.2, 11.2],
        cutout: true,
        fillable: true,
        shapes: [{ type: 'rect', x: 5.6, y: 9.2, width: 11.2, height: 3.8, rx: 1.9 }]
      },
      {
        role: 'accent',
        pivot: [11.2, 11.1],
        shapes: [
          { type: 'circle', cx: 8.8, cy: 11.1, r: 0.9, fillDot: true },
          { type: 'circle', cx: 13.6, cy: 11.1, r: 0.9, fillDot: true }
        ]
      }
    ]
  },

  {
    id: 'hand-wave',
    name: 'Hand Wave',
    category: 'people-faces',
    tags: ['wave', 'hello', 'hi', 'bye', 'hand', 'greeting', 'welcome'],
    sound: 'bubble-pop',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [11.5, 19.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M7.8 12.2V6.6C7.8 5.9 8.4 5.3 9.1 5.3C9.8 5.3 10.4 5.9 10.4 6.6V10.6V4.6C10.4 3.9 11 3.3 11.7 3.3C12.4 3.3 13 3.9 13 4.6V10.6V5.5C13 4.8 13.6 4.2 14.3 4.2C15 4.2 15.6 4.8 15.6 5.5V11.2V7.8C15.6 7.1 16.2 6.5 16.9 6.5C17.6 6.5 18.2 7.1 18.2 7.8V14.4C18.2 18 15.5 20.6 12 20.6C8.8 20.6 6.8 18.8 5.4 16.2L4.2 13.8C3.8 13 4.1 12 4.9 11.7C5.7 11.3 6.6 11.7 7 12.5L7.8 14V12.2Z'
          }
        ]
      },
      {
        role: 'accent',
        pivot: [18.5, 5.5],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M18.6 3.5C19.8 4.4 20.6 5.6 21 7' },
          { type: 'path', d: 'M5.4 4.2C4.3 5.2 3.6 6.4 3.3 7.8' }
        ]
      }
    ]
  },

  {
    id: 'thumbs-up',
    name: 'Thumbs Up',
    category: 'people-faces',
    tags: ['thumbs-up', 'like', 'approve', 'good', 'yes', 'agree', 'upvote'],
    sound: 'lid-pop',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [5.2, 15.6],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 3.4, y: 11.2, width: 3.6, height: 8.8, rx: 1.3 }]
      },
      {
        role: 'primary',
        pivot: [9, 15.6],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M7 11.8L10.4 5.2C10.9 4.2 12 3.8 13 4.3C13.9 4.8 14.3 5.9 13.9 7L13 9.8H18C19.4 9.8 20.4 11 20.2 12.4L19.1 17.8C18.8 19.1 17.7 20 16.4 20H7V11.8Z'
          }
        ]
      },
      {
        role: 'accent',
        pivot: [17.5, 5.5],
        fillable: false,
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M16.8 5.8L18.4 4.2' }]
      }
    ]
  },

  {
    id: 'thumbs-down',
    name: 'Thumbs Down',
    category: 'people-faces',
    tags: ['thumbs-down', 'dislike', 'nope', 'bad', 'reject', 'downvote'],
    sound: 'soft-thud',
    preset: 'shake-no',
    layers: [
      {
        role: 'secondary',
        pivot: [5.2, 8.4],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 3.4, y: 4, width: 3.6, height: 8.8, rx: 1.3 }]
      },
      {
        role: 'primary',
        pivot: [9, 8.4],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M7 12.2L10.4 18.8C10.9 19.8 12 20.2 13 19.7C13.9 19.2 14.3 18.1 13.9 17L13 14.2H18C19.4 14.2 20.4 13 20.2 11.6L19.1 6.2C18.8 4.9 17.7 4 16.4 4H7V12.2Z'
          }
        ]
      }
    ]
  },

  {
    id: 'clapping-hands',
    name: 'Clapping Hands',
    category: 'people-faces',
    tags: ['clap', 'applause', 'bravo', 'congrats', 'kudos', 'cheer', 'hands'],
    sound: 'wood-tap',
    preset: 'snip-clamp',
    layers: [
      {
        role: 'secondary',
        pivot: [12.5, 18.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12.2 5.4L19.4 12.6C20.5 13.7 20.5 15.6 19.3 16.8L16.4 19.6C15.6 20.4 14.3 20.5 13.4 19.8L9.6 16L12.2 5.4Z'
          }
        ]
      },
      {
        role: 'primary',
        pivot: [10.5, 18.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M8.6 7.8L15.8 15C16.9 16.1 16.9 18 15.7 19.2C14.5 20.4 12.6 20.5 11.3 19.4L5.6 14.2C4.5 13.2 4.5 11.4 5.6 10.3L8.6 7.8Z'
          }
        ]
      },
      {
        role: 'accent',
        pivot: [7.2, 5.2],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 6.4, y1: 3.4, x2: 7.4, y2: 5.4 },
          { type: 'line', x1: 3.6, y1: 6.2, x2: 5.8, y2: 7 },
          { type: 'line', x1: 9.8, y1: 3.2, x2: 9.6, y2: 5.2 }
        ]
      }
    ]
  },

  {
    id: 'peace-hand',
    name: 'Peace Hand',
    category: 'people-faces',
    tags: ['peace', 'victory', 'v-sign', 'hand', 'chill', 'pose', 'win'],
    sound: 'bubble-pop',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 18.8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M9.6 11.4L7.4 5.4C7.1 4.6 7.6 3.7 8.4 3.4C9.2 3.1 10.1 3.6 10.4 4.4L12.2 9.6L14 4.4C14.3 3.6 15.2 3.1 16 3.4C16.8 3.7 17.3 4.6 17 5.4L14.8 11.4H16.2C17.4 11.4 18.4 12.4 18.4 13.6V15.4C18.4 18.4 15.9 20.6 12.5 20.6H11.2C8.2 20.6 6.2 18.4 6.2 15.4V13.6C6.2 12.4 7.2 11.4 8.4 11.4H9.6Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [12, 14.8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M9.6 14.4H13.6C14.3 14.4 14.8 14.9 14.8 15.6C14.8 16.3 14.3 16.8 13.6 16.8H10.4' }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 5],
        fillable: false,
        glass: 'accent',
        shapes: [{ type: 'line', x1: 12, y1: 3.4, x2: 12, y2: 4.8 }]
      }
    ]
  },

  {
    id: 'pointing-up',
    name: 'Pointing Up',
    category: 'people-faces',
    tags: ['point', 'index', 'finger', 'up', 'tap', 'idea', 'attention'],
    sound: 'wood-tap',
    preset: 'peek-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M9.6 11.2V5C9.6 4.1 10.3 3.4 11.2 3.4C12.1 3.4 12.8 4.1 12.8 5V10.6H14.6C15.5 10.6 16.2 11.3 16.2 12.2V12.6H17.2C18.1 12.6 18.8 13.3 18.8 14.2V15.6C18.8 18.4 16.4 20.6 13.2 20.6H11.2C8.3 20.6 6.2 18.6 6.2 15.8V13.4C6.2 12.2 7.2 11.2 8.4 11.2H9.6Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [13, 13.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 12.8, y1: 10.8, x2: 12.8, y2: 14.2 },
          { type: 'line', x1: 15.8, y1: 12.4, x2: 15.8, y2: 14.6 }
        ]
      },
      {
        role: 'accent',
        pivot: [11.2, 3.4],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M7.2 5.4C7.4 4.2 8 3.4 8.8 2.8' },
          { type: 'path', d: 'M15.2 5.4C15 4.2 14.4 3.4 13.6 2.8' }
        ]
      }
    ]
  },

  {
    id: 'flexed-bicep',
    name: 'Flexed Bicep',
    category: 'people-faces',
    tags: ['muscle', 'bicep', 'strong', 'flex', 'power', 'fitness', 'workout'],
    sound: 'double-thump',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [13, 16.8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M7.6 19.8H15.2C18.5 19.8 20.6 17.5 20.6 14.4C20.6 11.4 18.3 9.4 15.2 9.4C13.6 9.4 12.2 10.1 11.2 11.2L9.8 9.2L11.2 7.8C11.9 7.1 11.9 5.9 11.1 5.2C10.3 4.5 9.1 4.5 8.4 5.3L5.6 8.6C4.2 10.2 3.8 12.5 4.4 14.8L5.2 17.6C5.5 18.9 6.5 19.8 7.6 19.8Z'
          }
        ]
      },
      {
        role: 'detail',
        pivot: [13.5, 14],
        cutout: true,
        shapes: [{ type: 'path', d: 'M10.4 13.4C11.8 12.2 14.6 12 16.4 13.4' }]
      },
      {
        role: 'accent',
        pivot: [15.5, 6.2],
        fillable: false,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 15.5, y1: 4.2, x2: 15.5, y2: 6.6 },
          { type: 'line', x1: 18.2, y1: 5.8, x2: 19.8, y2: 4.6 }
        ]
      }
    ]
  },

  {
    id: 'footprints',
    name: 'Footprints',
    category: 'people-faces',
    tags: ['footprints', 'steps', 'walk', 'track', 'trail', 'pedometer', 'feet'],
    sound: 'soft-thud',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [8, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M7.4 7.8C9.2 7.8 10.4 9.5 10.2 11.8C10 13.6 9 14.6 9.2 16.2C9.4 17.6 8.5 18.6 7.3 18.6C6.1 18.6 5.2 17.4 5.4 15.8C5.6 14 4.8 12.8 4.8 10.8C4.8 9 5.9 7.8 7.4 7.8Z'
          },
          { type: 'circle', cx: 5.4, cy: 5.6, r: 0.8, fillDot: true },
          { type: 'circle', cx: 7.4, cy: 4.8, r: 0.9, fillDot: true },
          { type: 'circle', cx: 9.4, cy: 5.5, r: 0.75, fillDot: true }
        ]
      },
      {
        role: 'secondary',
        pivot: [16, 14.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M16.6 10.2C14.8 10.2 13.6 11.9 13.8 14.2C14 16 15 17 14.8 18.6C14.6 20 15.5 21 16.7 21C17.9 21 18.8 19.8 18.6 18.2C18.4 16.4 19.2 15.2 19.2 13.2C19.2 11.4 18.1 10.2 16.6 10.2Z'
          },
          { type: 'circle', cx: 14.6, cy: 7.9, r: 0.75, fillDot: true },
          { type: 'circle', cx: 16.6, cy: 7.2, r: 0.9, fillDot: true },
          { type: 'circle', cx: 18.6, cy: 8, r: 0.8, fillDot: true }
        ]
      }
    ]
  },

  {
    id: 'heart-hands',
    name: 'Heart Hands',
    category: 'people-faces',
    tags: ['heart-hands', 'love', 'care', 'support', 'community', 'kindness', 'charity'],
    sound: 'double-thump',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [7, 13.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M11.6 7.8C10.4 5.8 7.8 5.4 5.8 6.8C3.8 8.2 3.4 11.2 4.8 13.4L10.4 19.2C10.9 19.7 11.5 19.8 11.8 19.4V16.6L7.6 12.2C6.9 11.4 7 10.1 7.8 9.4C8.6 8.8 9.8 9 10.5 9.8L11.6 11V7.8Z'
          }
        ]
      },
      {
        role: 'secondary',
        pivot: [17, 13.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12.4 7.8C13.6 5.8 16.2 5.4 18.2 6.8C20.2 8.2 20.6 11.2 19.2 13.4L13.6 19.2C13.1 19.7 12.5 19.8 12.2 19.4V16.6L16.4 12.2C17.1 11.4 17 10.1 16.2 9.4C15.4 8.8 14.2 9 13.5 9.8L12.4 11V7.8Z'
          }
        ]
      },
      {
        role: 'accent',
        pivot: [12, 12.2],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M12 15.2C12 15.2 9.2 13.4 9.2 11.5C9.2 10.4 10 9.8 10.9 10C11.4 10.1 11.8 10.5 12 10.9C12.2 10.5 12.6 10.1 13.1 10C14 9.8 14.8 10.4 14.8 11.5C14.8 13.4 12 15.2 12 15.2Z'
          }
        ]
      }
    ]
  }
];
