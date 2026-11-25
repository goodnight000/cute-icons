import type { IconDef } from '../../types';

export const FILES_FOLDERS_ICONS: IconDef[] = [
  {
    id: 'file-blank',
    name: 'Blank File',
    category: 'files-folders',
    tags: ['file', 'document', 'page', 'blank', 'empty', 'sheet'],
    sound: 'paper-rustle',
    preset: 'flip-turn',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7 3H14L19 8V19A2 2 0 0 1 17 21H7A2 2 0 0 1 5 19V5A2 2 0 0 1 7 3Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [14, 8],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M14 3V6.5A1.5 1.5 0 0 0 15.5 8H19' },
        ],
      },
    ],
  },
  {
    id: 'file-text',
    name: 'Text Document',
    category: 'files-folders',
    tags: ['file', 'text', 'document', 'article', 'notes', 'doc'],
    sound: 'paper-rustle',
    preset: 'draw-write',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7 3H14L19 8V19A2 2 0 0 1 17 21H7A2 2 0 0 1 5 19V5A2 2 0 0 1 7 3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [14, 8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M14 3V6.5A1.5 1.5 0 0 0 15.5 8H19' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 14.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 8.5, y1: 11.8, x2: 15.5, y2: 11.8 },
          { type: 'line', x1: 8.5, y1: 14.8, x2: 15.5, y2: 14.8 },
          { type: 'line', x1: 8.5, y1: 17.8, x2: 13, y2: 17.8 },
        ],
      },
    ],
  },
  {
    id: 'file-code',
    name: 'Code File',
    category: 'files-folders',
    tags: ['file', 'code', 'source', 'script', 'dev', 'programming'],
    sound: 'tick-mech',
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
            d: 'M7 3H14L19 8V19A2 2 0 0 1 17 21H7A2 2 0 0 1 5 19V5A2 2 0 0 1 7 3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [14, 8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M14 3V6.5A1.5 1.5 0 0 0 15.5 8H19' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 14.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M9.8 12.5L7.8 14.5L9.8 16.5' },
          { type: 'path', d: 'M14.2 12.5L16.2 14.5L14.2 16.5' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 14.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12.6, y1: 11.8, x2: 11.4, y2: 17.2 },
        ],
      },
    ],
  },
  {
    id: 'file-image',
    name: 'Image File',
    category: 'files-folders',
    tags: ['file', 'image', 'photo', 'picture', 'jpg', 'png'],
    sound: 'shutter-click',
    preset: 'peek-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7 3H14L19 8V19A2 2 0 0 1 17 21H7A2 2 0 0 1 5 19V5A2 2 0 0 1 7 3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [14, 8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M14 3V6.5A1.5 1.5 0 0 0 15.5 8H19' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 16.2],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M7.6 17.8L10.5 14L12.7 16.3L14.4 14.6L16.6 17.8' },
        ],
      },
      {
        role: 'accent',
        pivot: [9.5, 11.2],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 9.5, cy: 11.2, r: 1.15, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'file-audio',
    name: 'Audio File',
    category: 'files-folders',
    tags: ['file', 'audio', 'music', 'mp3', 'sound', 'track'],
    sound: 'music-note',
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
            d: 'M7 3H14L19 8V19A2 2 0 0 1 17 21H7A2 2 0 0 1 5 19V5A2 2 0 0 1 7 3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [14, 8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M14 3V6.5A1.5 1.5 0 0 0 15.5 8H19' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12.5, 14.2],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M10.8 16.5V12L15 11V15.5' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 16],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 9.6, cy: 16.5, r: 1.2, fillDot: true },
          { type: 'circle', cx: 13.8, cy: 15.5, r: 1.2, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'file-video',
    name: 'Video File',
    category: 'files-folders',
    tags: ['file', 'video', 'movie', 'mp4', 'clip', 'play'],
    sound: 'shutter-click',
    preset: 'press-click',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7 3H14L19 8V19A2 2 0 0 1 17 21H7A2 2 0 0 1 5 19V5A2 2 0 0 1 7 3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [14, 8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M14 3V6.5A1.5 1.5 0 0 0 15.5 8H19' },
        ],
      },
      {
        role: 'accent',
        pivot: [12.2, 14.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M10.2 12.2A.7.7 0 0 1 11.3 11.6L15 13.9A.7.7 0 0 1 15 15.1L11.3 17.4A.7.7 0 0 1 10.2 16.8Z',
          },
        ],
      },
    ],
  },
  {
    id: 'file-zip',
    name: 'Zip Archive',
    category: 'files-folders',
    tags: ['file', 'zip', 'archive', 'compress', 'compressed', 'bundle'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7 3H14L19 8V19A2 2 0 0 1 17 21H7A2 2 0 0 1 5 19V5A2 2 0 0 1 7 3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [14, 8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M14 3V6.5A1.5 1.5 0 0 0 15.5 8H19' },
        ],
      },
      {
        role: 'secondary',
        pivot: [10.5, 9.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 9.5, y1: 6.5, x2: 11, y2: 6.5 },
          { type: 'line', x1: 10.5, y1: 9, x2: 12, y2: 9 },
          { type: 'line', x1: 9.5, y1: 11.5, x2: 11, y2: 11.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [10.8, 15.8],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 9.2, y: 13.8, width: 3.2, height: 4.2, rx: 1.2 },
        ],
      },
    ],
  },
  {
    id: 'file-check',
    name: 'Verified File',
    category: 'files-folders',
    tags: ['file', 'check', 'done', 'approved', 'verified', 'complete'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [10.8, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6 3H12.5L17.5 8V18.5A2 2 0 0 1 15.5 20.5H6A2 2 0 0 1 4 18.5V5A2 2 0 0 1 6 3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12.5, 8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M12.5 3V6.5A1.5 1.5 0 0 0 14 8H17.5' },
          { type: 'line', x1: 7.2, y1: 11.5, x2: 12.2, y2: 11.5 },
          { type: 'line', x1: 7.2, y1: 14.5, x2: 10.5, y2: 14.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [16.8, 16.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 16.8, cy: 16.8, r: 4 },
        ],
      },
      {
        role: 'accent',
        pivot: [16.8, 16.8],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M15.1 16.8L16.3 18L18.7 15.4' },
        ],
      },
    ],
  },
  {
    id: 'file-plus',
    name: 'New File',
    category: 'files-folders',
    tags: ['file', 'new', 'add', 'create', 'plus', 'document'],
    sound: 'bubble-pop',
    preset: 'press-click',
    layers: [
      {
        role: 'primary',
        pivot: [10.8, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6 3H12.5L17.5 8V18.5A2 2 0 0 1 15.5 20.5H6A2 2 0 0 1 4 18.5V5A2 2 0 0 1 6 3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12.5, 8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M12.5 3V6.5A1.5 1.5 0 0 0 14 8H17.5' },
          { type: 'line', x1: 7.2, y1: 11.5, x2: 12.2, y2: 11.5 },
          { type: 'line', x1: 7.2, y1: 14.5, x2: 10.5, y2: 14.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [16.8, 16.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 16.8, cy: 16.8, r: 4 },
        ],
      },
      {
        role: 'accent',
        pivot: [16.8, 16.8],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 16.8, y1: 15, x2: 16.8, y2: 18.6 },
          { type: 'line', x1: 15, y1: 16.8, x2: 18.6, y2: 16.8 },
        ],
      },
    ],
  },
  {
    id: 'file-search',
    name: 'Search File',
    category: 'files-folders',
    tags: ['file', 'search', 'find', 'inspect', 'lookup', 'magnifier'],
    sound: 'shutter-click',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [10.8, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6 3H12.5L17.5 8V18.5A2 2 0 0 1 15.5 20.5H6A2 2 0 0 1 4 18.5V5A2 2 0 0 1 6 3Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12.5, 8],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M12.5 3V6.5A1.5 1.5 0 0 0 14 8H17.5' },
          { type: 'line', x1: 7.2, y1: 10.8, x2: 11.2, y2: 10.8 },
        ],
      },
      {
        role: 'secondary',
        pivot: [15.2, 15.4],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 15.2, cy: 15.4, r: 3.3 },
        ],
      },
      {
        role: 'accent',
        pivot: [15.2, 15.4],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 17.6, y1: 17.8, x2: 20.2, y2: 20.4 },
        ],
      },
    ],
  },
  {
    id: 'folder',
    name: 'Folder',
    category: 'files-folders',
    tags: ['folder', 'directory', 'files', 'organize', 'collection'],
    sound: 'wood-tap',
    preset: 'lid-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3.5 6.5A2 2 0 0 1 5.5 4.5H9.2A2 2 0 0 1 10.8 5.3L12 6.8A1.5 1.5 0 0 0 13.2 7.4H18.5A2 2 0 0 1 20.5 9.4V17.5A2 2 0 0 1 18.5 19.5H5.5A2 2 0 0 1 3.5 17.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 10.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 3.5, y1: 10.5, x2: 20.5, y2: 10.5 },
        ],
      },
    ],
  },
  {
    id: 'folder-open',
    name: 'Open Folder',
    category: 'files-folders',
    tags: ['folder', 'open', 'browse', 'directory', 'explorer'],
    sound: 'wood-tap',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3.5 17.8V6.8A2 2 0 0 1 5.5 4.8H9.2A2 2 0 0 1 10.8 5.6L11.9 7A1.5 1.5 0 0 0 13.1 7.6H17.5A2 2 0 0 1 19.5 9.6V10.8H6.8A1.8 1.8 0 0 0 5.1 12.1L3.5 17.8Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 18],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.5 17.8L5.1 12.1A1.8 1.8 0 0 1 6.8 10.8H19.4A1.5 1.5 0 0 1 20.8 12.7L19.1 18.2A2 2 0 0 1 17.2 19.5H5A1.5 1.5 0 0 1 3.5 17.8Z',
          },
        ],
      },
    ],
  },
  {
    id: 'folder-plus',
    name: 'New Folder',
    category: 'files-folders',
    tags: ['folder', 'new', 'add', 'create', 'plus', 'directory'],
    sound: 'bubble-pop',
    preset: 'press-click',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3.5 6.5A2 2 0 0 1 5.5 4.5H9.2A2 2 0 0 1 10.8 5.3L12 6.8A1.5 1.5 0 0 0 13.2 7.4H18.5A2 2 0 0 1 20.5 9.4V17.5A2 2 0 0 1 18.5 19.5H5.5A2 2 0 0 1 3.5 17.5Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 13.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 12, y1: 11, x2: 12, y2: 16 },
          { type: 'line', x1: 9.5, y1: 13.5, x2: 14.5, y2: 13.5 },
        ],
      },
    ],
  },
  {
    id: 'folder-heart',
    name: 'Favorite Folder',
    category: 'files-folders',
    tags: ['folder', 'heart', 'favorite', 'love', 'saved', 'bookmark'],
    sound: 'double-thump',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3.5 6.5A2 2 0 0 1 5.5 4.5H9.2A2 2 0 0 1 10.8 5.3L12 6.8A1.5 1.5 0 0 0 13.2 7.4H18.5A2 2 0 0 1 20.5 9.4V17.5A2 2 0 0 1 18.5 19.5H5.5A2 2 0 0 1 3.5 17.5Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 13.8],
        cutout: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M12 16.5C12 16.5 9 14.6 9 12.5A1.6 1.6 0 0 1 12 11.7A1.6 1.6 0 0 1 15 12.5C15 14.6 12 16.5 12 16.5Z',
          },
        ],
      },
    ],
  },
  {
    id: 'archive-box',
    name: 'Archive Box',
    category: 'files-folders',
    tags: ['archive', 'box', 'storage', 'keep', 'records', 'banker'],
    sound: 'lid-pop',
    preset: 'lid-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 9H19.5V17.5A2 2 0 0 1 17.5 19.5H6.5A2 2 0 0 1 4.5 17.5V9Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 7],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3, y: 4.5, width: 18, height: 4.5, rx: 1.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 13],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 9.5, y: 12, width: 5, height: 2, rx: 1 },
        ],
      },
    ],
  },
  {
    id: 'package-box',
    name: 'Package Box',
    category: 'files-folders',
    tags: ['package', 'box', 'cube', '3d', 'crate', 'shipping'],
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
            d: 'M12 3.2L19.5 7.4A1.5 1.5 0 0 1 20.2 8.7V15.3A1.5 1.5 0 0 1 19.5 16.6L12 20.8L4.5 16.6A1.5 1.5 0 0 1 3.8 15.3V8.7A1.5 1.5 0 0 1 4.5 7.4Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M4.2 7.8L12 12L19.8 7.8' },
          { type: 'line', x1: 12, y1: 12, x2: 12, y2: 20.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 7.6],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 8.2, y1: 5.4, x2: 15.8, y2: 9.7 },
        ],
      },
    ],
  },
  {
    id: 'delivery-parcel',
    name: 'Delivery Parcel',
    category: 'files-folders',
    tags: ['parcel', 'delivery', 'shipping', 'cardboard', 'mail', 'box'],
    sound: 'soft-thud',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 4, y: 5.5, width: 16, height: 14.5, rx: 2.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 8],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M9.5 5.5V10.8L12 9.4L14.5 10.8V5.5' },
        ],
      },
      {
        role: 'detail',
        pivot: [9, 16],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7, y1: 15.2, x2: 10.8, y2: 15.2 },
          { type: 'line', x1: 7, y1: 17.3, x2: 9.5, y2: 17.3 },
        ],
      },
    ],
  },
  {
    id: 'clipboard',
    name: 'Clipboard',
    category: 'files-folders',
    tags: ['clipboard', 'paste', 'notes', 'board', 'list', 'task'],
    sound: 'metal-clink',
    preset: 'shackle-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 5, y: 5, width: 14, height: 16, rx: 2.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 8.5, y: 3, width: 7, height: 3.8, rx: 1.4 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 14],
        cutout: true,
        shapes: [
          { type: 'line', x1: 8.5, y1: 11, x2: 15.5, y2: 11 },
          { type: 'line', x1: 8.5, y1: 14, x2: 15.5, y2: 14 },
          { type: 'line', x1: 8.5, y1: 17, x2: 13, y2: 17 },
        ],
      },
    ],
  },
  {
    id: 'clipboard-check',
    name: 'Clipboard Check',
    category: 'files-folders',
    tags: ['clipboard', 'check', 'checklist', 'audit', 'done', 'inspection'],
    sound: 'sparkle-chime',
    preset: 'spark-burst',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 5, y: 5, width: 14, height: 16, rx: 2.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 8.5, y: 3, width: 7, height: 3.8, rx: 1.4 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 13.8],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M8.8 14L11 16.2L15.4 11.4' },
        ],
      },
    ],
  },
  {
    id: 'notebook',
    name: 'Notebook',
    category: 'files-folders',
    tags: ['notebook', 'journal', 'spiral', 'diary', 'notes', 'pad'],
    sound: 'paper-rustle',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12.5, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 5.5, y: 3.5, width: 14, height: 17, rx: 2.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [5.5, 12],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 3.8, y1: 7.5, x2: 7.2, y2: 7.5 },
          { type: 'line', x1: 3.8, y1: 12, x2: 7.2, y2: 12 },
          { type: 'line', x1: 3.8, y1: 16.5, x2: 7.2, y2: 16.5 },
        ],
      },
      {
        role: 'detail',
        pivot: [13, 11],
        cutout: true,
        shapes: [
          { type: 'rect', x: 9.8, y: 7.5, width: 6.2, height: 3.5, rx: 0.9 },
          { type: 'line', x1: 9.8, y1: 14.5, x2: 15.8, y2: 14.5 },
        ],
      },
    ],
  },
  {
    id: 'book-closed',
    name: 'Closed Book',
    category: 'files-folders',
    tags: ['book', 'closed', 'hardcover', 'read', 'library', 'manual'],
    sound: 'wood-tap',
    preset: 'flip-turn',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5.5 5A2 2 0 0 1 7.5 3H17.5A1.5 1.5 0 0 1 19 4.5V17.5H7.5A2 2 0 0 0 5.5 19.2Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 19.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5.5 19.2A1.8 1.8 0 0 0 7.3 21H18.5A.5.5 0 0 0 19 20.5V17.5H7.5A2 2 0 0 0 5.5 19.2Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [14.5, 6],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M13 3V8.6L14.5 7.4L16 8.6V3' },
          { type: 'line', x1: 8.5, y1: 3, x2: 8.5, y2: 17.5 },
        ],
      },
    ],
  },
  {
    id: 'book-open',
    name: 'Open Book',
    category: 'files-folders',
    tags: ['book', 'open', 'reading', 'study', 'guide', 'pages'],
    sound: 'paper-rustle',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12, 18],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12 6.5C10.2 5.2 7.2 4.8 4.2 5.3A1.2 1.2 0 0 0 3.2 6.5V17.2A1.2 1.2 0 0 0 4.4 18.4C7.2 18 10.2 18.4 12 19.6Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 18],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 6.5C13.8 5.2 16.8 4.8 19.8 5.3A1.2 1.2 0 0 1 20.8 6.5V17.2A1.2 1.2 0 0 1 19.6 18.4C16.8 18 13.8 18.4 12 19.6Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 6, y1: 9.5, x2: 9.4, y2: 9.8 },
          { type: 'line', x1: 6, y1: 13, x2: 9.4, y2: 13.3 },
          { type: 'line', x1: 14.6, y1: 9.8, x2: 18, y2: 9.5 },
          { type: 'line', x1: 14.6, y1: 13.3, x2: 18, y2: 13 },
        ],
      },
    ],
  },
  {
    id: 'newspaper',
    name: 'Newspaper',
    category: 'files-folders',
    tags: ['newspaper', 'news', 'press', 'article', 'daily', 'headline'],
    sound: 'paper-rustle',
    preset: 'flip-turn',
    layers: [
      {
        role: 'primary',
        pivot: [10.8, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4 5A1.5 1.5 0 0 1 5.5 3.5H16A1.5 1.5 0 0 1 17.5 5V18.5A2 2 0 0 1 15.5 20.5H6A2 2 0 0 1 4 18.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [18.5, 14.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M17.5 8H19A1.5 1.5 0 0 1 20.5 9.5V18A2.5 2.5 0 0 1 18 20.5H15.5A2 2 0 0 0 17.5 18.5V8Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [10.8, 12],
        cutout: true,
        shapes: [
          { type: 'rect', x: 6.8, y: 6.8, width: 4.4, height: 4.2, rx: 0.8 },
          { type: 'line', x1: 13.2, y1: 7.6, x2: 15, y2: 7.6 },
          { type: 'line', x1: 13.2, y1: 10.2, x2: 15, y2: 10.2 },
          { type: 'line', x1: 6.8, y1: 14, x2: 15, y2: 14 },
          { type: 'line', x1: 6.8, y1: 16.8, x2: 13.5, y2: 16.8 },
        ],
      },
    ],
  },
  {
    id: 'receipt',
    name: 'Receipt',
    category: 'files-folders',
    tags: ['receipt', 'bill', 'slip', 'order', 'expense', 'proof'],
    sound: 'paper-rustle',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6 4.5A1.5 1.5 0 0 1 7.5 3H16.5A1.5 1.5 0 0 1 18 4.5V20.5L16 19L14 20.5L12 19L10 20.5L8 19L6 20.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 11],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 8.8, y1: 7.5, x2: 15.2, y2: 7.5 },
          { type: 'line', x1: 8.8, y1: 11, x2: 15.2, y2: 11 },
          { type: 'line', x1: 8.8, y1: 14.5, x2: 12.2, y2: 14.5 },
        ],
      },
      {
        role: 'accent',
        pivot: [14.8, 14.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 14.8, cy: 14.5, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'scroll-paper',
    name: 'Paper Scroll',
    category: 'files-folders',
    tags: ['scroll', 'parchment', 'script', 'ancient', 'certificate', 'manuscript'],
    sound: 'paper-rustle',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12.5, 10],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7 5.5A2 2 0 0 1 9 3.5H18A2 2 0 0 1 20 5.5V7A1.5 1.5 0 0 1 18.5 8.5H17V16H7V5.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [10, 17.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 4, y: 15.5, width: 12.5, height: 4.5, rx: 2.25 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 10.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 9.8, y1: 8.5, x2: 14.2, y2: 8.5 },
          { type: 'line', x1: 9.8, y1: 11.8, x2: 13.6, y2: 11.8 },
        ],
      },
    ],
  },
  {
    id: 'paperclip',
    name: 'Paperclip',
    category: 'files-folders',
    tags: ['paperclip', 'attach', 'attachment', 'clip', 'bind', 'file'],
    sound: 'metal-clink',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M18.2 10.8L10.8 18.2A4.3 4.3 0 0 1 4.7 12.1L12.5 4.3A2.9 2.9 0 0 1 16.6 8.4L13.8 11.2',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [11, 12],
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M13.8 11.2L9.2 15.8A1.5 1.5 0 0 1 7.1 13.7L13.4 7.4',
          },
        ],
      },
    ],
  },
  {
    id: 'ring-binder',
    name: 'Ring Binder',
    category: 'files-folders',
    tags: ['binder', 'folder', 'records', 'office', 'catalog', 'filing'],
    sound: 'metal-clink',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 5, y: 3.5, width: 14, height: 17, rx: 2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 9.2, y1: 3.5, x2: 9.2, y2: 20.5 },
          { type: 'rect', x: 11.5, y: 7, width: 5, height: 3.5, rx: 0.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [7.1, 16.8],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 7.1, cy: 16.8, r: 1.05 },
          { type: 'circle', cx: 7.1, cy: 7.5, r: 0.8, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'file-cabinet',
    name: 'File Cabinet',
    category: 'files-folders',
    tags: ['cabinet', 'drawer', 'filing', 'archive', 'office', 'storage'],
    sound: 'metal-clink',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 4.5, y: 3.5, width: 15, height: 17, rx: 2.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 4.5, y1: 12, x2: 19.5, y2: 12 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 9.8, y1: 7.8, x2: 14.2, y2: 7.8 },
          { type: 'line', x1: 9.8, y1: 16.2, x2: 14.2, y2: 16.2 },
        ],
      },
    ],
  },
  {
    id: 'hard-drive',
    name: 'Hard Drive',
    category: 'files-folders',
    tags: ['hard drive', 'hdd', 'ssd', 'disk', 'storage', 'backup'],
    sound: 'tick-mech',
    preset: 'press-click',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 9],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4 13.5L6.5 6A2 2 0 0 1 8.4 4.5H15.6A2 2 0 0 1 17.5 6L20 13.5Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 16],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3.5, y: 12.5, width: 17, height: 7, rx: 2 },
        ],
      },
      {
        role: 'accent',
        pivot: [14, 16],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 6.8, y1: 16, x2: 10.2, y2: 16 },
          { type: 'circle', cx: 13.8, cy: 16, r: 0.85, fillDot: true },
          { type: 'circle', cx: 16.8, cy: 16, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'sd-card',
    name: 'SD Card',
    category: 'files-folders',
    tags: ['sd card', 'memory', 'flash', 'storage', 'camera', 'chip'],
    sound: 'shutter-click',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M9.5 3.5H17A2 2 0 0 1 19 5.5V18.5A2 2 0 0 1 17 20.5H7A2 2 0 0 1 5 18.5V8L9.5 3.5Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [13, 8],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 10.5, y1: 6.5, x2: 10.5, y2: 9.5 },
          { type: 'line', x1: 13, y1: 6.5, x2: 13, y2: 9.5 },
          { type: 'line', x1: 15.5, y1: 6.5, x2: 15.5, y2: 9.5 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15.3],
        cutout: true,
        shapes: [
          { type: 'rect', x: 8, y: 13.2, width: 8, height: 4.2, rx: 1 },
        ],
      },
    ],
  },
  {
    id: 'usb-drive',
    name: 'USB Drive',
    category: 'files-folders',
    tags: ['usb', 'flash drive', 'thumb drive', 'stick', 'storage', 'portable'],
    sound: 'metal-clink',
    preset: 'shackle-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 14.8],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 6.5, y: 9, width: 11, height: 11.5, rx: 2.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 6.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M8.5 9V4.5A1 1 0 0 1 9.5 3.5H14.5A1 1 0 0 1 15.5 4.5V9Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 10],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 10.6, cy: 6.2, r: 0.65, fillDot: true },
          { type: 'circle', cx: 13.4, cy: 6.2, r: 0.65, fillDot: true },
          { type: 'line', x1: 10.2, y1: 14.8, x2: 13.8, y2: 14.8 },
        ],
      },
    ],
  },
  {
    id: 'database',
    name: 'Database',
    category: 'files-folders',
    tags: ['database', 'db', 'sql', 'server', 'data', 'storage'],
    sound: 'soft-thud',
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
            d: 'M4.5 6.5V17.5C4.5 19.2 7.9 20.5 12 20.5C16.1 20.5 19.5 19.2 19.5 17.5V6.5',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 6.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'ellipse', cx: 12, cy: 6.5, rx: 7.5, ry: 3 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 13.5],
        cutout: true,
        shapes: [
          {
            type: 'path',
            d: 'M4.5 12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12',
          },
        ],
      },
    ],
  },
  {
    id: 'layers-stack',
    name: 'Layers Stack',
    category: 'files-folders',
    tags: ['layers', 'stack', 'pages', 'sheets', 'depth', 'deck'],
    sound: 'paper-rustle',
    preset: 'float-bob',
    layers: [
      {
        role: 'primary',
        pivot: [12, 7.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M12 3.5L20 7.8L12 12.1L4 7.8Z' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 14],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M4 12.2L12 16.5L20 12.2' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 18],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M4 16.2L12 20.5L20 16.2' },
        ],
      },
    ],
  },
  {
    id: 'kanban-board',
    name: 'Kanban Board',
    category: 'files-folders',
    tags: ['kanban', 'board', 'columns', 'tasks', 'project', 'workflow'],
    sound: 'wood-tap',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.5, y: 4.5, width: 17, height: 15, rx: 2.2 },
        ],
      },
      {
        role: 'secondary',
        pivot: [9.7, 11.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 5.7, y: 7.3, width: 3.4, height: 9, rx: 1 },
          { type: 'rect', x: 10.3, y: 7.3, width: 3.4, height: 5.5, rx: 1 },
        ],
      },
      {
        role: 'accent',
        pivot: [16.6, 11.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'rect', x: 14.9, y: 7.3, width: 3.4, height: 7.5, rx: 1 },
        ],
      },
    ],
  },
];
