import type { IconDef } from '../../types';

export const MEDIA_AUDIO_ICONS: IconDef[] = [
  {
    id: 'play',
    name: 'Play',
    category: 'media-audio',
    tags: ['start', 'resume', 'video', 'music', 'stream', 'triangle'],
    sound: 'wood-tap',
    preset: 'press-click',
    layers: [
      {
        role: 'primary',
        pivot: [11, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M7 4.8a1.8 1.8 0 0 1 2.7-1.5l10.2 6.2a2.8 2.8 0 0 1 0 4.8L9.7 20.5A1.8 1.8 0 0 1 7 19V4.8Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [10.8, 12],
        cutout: true,
        shapes: [{ type: 'line', x1: 10, y1: 8.6, x2: 10, y2: 15.4 }],
      },
    ],
  },
  {
    id: 'pause',
    name: 'Pause',
    category: 'media-audio',
    tags: ['hold', 'wait', 'stop', 'break', 'playback'],
    sound: 'wood-tap',
    preset: 'press-click',
    layers: [
      {
        role: 'primary',
        pivot: [8.1, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 5.5, y: 4.2, width: 5.2, height: 15.6, rx: 2 }],
      },
      {
        role: 'secondary',
        pivot: [15.9, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 13.3, y: 4.2, width: 5.2, height: 15.6, rx: 2 }],
      },
    ],
  },
  {
    id: 'stop',
    name: 'Stop',
    category: 'media-audio',
    tags: ['halt', 'end', 'square', 'playback', 'media'],
    sound: 'soft-thud',
    preset: 'press-click',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 4.4, y: 4.4, width: 15.2, height: 15.2, rx: 3.4 }],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [{ type: 'rect', x: 9.2, y: 9.2, width: 5.6, height: 5.6, rx: 1.4 }],
      },
    ],
  },
  {
    id: 'skip-forward',
    name: 'Skip Forward',
    category: 'media-audio',
    tags: ['next', 'track', 'forward', 'playback', 'jump'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [9.5, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 5.8a1.4 1.4 0 0 1 2.2-1.2l8.1 5.6a2.1 2.1 0 0 1 0 3.6l-8.1 5.6a1.4 1.4 0 0 1-2.2-1.2V5.8Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [18.1, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 16.7, y: 4.8, width: 2.8, height: 14.4, rx: 1.4 }],
      },
    ],
  },
  {
    id: 'skip-back',
    name: 'Skip Back',
    category: 'media-audio',
    tags: ['previous', 'back', 'track', 'playback', 'restart'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [5.9, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 4.5, y: 4.8, width: 2.8, height: 14.4, rx: 1.4 }],
      },
      {
        role: 'primary',
        pivot: [14.5, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M19.5 5.8a1.4 1.4 0 0 0-2.2-1.2l-8.1 5.6a2.1 2.1 0 0 0 0 3.6l8.1 5.6a1.4 1.4 0 0 0 2.2-1.2V5.8Z',
          },
        ],
      },
    ],
  },
  {
    id: 'fast-forward',
    name: 'Fast Forward',
    category: 'media-audio',
    tags: ['seek', 'speed', 'ahead', 'double', 'playback'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'secondary',
        pivot: [7.5, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3.2 6.8a1.3 1.3 0 0 1 2-1.1l6.2 4.7a2 2 0 0 1 0 3.2l-6.2 4.7a1.3 1.3 0 0 1-2-1.1V6.8Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [16.5, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12.2 6.8a1.3 1.3 0 0 1 2-1.1l6.2 4.7a2 2 0 0 1 0 3.2l-6.2 4.7a1.3 1.3 0 0 1-2-1.1V6.8Z',
          },
        ],
      },
    ],
  },
  {
    id: 'rewind',
    name: 'Rewind',
    category: 'media-audio',
    tags: ['back', 'seek', 'reverse', 'double', 'playback'],
    sound: 'whoosh-launch',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [7.5, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M11.8 6.8a1.3 1.3 0 0 0-2-1.1L3.6 10.4a2 2 0 0 0 0 3.2l6.2 4.7a1.3 1.3 0 0 0 2-1.1V6.8Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [16.5, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M20.8 6.8a1.3 1.3 0 0 0-2-1.1l-6.2 4.7a2 2 0 0 0 0 3.2l6.2 4.7a1.3 1.3 0 0 0 2-1.1V6.8Z',
          },
        ],
      },
    ],
  },
  {
    id: 'volume-high',
    name: 'Volume High',
    category: 'media-audio',
    tags: ['sound', 'audio', 'loud', 'speaker', 'waves'],
    sound: 'music-note',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [7.5, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.4 9.2h2.8l4.4-3.7a1.1 1.1 0 0 1 1.8.8v11.4a1.1 1.1 0 0 1-1.8.8l-4.4-3.7H4.4a1.6 1.6 0 0 1-1.6-1.6v-2.4a1.6 1.6 0 0 1 1.6-1.6Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [16, 12],
        glass: 'front',
        shapes: [{ type: 'path', d: 'M16.2 9a4.4 4.4 0 0 1 0 6' }],
      },
      {
        role: 'accent',
        pivot: [18.8, 12],
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M18.8 6.2a8.2 8.2 0 0 1 0 11.6' }],
      },
    ],
  },
  {
    id: 'volume-mute',
    name: 'Volume Mute',
    category: 'media-audio',
    tags: ['silent', 'sound-off', 'quiet', 'audio', 'mute'],
    sound: 'soft-thud',
    preset: 'shake-no',
    layers: [
      {
        role: 'primary',
        pivot: [7.5, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M4.4 9.2h2.8l4.4-3.7a1.1 1.1 0 0 1 1.8.8v11.4a1.1 1.1 0 0 1-1.8.8l-4.4-3.7H4.4a1.6 1.6 0 0 1-1.6-1.6v-2.4a1.6 1.6 0 0 1 1.6-1.6Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [18.5, 12],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 16.4, y1: 9.8, x2: 20.8, y2: 14.2 },
          { type: 'line', x1: 20.8, y1: 9.8, x2: 16.4, y2: 14.2 },
        ],
      },
    ],
  },
  {
    id: 'music-note',
    name: 'Music Note',
    category: 'media-audio',
    tags: ['song', 'melody', 'audio', 'tune', 'eighth-note'],
    sound: 'music-note',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 16.5],
        glass: 'back',
        shapes: [{ type: 'path', d: 'M12.2 17.2V4.4c2.8.8 5.2 2.4 5.8 5.4' }],
      },
      {
        role: 'primary',
        pivot: [9.2, 17.6],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'ellipse', cx: 9, cy: 17.6, rx: 3.3, ry: 2.6 }],
      },
      {
        role: 'accent',
        pivot: [18.2, 12],
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 18.2, cy: 12.2, r: 0.9, fillDot: true }],
      },
    ],
  },
  {
    id: 'music-double',
    name: 'Music Double',
    category: 'media-audio',
    tags: ['notes', 'playlist', 'song', 'melody', 'beamed', 'concert'],
    sound: 'music-note',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [14, 6.2],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M9.4 17.4V6.4l10-2.4v11.2' },
          { type: 'line', x1: 9.4, y1: 9.6, x2: 19.4, y2: 7.2 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 17],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'ellipse', cx: 6.8, cy: 17.8, rx: 2.7, ry: 2.2 },
          { type: 'ellipse', cx: 16.8, cy: 15.6, rx: 2.7, ry: 2.2 },
        ],
      },
    ],
  },
  {
    id: 'disc-cd',
    name: 'Disc CD',
    category: 'media-audio',
    tags: ['album', 'compact-disc', 'dvd', 'optical', 'music'],
    sound: 'metal-clink',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9.2 }],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 2.8 }],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M6.8 9.2A5.8 5.8 0 0 1 9.5 6.6' },
          { type: 'path', d: 'M14.5 17.4a5.8 5.8 0 0 0 2.7-2.6' },
        ],
      },
    ],
  },
  {
    id: 'vinyl-record',
    name: 'Vinyl Record',
    category: 'media-audio',
    tags: ['lp', 'turntable', 'retro', 'album', 'music', 'dj'],
    sound: 'music-note',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9.4 }],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M6.2 12a5.8 5.8 0 0 1 5.8-5.8' },
          { type: 'path', d: 'M17.8 12a5.8 5.8 0 0 1-5.8 5.8' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 12, r: 3.4 },
          { type: 'circle', cx: 12, cy: 12, r: 0.8, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'headphones',
    name: 'Headphones',
    category: 'media-audio',
    tags: ['listen', 'music', 'audio', 'headset', 'studio', 'ears'],
    sound: 'double-thump',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6.5],
        glass: 'back',
        shapes: [{ type: 'path', d: 'M4.2 14v-2a7.8 7.8 0 0 1 15.6 0v2' }],
      },
      {
        role: 'primary',
        pivot: [12, 15.8],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 3, y: 12.2, width: 4.4, height: 7.4, rx: 2.2 },
          { type: 'rect', x: 16.6, y: 12.2, width: 4.4, height: 7.4, rx: 2.2 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15.8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 5.2, y1: 14.5, x2: 5.2, y2: 17.3 },
          { type: 'line', x1: 18.8, y1: 14.5, x2: 18.8, y2: 17.3 },
        ],
      },
    ],
  },
  {
    id: 'speaker',
    name: 'Speaker',
    category: 'media-audio',
    tags: ['woofer', 'bass', 'hifi', 'sound', 'stereo', 'cabinet'],
    sound: 'double-thump',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 4.8, y: 2.8, width: 14.4, height: 18.4, rx: 3 }],
      },
      {
        role: 'secondary',
        pivot: [12, 14.8],
        cutout: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 14.8, r: 3.8 }],
      },
      {
        role: 'accent',
        pivot: [12, 11],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 12, cy: 7.4, r: 1.45, fillDot: true },
          { type: 'circle', cx: 12, cy: 14.8, r: 1.15, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'microphone',
    name: 'Microphone',
    category: 'media-audio',
    tags: ['mic', 'voice', 'record', 'sing', 'podcast', 'studio'],
    sound: 'wood-tap',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 17],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M5.8 10.6a6.2 6.2 0 0 0 12.4 0' },
          { type: 'line', x1: 12, y1: 16.8, x2: 12, y2: 20.8 },
          { type: 'line', x1: 8.4, y1: 20.8, x2: 15.6, y2: 20.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 8.5],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 8.6, y: 2.8, width: 6.8, height: 11, rx: 3.4 }],
      },
      {
        role: 'detail',
        pivot: [12, 8],
        cutout: true,
        shapes: [
          { type: 'line', x1: 10.4, y1: 6.8, x2: 13.6, y2: 6.8 },
          { type: 'line', x1: 10.4, y1: 9.6, x2: 13.6, y2: 9.6 },
        ],
      },
    ],
  },
  {
    id: 'mic-off',
    name: 'Mic Off',
    category: 'media-audio',
    tags: ['mute', 'silent', 'microphone', 'voice-off', 'quiet'],
    sound: 'soft-thud',
    preset: 'shake-no',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 17],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M5.8 10.6a6.2 6.2 0 0 0 12.4 0' },
          { type: 'line', x1: 12, y1: 16.8, x2: 12, y2: 20.8 },
          { type: 'line', x1: 8.4, y1: 20.8, x2: 15.6, y2: 20.8 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 8.5],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 8.6, y: 2.8, width: 6.8, height: 11, rx: 3.4 }],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        glass: 'accent',
        shapes: [{ type: 'line', x1: 3.5, y1: 3.5, x2: 20.5, y2: 20.5 }],
      },
    ],
  },
  {
    id: 'camera',
    name: 'Camera',
    category: 'media-audio',
    tags: ['photo', 'snapshot', 'lens', 'picture', 'dslr', 'capture'],
    sound: 'shutter-click',
    preset: 'shutter-snap',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5.4 7h2.4l1.2-2a1.8 1.8 0 0 1 1.5-.8h3a1.8 1.8 0 0 1 1.5.8l1.2 2h2.4a2.8 2.8 0 0 1 2.8 2.8v7.4a2.8 2.8 0 0 1-2.8 2.8H5.4a2.8 2.8 0 0 1-2.8-2.8V9.8A2.8 2.8 0 0 1 5.4 7Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 13.2],
        cutout: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 13.2, r: 3.6 }],
      },
      {
        role: 'accent',
        pivot: [18, 10],
        cutout: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 18, cy: 10, r: 1, fillDot: true }],
      },
    ],
  },
  {
    id: 'camera-off',
    name: 'Camera Off',
    category: 'media-audio',
    tags: ['no-photo', 'privacy', 'lens-off', 'disabled', 'block'],
    sound: 'shutter-click',
    preset: 'shake-no',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M5.4 7h2.4l1.2-2a1.8 1.8 0 0 1 1.5-.8h3a1.8 1.8 0 0 1 1.5.8l1.2 2h2.4a2.8 2.8 0 0 1 2.8 2.8v7.4a2.8 2.8 0 0 1-2.8 2.8H5.4a2.8 2.8 0 0 1-2.8-2.8V9.8A2.8 2.8 0 0 1 5.4 7Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 13.2],
        cutout: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 13.2, r: 3.4 }],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        glass: 'accent',
        shapes: [{ type: 'line', x1: 3.4, y1: 3.4, x2: 20.6, y2: 20.6 }],
      },
    ],
  },
  {
    id: 'film-strip',
    name: 'Film Strip',
    category: 'media-audio',
    tags: ['cinema', 'movie', 'reel', 'video', 'frames', 'clip'],
    sound: 'tick-mech',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 3.2, y: 3.2, width: 17.6, height: 17.6, rx: 2.8 }],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 7.2, y1: 3.6, x2: 7.2, y2: 20.4 },
          { type: 'line', x1: 16.8, y1: 3.6, x2: 16.8, y2: 20.4 },
          { type: 'line', x1: 7.4, y1: 12, x2: 16.6, y2: 12 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 3.6, y1: 8, x2: 7, y2: 8 },
          { type: 'line', x1: 3.6, y1: 12, x2: 7, y2: 12 },
          { type: 'line', x1: 3.6, y1: 16, x2: 7, y2: 16 },
          { type: 'line', x1: 17, y1: 8, x2: 20.4, y2: 8 },
          { type: 'line', x1: 17, y1: 12, x2: 20.4, y2: 12 },
          { type: 'line', x1: 17, y1: 16, x2: 20.4, y2: 16 },
        ],
      },
    ],
  },
  {
    id: 'clapperboard',
    name: 'Clapperboard',
    category: 'media-audio',
    tags: ['cinema', 'director', 'action', 'slate', 'film', 'scene'],
    sound: 'wood-tap',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12, 15.2],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 3.2, y: 9.8, width: 17.6, height: 10.8, rx: 2.4 }],
      },
      {
        role: 'secondary',
        pivot: [4, 9.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.4 7.6 19.6 3.5a1.5 1.5 0 0 1 1.8 1.1l.4 1.6a1.5 1.5 0 0 1-1.1 1.8L4.5 12.1a1.5 1.5 0 0 1-1.8-1.1l-.4-1.6a1.5 1.5 0 0 1 1.1-1.8Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 13],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 7.4, y1: 6.7, x2: 9.6, y2: 10.6 },
          { type: 'line', x1: 13.4, y1: 5.2, x2: 15.6, y2: 9.1 },
          { type: 'line', x1: 6.8, y1: 15.4, x2: 14.5, y2: 15.4 },
        ],
      },
    ],
  },
  {
    id: 'tv-retro',
    name: 'Retro TV',
    category: 'media-audio',
    tags: ['television', 'crt', 'vintage', 'broadcast', 'screen', 'show'],
    sound: 'tick-mech',
    preset: 'blink-wink',
    layers: [
      {
        role: 'accent',
        pivot: [12, 7.6],
        glass: 'accent',
        shapes: [
          { type: 'polyline', points: '8,3.4 12,7.6 16.5,3.4' },
          { type: 'circle', cx: 8, cy: 3.4, r: 0.75, fillDot: true },
          { type: 'circle', cx: 16.5, cy: 3.4, r: 0.75, fillDot: true },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14.2],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 2.8, y: 7.6, width: 18.4, height: 13.2, rx: 3 }],
      },
      {
        role: 'secondary',
        pivot: [10.4, 14.2],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 5.4, y: 10.2, width: 9.6, height: 8, rx: 1.8 },
          { type: 'circle', cx: 17.8, cy: 12.2, r: 1, fillDot: true },
          { type: 'circle', cx: 17.8, cy: 15.8, r: 1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'aperture',
    name: 'Aperture',
    category: 'media-audio',
    tags: ['shutter', 'lens', 'iris', 'photography', 'focus', 'optics'],
    sound: 'shutter-click',
    preset: 'shutter-snap',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 9.2 }],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 14.1, y1: 8.3, x2: 19.6, y2: 17.8 },
          { type: 'line', x1: 9.9, y1: 8.3, x2: 20.8, y2: 8.3 },
          { type: 'line', x1: 7.8, y1: 12, x2: 13.3, y2: 2.8 },
          { type: 'line', x1: 9.9, y1: 15.7, x2: 4.4, y2: 6.2 },
          { type: 'line', x1: 14.1, y1: 15.7, x2: 3.2, y2: 15.7 },
          { type: 'line', x1: 16.2, y1: 12, x2: 10.7, y2: 21.2 },
        ],
      },
    ],
  },
  {
    id: 'image-frame',
    name: 'Image Frame',
    category: 'media-audio',
    tags: ['photo', 'picture', 'landscape', 'art', 'gallery', 'thumbnail'],
    sound: 'paper-rustle',
    preset: 'peek-pop',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 3.2, y: 3.6, width: 17.6, height: 16.8, rx: 3 }],
      },
      {
        role: 'secondary',
        pivot: [12, 15.4],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M4.4 17.4 9.2 12.2a1.4 1.4 0 0 1 2 0l2.6 2.6 1.8-1.8a1.4 1.4 0 0 1 2 0l2.2 2.4' },
        ],
      },
      {
        role: 'accent',
        pivot: [8.8, 8.6],
        cutout: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 8.8, cy: 8.6, r: 1.5, fillDot: true }],
      },
    ],
  },
  {
    id: 'gallery-stack',
    name: 'Gallery Stack',
    category: 'media-audio',
    tags: ['photos', 'album', 'carousel', 'collection', 'images', 'deck'],
    sound: 'paper-rustle',
    preset: 'flip-turn',
    layers: [
      {
        role: 'secondary',
        pivot: [14.2, 9.8],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M7.4 6.6V5.4a2.4 2.4 0 0 1 2.4-2.4h8.8a2.4 2.4 0 0 1 2.4 2.4v8.8a2.4 2.4 0 0 1-2.4 2.4h-1.2',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [10.2, 13.8],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 3, y: 6.8, width: 14.2, height: 14.2, rx: 2.8 }],
      },
      {
        role: 'detail',
        pivot: [10.1, 14.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'polyline', points: '4.4,17.8 8.2,13.6 11,16.2 12.8,14.4 15.8,17.8' },
          { type: 'circle', cx: 7.4, cy: 10.8, r: 1.1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'waveform',
    name: 'Waveform',
    category: 'media-audio',
    tags: ['audio', 'voice', 'soundwave', 'spectrum', 'recording', 'pulse'],
    sound: 'music-note',
    preset: 'heartbeat-wave',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 3.4, y1: 10, x2: 3.4, y2: 14 },
          { type: 'line', x1: 20.6, y1: 10, x2: 20.6, y2: 14 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 12],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 7.7, y1: 6.8, x2: 7.7, y2: 17.2 },
          { type: 'line', x1: 16.3, y1: 6.8, x2: 16.3, y2: 17.2 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12],
        glass: 'accent',
        shapes: [{ type: 'line', x1: 12, y1: 3.5, x2: 12, y2: 20.5 }],
      },
    ],
  },
  {
    id: 'equalizer',
    name: 'Equalizer',
    category: 'media-audio',
    tags: ['eq', 'mixer', 'sliders', 'faders', 'audio', 'levels'],
    sound: 'tick-mech',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 6, y1: 4, x2: 6, y2: 20 },
          { type: 'line', x1: 12, y1: 4, x2: 12, y2: 20 },
          { type: 'line', x1: 18, y1: 4, x2: 18, y2: 20 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 6, cy: 14.5, r: 2.2 },
          { type: 'circle', cx: 12, cy: 8.5, r: 2.2 },
          { type: 'circle', cx: 18, cy: 13, r: 2.2 },
        ],
      },
    ],
  },
  {
    id: 'guitar',
    name: 'Guitar',
    category: 'media-audio',
    tags: ['acoustic', 'instrument', 'rock', 'strings', 'music', 'strum'],
    sound: 'music-note',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [16.5, 7.5],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 13.4, y1: 10.6, x2: 19.6, y2: 4.4 },
          { type: 'path', d: 'M18.2 3.2 20.8 5.8' },
          { type: 'circle', cx: 20.2, cy: 3.8, r: 1.1, fillDot: true },
        ],
      },
      {
        role: 'primary',
        pivot: [9.2, 14.8],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12.4 8.8c1.6 1.2 2.4 3 1.4 4.8-.4.8-.1 1.6.4 2.4 1 1.6.4 3.8-1.4 4.7-2.2 1.1-5.2.6-7.4-1.6-2.2-2.2-2.7-5.2-1.6-7.4.9-1.8 3.1-2.4 4.7-1.4.8.5 1.6.8 2.4.4 1-.6 1-.5 1.5-1.9Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [9.5, 14.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 10.2, cy: 13.8, r: 1.45 },
          { type: 'line', x1: 6.4, y1: 15.8, x2: 8.2, y2: 17.6 },
        ],
      },
    ],
  },
  {
    id: 'piano-keys',
    name: 'Piano Keys',
    category: 'media-audio',
    tags: ['keyboard', 'synth', 'instrument', 'melody', 'music', 'midi'],
    sound: 'music-note',
    preset: 'press-click',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 2.8, y: 4.8, width: 18.4, height: 14.4, rx: 2.6 }],
      },
      {
        role: 'detail',
        pivot: [12, 15],
        cutout: true,
        shapes: [
          { type: 'line', x1: 7.4, y1: 13, x2: 7.4, y2: 19 },
          { type: 'line', x1: 12, y1: 13, x2: 12, y2: 19 },
          { type: 'line', x1: 16.6, y1: 13, x2: 16.6, y2: 19 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 9],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 6, y: 5, width: 2.8, height: 8, rx: 0.9 },
          { type: 'rect', x: 10.6, y: 5, width: 2.8, height: 8, rx: 0.9 },
          { type: 'rect', x: 15.2, y: 5, width: 2.8, height: 8, rx: 0.9 },
        ],
      },
    ],
  },
  {
    id: 'drum-kit',
    name: 'Drum Kit',
    category: 'media-audio',
    tags: ['percussion', 'snare', 'beat', 'rhythm', 'band', 'music'],
    sound: 'double-thump',
    preset: 'double-thump',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 7.5],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 4.5, y1: 4, x2: 13.5, y2: 10.2 },
          { type: 'line', x1: 19.5, y1: 4, x2: 10.5, y2: 10.2 },
          { type: 'circle', cx: 10.4, cy: 10.2, r: 0.85, fillDot: true },
          { type: 'circle', cx: 13.6, cy: 10.2, r: 0.85, fillDot: true },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 15.2],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M3.6 11.4c0-1.8 3.8-3.2 8.4-3.2s8.4 1.4 8.4 3.2v6.2c0 1.8-3.8 3.2-8.4 3.2s-8.4-1.4-8.4-3.2v-6.2Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15.2],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M4.2 11.8c1.5 1.3 4.5 2.2 7.8 2.2s6.3-.9 7.8-2.2' },
          { type: 'line', x1: 8.2, y1: 13.8, x2: 8.2, y2: 19.6 },
          { type: 'line', x1: 15.8, y1: 13.8, x2: 15.8, y2: 19.6 },
        ],
      },
    ],
  },
  {
    id: 'trumpet',
    name: 'Trumpet',
    category: 'media-audio',
    tags: ['brass', 'horn', 'jazz', 'fanfare', 'instrument', 'music'],
    sound: 'brass-chime',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [10, 14],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M3 10.2v3.6' },
          { type: 'path', d: 'M6.8 12v2.4a2.4 2.4 0 0 0 2.4 2.4h4.6a2.4 2.4 0 0 0 2.4-2.4V12' },
        ],
      },
      {
        role: 'primary',
        pivot: [14, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M3.4 12h10.2c2.5 0 4.6-1.8 6.4-4.2a.8.8 0 0 1 1.4.5v7.4a.8.8 0 0 1-1.4.5c-1.8-2.4-3.9-4.2-6.4-4.2H3.4Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [11, 8.8],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 9.2, y1: 8.2, x2: 9.2, y2: 11.4 },
          { type: 'line', x1: 11.5, y1: 8.2, x2: 11.5, y2: 11.4 },
          { type: 'line', x1: 13.8, y1: 8.2, x2: 13.8, y2: 11.4 },
        ],
      },
    ],
  },
  {
    id: 'cassette',
    name: 'Cassette',
    category: 'media-audio',
    tags: ['mixtape', 'tape', 'retro', 'analog', 'audio', '80s'],
    sound: 'tick-mech',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 2.6, y: 5.2, width: 18.8, height: 13.6, rx: 2.8 }],
      },
      {
        role: 'secondary',
        pivot: [12, 11],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 8.2, cy: 11, r: 2 },
          { type: 'circle', cx: 15.8, cy: 11, r: 2 },
          { type: 'line', x1: 8.2, y1: 13, x2: 15.8, y2: 13 },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 16.8],
        cutout: true,
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M7 18.6 8.2 15.6h7.6l1.2 3' }],
      },
    ],
  },
  {
    id: 'projector',
    name: 'Projector',
    category: 'media-audio',
    tags: ['cinema', 'movie', 'reel', 'film', 'screening', 'beam'],
    sound: 'tick-mech',
    preset: 'spin-spring',
    layers: [
      {
        role: 'accent',
        pivot: [18, 14.5],
        fillable: true,
        glass: 'accent',
        shapes: [
          {
            type: 'path',
            d: 'M15.8 12.6 20.6 10.2a.9.9 0 0 1 1.3.8v7a.9.9 0 0 1-1.3.8l-4.8-2.4v-3.8Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [9.8, 7.2],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 6.8, cy: 7.2, r: 3.1 },
          { type: 'circle', cx: 13.2, cy: 7.6, r: 2.6 },
        ],
      },
      {
        role: 'primary',
        pivot: [9.6, 14.8],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 3.2, y: 10.4, width: 12.6, height: 8.6, rx: 2.4 }],
      },
      {
        role: 'detail',
        pivot: [9.5, 14.8],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 6.8, cy: 7.2, r: 0.85, fillDot: true },
          { type: 'circle', cx: 13.2, cy: 7.6, r: 0.75, fillDot: true },
          { type: 'line', x1: 6.4, y1: 14.8, x2: 11.4, y2: 14.8 },
        ],
      },
    ],
  },
  {
    id: 'spotlight',
    name: 'Spotlight',
    category: 'media-audio',
    tags: ['stage', 'beam', 'theater', 'light', 'show', 'highlight'],
    sound: 'sparkle-chime',
    preset: 'swing-lag',
    layers: [
      {
        role: 'accent',
        pivot: [14, 14.2],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M11.6 8.8 20.8 14.8a1.2 1.2 0 0 1-.2 2.1l-6.6 3.5a1.2 1.2 0 0 1-1.7-.6L8.8 11.6l2.8-2.8Z',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [8.2, 8.2],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5.6 5.6a2.4 2.4 0 0 1 3.4 0l3.2 3.2-3.4 3.4-3.2-3.2a2.4 2.4 0 0 1 0-3.4Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [5.2, 5.2],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M3.2 6.8V3.2h3.6' },
          { type: 'line', x1: 4.5, y1: 4.5, x2: 6.2, y2: 6.2 },
        ],
      },
    ],
  },
  {
    id: 'movie-ticket',
    name: 'Movie Ticket',
    category: 'media-audio',
    tags: ['cinema', 'admit', 'pass', 'show', 'stub', 'event'],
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
            d: 'M5.2 5.4h13.6a2.4 2.4 0 0 1 2.4 2.4v2.1a2.1 2.1 0 0 0 0 4.2v2.1a2.4 2.4 0 0 1-2.4 2.4H5.2a2.4 2.4 0 0 1-2.4-2.4v-2.1a2.1 2.1 0 0 0 0-4.2V7.8a2.4 2.4 0 0 1 2.4-2.4Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [15.4, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 15.4, y1: 7.4, x2: 15.4, y2: 9.2 },
          { type: 'line', x1: 15.4, y1: 11.1, x2: 15.4, y2: 12.9 },
          { type: 'line', x1: 15.4, y1: 14.8, x2: 15.4, y2: 16.6 },
        ],
      },
      {
        role: 'accent',
        pivot: [9.5, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M9.5 9.2 10.3 11l1.9.2-1.4 1.2.4 1.9-1.7-1-1.7 1 .4-1.9-1.4-1.2 1.9-.2.8-1.8Z',
          },
        ],
      },
    ],
  },
  {
    id: 'boombox',
    name: 'Boombox',
    category: 'media-audio',
    tags: ['ghettoblaster', 'stereo', 'retro', 'music', 'radio', 'party'],
    sound: 'double-thump',
    preset: 'double-thump',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 6.8],
        glass: 'front',
        shapes: [{ type: 'path', d: 'M6.8 9.2V6.6a2 2 0 0 1 2-2h6.4a2 2 0 0 1 2 2v2.6' }],
      },
      {
        role: 'primary',
        pivot: [12, 14.4],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 2.6, y: 9.2, width: 18.8, height: 10.6, rx: 2.8 }],
      },
      {
        role: 'detail',
        pivot: [12, 14.6],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 6.8, cy: 14.6, r: 2.3 },
          { type: 'circle', cx: 17.2, cy: 14.6, r: 2.3 },
          { type: 'rect', x: 10.5, y: 12.4, width: 3, height: 4.4, rx: 0.8 },
        ],
      },
    ],
  },
];
