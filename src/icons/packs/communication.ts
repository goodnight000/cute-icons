import type { IconDef } from '../../types';

export const COMMUNICATION_ICONS: IconDef[] = [
  {
    id: 'message-circle',
    name: 'Message Circle',
    category: 'communication',
    tags: ['chat', 'bubble', 'comment', 'talk', 'speech', 'reply'],
    sound: 'bubble-pop',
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
            d: 'M12 3.2c4.9 0 8.8 3.7 8.8 8.4s-3.9 8.4-8.8 8.4c-1.4 0-2.8-.3-4-.9L3.6 20.5l1.3-4.1c-1.1-1.4-1.7-3-1.7-4.8 0-4.7 3.9-8.4 8.8-8.4Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 11.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 8.5, y1: 10.2, x2: 15.5, y2: 10.2 },
          { type: 'line', x1: 8.5, y1: 13.4, x2: 13.2, y2: 13.4 },
        ],
      },
    ],
  },
  {
    id: 'message-square',
    name: 'Message Square',
    category: 'communication',
    tags: ['chat', 'comment', 'bubble', 'note', 'feedback'],
    sound: 'bubble-pop',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6.2 3.5h11.6a2.7 2.7 0 0 1 2.7 2.7v8.6a2.7 2.7 0 0 1-2.7 2.7H9.2l-4.5 3.1a.7.7 0 0 1-1.1-.6v-2.8a2.7 2.7 0 0 1-.1-.7V6.2a2.7 2.7 0 0 1 2.7-2.7Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 10.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'line', x1: 8, y1: 9.2, x2: 16, y2: 9.2 },
          { type: 'line', x1: 8, y1: 12.6, x2: 13.5, y2: 12.6 },
        ],
      },
    ],
  },
  {
    id: 'messages',
    name: 'Messages',
    category: 'communication',
    tags: ['conversation', 'forum', 'chat', 'thread', 'group'],
    sound: 'bubble-pop',
    preset: 'peek-pop',
    layers: [
      {
        role: 'secondary',
        pivot: [15.5, 14],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M14.5 9.2h4.2a2.3 2.3 0 0 1 2.3 2.3v5.2a2.3 2.3 0 0 1-.8 1.8l.6 2.3-2.6-1.2h-4.7a2.3 2.3 0 0 1-2.3-2.3v-1.8',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [9.5, 9.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M5.5 3.8h8.6a2.5 2.5 0 0 1 2.5 2.5v5.4a2.5 2.5 0 0 1-2.5 2.5H8.3l-3.4 2.2.7-2.4A2.5 2.5 0 0 1 3 11.7V6.3a2.5 2.5 0 0 1 2.5-2.5Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [9.8, 9],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 7.4, cy: 9, r: 0.85, fillDot: true },
          { type: 'circle', cx: 10, cy: 9, r: 0.85, fillDot: true },
          { type: 'circle', cx: 12.6, cy: 9, r: 0.85, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'mail',
    name: 'Mail',
    category: 'communication',
    tags: ['email', 'envelope', 'letter', 'inbox', 'message'],
    sound: 'paper-rustle',
    preset: 'hinge-open',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12.5],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 2.8, y: 5.2, width: 18.4, height: 13.6, rx: 2.8 }],
      },
      {
        role: 'secondary',
        pivot: [12, 6],
        fillable: true,
        cutout: true,
        glass: 'front',
        shapes: [{ type: 'path', d: 'M3.8 6.8 11 12.2a1.7 1.7 0 0 0 2 0l7.2-5.4' }],
      },
      {
        role: 'detail',
        pivot: [12, 15.5],
        cutout: true,
        shapes: [
          { type: 'line', x1: 4.5, y1: 16.6, x2: 8.8, y2: 12.6 },
          { type: 'line', x1: 19.5, y1: 16.6, x2: 15.2, y2: 12.6 },
        ],
      },
    ],
  },
  {
    id: 'mail-open',
    name: 'Mail Open',
    category: 'communication',
    tags: ['email', 'read', 'envelope', 'letter', 'opened'],
    sound: 'paper-rustle',
    preset: 'lid-pop',
    layers: [
      {
        role: 'accent',
        pivot: [12, 9.2],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'path', d: 'M3.2 10.2 10.9 4a1.8 1.8 0 0 1 2.2 0l7.7 6.2' }],
      },
      {
        role: 'secondary',
        pivot: [12, 10.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 6.5, y: 6.5, width: 11, height: 8.5, rx: 1.5 },
          { type: 'line', x1: 9.2, y1: 9.8, x2: 14.8, y2: 9.8 },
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
            d: 'M3.2 10.2h17.6v8.2a2.4 2.4 0 0 1-2.4 2.4H5.6a2.4 2.4 0 0 1-2.4-2.4v-8.2Z',
          },
          { type: 'path', d: 'M3.8 10.8 11 15.4a1.9 1.9 0 0 0 2 0l7.2-4.6' },
        ],
      },
    ],
  },
  {
    id: 'send',
    name: 'Send',
    category: 'communication',
    tags: ['submit', 'deliver', 'arrow', 'share', 'message', 'fly'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M20.4 3.8 3.6 10.2a.9.9 0 0 0 .1 1.7l6.2 2.2 2.2 6.2a.9.9 0 0 0 1.7.1l6.6-16.6Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [14, 10],
        cutout: true,
        glass: 'back',
        shapes: [{ type: 'line', x1: 10.1, y1: 13.9, x2: 19.6, y2: 4.4 }],
      },
      {
        role: 'accent',
        pivot: [5.5, 18.5],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 3.5, y1: 19.5, x2: 6.2, y2: 16.8 },
          { type: 'circle', cx: 7.4, cy: 19.6, r: 0.75, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'inbox',
    name: 'Inbox',
    category: 'communication',
    tags: ['tray', 'mail', 'incoming', 'receive', 'box'],
    sound: 'soft-thud',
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
            d: 'M5.4 11h13.2a2.4 2.4 0 0 1 2.3 1.9l.6 4.8a2.6 2.6 0 0 1-2.6 2.9H5.1a2.6 2.6 0 0 1-2.6-2.9l.6-4.8A2.4 2.4 0 0 1 5.4 11Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 15.2],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M3.2 14.5h4.6a1.5 1.5 0 0 1 1.4 1l.4 1a1.5 1.5 0 0 0 1.4 1h2a1.5 1.5 0 0 0 1.4-1l.4-1a1.5 1.5 0 0 1 1.4-1h4.6' },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 6.8],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 12, y1: 3.2, x2: 12, y2: 10.6 },
          { type: 'polyline', points: '8.8,7.8 12,10.8 15.2,7.8' },
        ],
      },
    ],
  },
  {
    id: 'phone',
    name: 'Phone',
    category: 'communication',
    tags: ['call', 'telephone', 'handset', 'voice', 'contact'],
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
            d: 'M6.8 3.6h2.6a1.6 1.6 0 0 1 1.5 1.2l.8 3a1.6 1.6 0 0 1-.5 1.6l-1.5 1.3a11.5 11.5 0 0 0 4.6 4.6l1.3-1.5a1.6 1.6 0 0 1 1.6-.5l3 .8a1.6 1.6 0 0 1 1.2 1.5v2.6a2.2 2.2 0 0 1-2.4 2.2C10.5 19.6 4.4 13.5 3.6 6a2.2 2.2 0 0 1 2.2-2.4h1Z',
          },
        ],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'path', d: 'M7.2 7.2c.6 4.2 5.4 9 9.6 9.6' },
        ],
      },
    ],
  },
  {
    id: 'phone-call',
    name: 'Phone Call',
    category: 'communication',
    tags: ['ringing', 'telephone', 'voice', 'dial', 'incoming'],
    sound: 'brass-chime',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'primary',
        pivot: [10.5, 13.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6.4 4.8h2.3a1.5 1.5 0 0 1 1.4 1.1l.7 2.7a1.5 1.5 0 0 1-.4 1.5L9 11.4a10.2 10.2 0 0 0 3.6 3.6l1.3-1.4a1.5 1.5 0 0 1 1.5-.4l2.7.7a1.5 1.5 0 0 1 1.1 1.4v2.3a2 2 0 0 1-2.2 2C9.6 18.8 5.2 14.4 4.4 7a2 2 0 0 1 2-2.2Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [14.5, 9.5],
        glass: 'front',
        shapes: [{ type: 'path', d: 'M14 6.8a4.2 4.2 0 0 1 3.2 3.2' }],
      },
      {
        role: 'accent',
        pivot: [16, 8],
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M14.4 3.4a7.5 7.5 0 0 1 6.2 6.2' }],
      },
    ],
  },
  {
    id: 'phone-off',
    name: 'Phone Off',
    category: 'communication',
    tags: ['hangup', 'mute', 'end-call', 'silent', 'decline'],
    sound: 'soft-thud',
    preset: 'shake-no',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6.5 4.2h2.4a1.5 1.5 0 0 1 1.4 1.1l.7 2.8a1.5 1.5 0 0 1-.4 1.5l-1.3 1.2a10.5 10.5 0 0 0 3.9 3.9l1.2-1.3a1.5 1.5 0 0 1 1.5-.4l2.8.7a1.5 1.5 0 0 1 1.1 1.4v2.4a2.1 2.1 0 0 1-2.3 2.1C10 18.8 5.2 14 4.4 6.5a2.1 2.1 0 0 1 2.1-2.3Z',
          },
        ],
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
    id: 'video-cam',
    name: 'Video Cam',
    category: 'communication',
    tags: ['video', 'call', 'meeting', 'camera', 'record', 'stream'],
    sound: 'shutter-click',
    preset: 'shutter-snap',
    layers: [
      {
        role: 'primary',
        pivot: [9.5, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 2.8, y: 6.2, width: 12.6, height: 11.6, rx: 3 }],
      },
      {
        role: 'secondary',
        pivot: [16, 12],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M15.4 10.2 19.7 7.6a1.1 1.1 0 0 1 1.7.9v7a1.1 1.1 0 0 1-1.7.9l-4.3-2.6v-3.6Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [6.8, 10],
        cutout: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 6.8, cy: 10, r: 1.25, fillDot: true }],
      },
    ],
  },
  {
    id: 'megaphone',
    name: 'Megaphone',
    category: 'communication',
    tags: ['announce', 'bullhorn', 'broadcast', 'promo', 'loud', 'marketing'],
    sound: 'brass-chime',
    preset: 'wiggle-ring',
    layers: [
      {
        role: 'secondary',
        pivot: [8.2, 14.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6.8 14.2 8 18.8a1.5 1.5 0 0 0 1.8 1.1l1.2-.3a1.5 1.5 0 0 0 1-1.8l-.9-3.6',
          },
        ],
      },
      {
        role: 'primary',
        pivot: [11.5, 10.5],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M4.5 9.2h2.8l8.8-4.4a1.2 1.2 0 0 1 1.7 1.1v10.2a1.2 1.2 0 0 1-1.7 1.1l-8.8-4.4H4.5a1.8 1.8 0 0 1-1.8-1.8v0a1.8 1.8 0 0 1 1.8-1.8Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [19.5, 11],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M19.8 8.4a4.2 4.2 0 0 1 0 5.2' },
          { type: 'line', x1: 19.6, y1: 6.2, x2: 21.2, y2: 5.2 },
          { type: 'line', x1: 19.6, y1: 15.8, x2: 21.2, y2: 16.8 },
        ],
      },
    ],
  },
  {
    id: 'radio',
    name: 'Radio',
    category: 'communication',
    tags: ['fm', 'am', 'tuner', 'broadcast', 'retro', 'stereo'],
    sound: 'tick-mech',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'secondary',
        pivot: [7, 8.5],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 6.5, y1: 8.8, x2: 16.8, y2: 3.6 },
          { type: 'circle', cx: 17.4, cy: 3.4, r: 0.9, fillDot: true },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 2.8, y: 8.8, width: 18.4, height: 11.4, rx: 3 }],
      },
      {
        role: 'detail',
        pivot: [12, 14.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 8.2, cy: 14.5, r: 2.5 },
          { type: 'line', x1: 13.4, y1: 12.2, x2: 18, y2: 12.2 },
          { type: 'line', x1: 13.4, y1: 14.7, x2: 18, y2: 14.7 },
          { type: 'line', x1: 13.4, y1: 17.2, x2: 16.6, y2: 17.2 },
        ],
      },
    ],
  },
  {
    id: 'rss',
    name: 'RSS',
    category: 'communication',
    tags: ['feed', 'news', 'syndication', 'subscribe', 'blog'],
    sound: 'water-drop',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [5.5, 18.5],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 5.8, cy: 18.2, r: 2.2 }],
      },
      {
        role: 'secondary',
        pivot: [5.5, 18.5],
        glass: 'front',
        shapes: [{ type: 'path', d: 'M4.2 11.2a8.6 8.6 0 0 1 8.6 8.6' }],
      },
      {
        role: 'accent',
        pivot: [5.5, 18.5],
        glass: 'back',
        shapes: [{ type: 'path', d: 'M4.2 4.5a15.3 15.3 0 0 1 15.3 15.3' }],
      },
    ],
  },
  {
    id: 'wifi',
    name: 'Wi-Fi',
    category: 'communication',
    tags: ['wireless', 'internet', 'network', 'signal', 'hotspot'],
    sound: 'sparkle-chime',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [12, 18.5],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 12, cy: 18.4, r: 1.7 }],
      },
      {
        role: 'secondary',
        pivot: [12, 18.5],
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M8.4 14.7a5.2 5.2 0 0 1 7.2 0' },
          { type: 'path', d: 'M5.6 11.6a9.2 9.2 0 0 1 12.8 0' },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 18.5],
        glass: 'back',
        shapes: [{ type: 'path', d: 'M2.9 8.5a13.2 13.2 0 0 1 18.2 0' }],
      },
    ],
  },
  {
    id: 'bluetooth',
    name: 'Bluetooth',
    category: 'communication',
    tags: ['wireless', 'pair', 'connect', 'audio', 'device'],
    sound: 'electric-zap',
    preset: 'spark-burst',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M12 3.2 17.5 7.6 12 12 17.5 16.4 12 20.8V3.2Z' },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 12],
        glass: 'front',
        shapes: [
          { type: 'polyline', points: '6.5,7.6 17.5,16.4 12,20.8 12,3.2 17.5,7.6 6.5,16.4' },
        ],
      },
      {
        role: 'accent',
        pivot: [19.5, 12],
        glass: 'accent',
        shapes: [
          { type: 'circle', cx: 19.6, cy: 12, r: 0.9, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'signal-bars',
    name: 'Signal Bars',
    category: 'communication',
    tags: ['cellular', '5g', 'reception', 'bars', 'network', 'strength'],
    sound: 'music-note',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'secondary',
        pivot: [7, 17.5],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'rect', x: 3.2, y: 15.2, width: 3.1, height: 5.6, rx: 1.4 },
          { type: 'rect', x: 8.1, y: 12, width: 3.1, height: 8.8, rx: 1.4 },
        ],
      },
      {
        role: 'primary',
        pivot: [14.5, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 13, y: 8.4, width: 3.1, height: 12.4, rx: 1.4 }],
      },
      {
        role: 'accent',
        pivot: [19.4, 12.5],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'rect', x: 17.9, y: 4.2, width: 3.1, height: 16.6, rx: 1.4 }],
      },
    ],
  },
  {
    id: 'at-sign',
    name: 'At Sign',
    category: 'communication',
    tags: ['mention', 'email', 'handle', 'username', 'tag'],
    sound: 'bubble-pop',
    preset: 'spin-spring',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M16.2 12v1.6a2.4 2.4 0 0 0 4.6 0V12a8.8 8.8 0 1 0-3.2 6.8',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 12, cy: 12, r: 4.1 }],
      },
    ],
  },
  {
    id: 'hash-tag',
    name: 'Hash Tag',
    category: 'communication',
    tags: ['hashtag', 'channel', 'topic', 'number', 'social', 'pound'],
    sound: 'wood-tap',
    preset: 'press-click',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        glass: 'front',
        shapes: [
          { type: 'line', x1: 10.2, y1: 3.5, x2: 7.8, y2: 20.5 },
          { type: 'line', x1: 16.2, y1: 3.5, x2: 13.8, y2: 20.5 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        glass: 'back',
        shapes: [
          { type: 'line', x1: 4, y1: 9.2, x2: 20, y2: 9.2 },
          { type: 'line', x1: 3.5, y1: 14.8, x2: 19.5, y2: 14.8 },
        ],
      },
    ],
  },
  {
    id: 'quote-bubble',
    name: 'Quote Bubble',
    category: 'communication',
    tags: ['testimonial', 'citation', 'speech', 'review', 'say'],
    sound: 'bubble-pop',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.4c5 0 9 3.6 9 8.1s-4 8.1-9 8.1c-1.3 0-2.5-.2-3.7-.7L4 20.5l1.2-3.9A7.8 7.8 0 0 1 3 11.5c0-4.5 4-8.1 9-8.1Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 11],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M10.4 8.8c-1.4.4-2.1 1.4-2.1 2.8v1.8h2.2v-2.2H9.2' },
          { type: 'path', d: 'M15.6 8.8c-1.4.4-2.1 1.4-2.1 2.8v1.8h2.2v-2.2h-1.3' },
        ],
      },
    ],
  },
  {
    id: 'bell-ring',
    name: 'Bell Ring',
    category: 'communication',
    tags: ['notification', 'alert', 'alarm', 'chime', 'reminder'],
    sound: 'brass-chime',
    preset: 'swing-lag',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.2],
        glass: 'back',
        shapes: [{ type: 'path', d: 'M9.8 18.4a2.3 2.3 0 0 0 4.4 0' }],
      },
      {
        role: 'primary',
        pivot: [12, 4],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 3.2v1.3m0 0a5.8 5.8 0 0 0-5.8 5.8v2.9c0 1.4-.6 2.7-1.6 3.5a.8.8 0 0 0 .5 1.4h13.8a.8.8 0 0 0 .5-1.4c-1-.8-1.6-2.1-1.6-3.5v-2.9A5.8 5.8 0 0 0 12 4.5Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 8.5],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M4.5 6.4a6.4 6.4 0 0 0-1.4 4.1' },
          { type: 'path', d: 'M19.5 6.4a6.4 6.4 0 0 1 1.4 4.1' },
        ],
      },
    ],
  },
  {
    id: 'bell-off',
    name: 'Bell Off',
    category: 'communication',
    tags: ['mute', 'silent', 'dnd', 'quiet', 'notifications-off'],
    sound: 'soft-thud',
    preset: 'shake-no',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 18.5],
        glass: 'front',
        shapes: [{ type: 'path', d: 'M9.8 18.4a2.3 2.3 0 0 0 4.4 0' }],
      },
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M12 4.5a5.8 5.8 0 0 0-5.8 5.8v2.9c0 1.4-.6 2.7-1.6 3.5a.8.8 0 0 0 .5 1.4h13.8a.8.8 0 0 0 .5-1.4c-1-.8-1.6-2.1-1.6-3.5v-2.9A5.8 5.8 0 0 0 12 4.5Z',
          },
        ],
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
    id: 'voicemail',
    name: 'Voicemail',
    category: 'communication',
    tags: ['answering', 'machine', 'recording', 'tape', 'phone'],
    sound: 'tick-mech',
    preset: 'spin-spring',
    layers: [
      {
        role: 'accent',
        pivot: [12, 16],
        glass: 'back',
        shapes: [{ type: 'line', x1: 6.5, y1: 16, x2: 17.5, y2: 16 }],
      },
      {
        role: 'primary',
        pivot: [6.5, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 6.5, cy: 12, r: 4 }],
      },
      {
        role: 'secondary',
        pivot: [17.5, 12],
        fillable: true,
        glass: 'front',
        shapes: [{ type: 'circle', cx: 17.5, cy: 12, r: 4 }],
      },
      {
        role: 'detail',
        pivot: [12, 12],
        cutout: true,
        shapes: [
          { type: 'circle', cx: 6.5, cy: 12, r: 1.3 },
          { type: 'circle', cx: 17.5, cy: 12, r: 1.3 },
        ],
      },
    ],
  },
  {
    id: 'podcast',
    name: 'Podcast',
    category: 'communication',
    tags: ['audio', 'show', 'stream', 'broadcast', 'talk', 'radio'],
    sound: 'sparkle-chime',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [12, 14.5],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 12, cy: 11, r: 2.3 },
          {
            type: 'path',
            d: 'M9.5 16.2a2.5 2.5 0 0 1 5 0l-.7 4.2a1.2 1.2 0 0 1-1.2 1h-1.2a1.2 1.2 0 0 1-1.2-1l-.7-4.2Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 11],
        glass: 'back',
        shapes: [{ type: 'path', d: 'M7.7 14.3a5.4 5.4 0 1 1 8.6 0' }],
      },
      {
        role: 'accent',
        pivot: [12, 11],
        glass: 'accent',
        shapes: [{ type: 'path', d: 'M4.8 16.4a8.9 8.9 0 1 1 14.4 0' }],
      },
    ],
  },
  {
    id: 'broadcast',
    name: 'Broadcast',
    category: 'communication',
    tags: ['antenna', 'tower', 'live', 'transmit', 'signal', 'radio'],
    sound: 'electric-zap',
    preset: 'wave-ripple',
    layers: [
      {
        role: 'primary',
        pivot: [12, 16],
        fillable: true,
        glass: 'front',
        shapes: [
          { type: 'path', d: 'M12 10.6 7.4 20.6h9.2L12 10.6Z' },
          { type: 'line', x1: 9.2, y1: 16.6, x2: 14.8, y2: 16.6 },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 8.2],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 12, cy: 8.2, r: 2 }],
      },
      {
        role: 'accent',
        pivot: [12, 8.2],
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M8.2 11.4a5 5 0 0 1 0-6.4' },
          { type: 'path', d: 'M15.8 5a5 5 0 0 1 0 6.4' },
          { type: 'path', d: 'M5.4 13.8a8.6 8.6 0 0 1 0-11.2' },
          { type: 'path', d: 'M18.6 2.6a8.6 8.6 0 0 1 0 11.2' },
        ],
      },
    ],
  },
  {
    id: 'satellite',
    name: 'Satellite',
    category: 'communication',
    tags: ['space', 'orbit', 'gps', 'dish', 'telecom', 'signal'],
    sound: 'sparkle-chime',
    preset: 'float-bob',
    layers: [
      {
        role: 'secondary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [
          { type: 'path', d: 'M3.2 7.4 7.4 3.2l4.2 4.2-4.2 4.2-4.2-4.2Z' },
          { type: 'path', d: 'M12.4 16.6l4.2-4.2 4.2 4.2-4.2 4.2-4.2-4.2Z' },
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
            d: 'M12.2 6.8 17.2 11.8l-5.4 5.4-5-5 5.4-5.4Z',
          },
        ],
      },
      {
        role: 'accent',
        pivot: [17.5, 7],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M16.5 4.2a4.6 4.6 0 0 1 3.3 3.3' },
          { type: 'path', d: 'M15.6 7a2.2 2.2 0 0 1 1.5 1.5' },
          { type: 'line', x1: 6.5, y1: 17.5, x2: 9.2, y2: 14.8 },
        ],
      },
    ],
  },
  {
    id: 'walkie-talkie',
    name: 'Walkie-Talkie',
    category: 'communication',
    tags: ['two-way', 'radio', 'intercom', 'dispatch', 'handheld'],
    sound: 'tick-mech',
    preset: 'press-click',
    layers: [
      {
        role: 'secondary',
        pivot: [8.5, 6],
        glass: 'accent',
        shapes: [
          { type: 'line', x1: 8.5, y1: 7.5, x2: 8.5, y2: 2.8 },
          { type: 'circle', cx: 8.5, cy: 2.8, r: 0.75, fillDot: true },
          { type: 'line', x1: 5.5, y1: 11.5, x2: 5.5, y2: 14.5 },
        ],
      },
      {
        role: 'primary',
        pivot: [12, 14.2],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 6.8, y: 7.5, width: 10.4, height: 13.6, rx: 2.8 }],
      },
      {
        role: 'detail',
        pivot: [12, 14.2],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'rect', x: 9.2, y: 10, width: 5.6, height: 3.4, rx: 0.9 },
          { type: 'line', x1: 9.5, y1: 16, x2: 14.5, y2: 16 },
          { type: 'line', x1: 9.5, y1: 18.2, x2: 14.5, y2: 18.2 },
        ],
      },
    ],
  },
  {
    id: 'paper-plane',
    name: 'Paper Plane',
    category: 'communication',
    tags: ['origami', 'send', 'fly', 'message', 'airmail', 'telegram'],
    sound: 'whoosh-launch',
    preset: 'launch-flame',
    layers: [
      {
        role: 'secondary',
        pivot: [11, 16.5],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'path', d: 'M9.8 14.2v5.4l3.5-3.4' }],
      },
      {
        role: 'primary',
        pivot: [12, 11],
        fillable: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M20.8 3.6 3.2 10.8l6.6 3.4 7.8 3.2 3.2-13.8Z',
          },
          { type: 'line', x1: 9.8, y1: 14.2, x2: 20.4, y2: 4 },
        ],
      },
      {
        role: 'accent',
        pivot: [4.8, 18.5],
        glass: 'accent',
        shapes: [
          { type: 'path', d: 'M3.2 18.2c1.2 1 2.8 1.2 4.2.5' },
        ],
      },
    ],
  },
  {
    id: 'envelope-heart',
    name: 'Envelope Heart',
    category: 'communication',
    tags: ['love-letter', 'valentine', 'mail', 'card', 'romantic', 'sweet'],
    sound: 'double-thump',
    preset: 'double-thump',
    layers: [
      {
        role: 'primary',
        pivot: [12, 13],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 2.8, y: 5.8, width: 18.4, height: 13.4, rx: 2.8 }],
      },
      {
        role: 'detail',
        pivot: [12, 9.2],
        cutout: true,
        shapes: [
          { type: 'line', x1: 4, y1: 7.4, x2: 8.6, y2: 10.8 },
          { type: 'line', x1: 20, y1: 7.4, x2: 15.4, y2: 10.8 },
        ],
      },
      {
        role: 'accent',
        pivot: [12, 12.2],
        fillable: true,
        cutout: true,
        glass: 'front',
        shapes: [
          {
            type: 'path',
            d: 'M12 15.8s-3.6-2.2-3.6-4.4a2 2 0 0 1 3.6-1.2 2 2 0 0 1 3.6 1.2c0 2.2-3.6 4.4-3.6 4.4Z',
          },
        ],
      },
    ],
  },
  {
    id: 'postage-stamp',
    name: 'Postage Stamp',
    category: 'communication',
    tags: ['mail', 'post', 'letter', 'collectible', 'airmail', 'sticker'],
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
            d: 'M5.2 3.2a1.4 1.4 0 0 0 2.6 0 1.4 1.4 0 0 0 2.8 0 1.4 1.4 0 0 0 2.8 0 1.4 1.4 0 0 0 2.8 0 1.4 1.4 0 0 0 2.6 0 2 2 0 0 1 2 2 1.4 1.4 0 0 0 0 2.6 1.4 1.4 0 0 0 0 2.8 1.4 1.4 0 0 0 0 2.8 1.4 1.4 0 0 0 0 2.8 1.4 1.4 0 0 0 0 2.6 2 2 0 0 1-2 2 1.4 1.4 0 0 0-2.6 0 1.4 1.4 0 0 0-2.8 0 1.4 1.4 0 0 0-2.8 0 1.4 1.4 0 0 0-2.8 0 1.4 1.4 0 0 0-2.6 0 2 2 0 0 1-2-2 1.4 1.4 0 0 0 0-2.6 1.4 1.4 0 0 0 0-2.8 1.4 1.4 0 0 0 0-2.8 1.4 1.4 0 0 0 0-2.8 1.4 1.4 0 0 0 0-2.6 2 2 0 0 1 2-2Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [12, 12],
        cutout: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 6.4, y: 6.4, width: 11.2, height: 11.2, rx: 1.5 }],
      },
      {
        role: 'accent',
        pivot: [12, 12.5],
        cutout: true,
        glass: 'accent',
        shapes: [
          { type: 'polyline', points: '7.6,15.4 10.6,11.8 13,14 14.6,12.4 16.4,15.4' },
          { type: 'circle', cx: 14.4, cy: 9.4, r: 1, fillDot: true },
        ],
      },
    ],
  },
  {
    id: 'postcard',
    name: 'Postcard',
    category: 'communication',
    tags: ['travel', 'mail', 'greeting', 'card', 'letter', 'address'],
    sound: 'paper-rustle',
    preset: 'slide-glide',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 2.6, y: 5.2, width: 18.8, height: 13.6, rx: 2.6 }],
      },
      {
        role: 'detail',
        pivot: [12, 12.2],
        cutout: true,
        shapes: [
          { type: 'line', x1: 11.4, y1: 8.2, x2: 11.4, y2: 16.2 },
          { type: 'line', x1: 5.2, y1: 9.8, x2: 9.2, y2: 9.8 },
          { type: 'line', x1: 5.2, y1: 12.6, x2: 9.2, y2: 12.6 },
          { type: 'line', x1: 5.2, y1: 15.4, x2: 8.2, y2: 15.4 },
          { type: 'line', x1: 13.6, y1: 15.4, x2: 18.6, y2: 15.4 },
        ],
      },
      {
        role: 'accent',
        pivot: [16.8, 9.8],
        cutout: true,
        glass: 'front',
        shapes: [{ type: 'rect', x: 14.8, y: 7.8, width: 3.8, height: 4.2, rx: 0.9 }],
      },
    ],
  },
  {
    id: 'chat-typing',
    name: 'Chat Typing',
    category: 'communication',
    tags: ['ellipsis', 'dots', 'replying', 'live', 'message', 'bubble'],
    sound: 'bubble-pop',
    preset: 'bounce-squash',
    layers: [
      {
        role: 'primary',
        pivot: [12, 11.5],
        fillable: true,
        glass: 'back',
        shapes: [
          {
            type: 'path',
            d: 'M6 4h12a3 3 0 0 1 3 3v8.2a3 3 0 0 1-3 3H9.5l-4.6 2.8a.6.6 0 0 1-.9-.5v-2.6A3 3 0 0 1 3 15.2V7a3 3 0 0 1 3-3Z',
          },
        ],
      },
      {
        role: 'secondary',
        pivot: [10, 11.2],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 8.2, cy: 11.2, r: 1.15, fillDot: true },
          { type: 'circle', cx: 12, cy: 11.2, r: 1.15, fillDot: true },
        ],
      },
      {
        role: 'accent',
        pivot: [15.8, 11.2],
        cutout: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 15.8, cy: 11.2, r: 1.15, fillDot: true }],
      },
    ],
  },
  {
    id: 'mention-badge',
    name: 'Mention Badge',
    category: 'communication',
    tags: ['at', 'notification', 'tag', 'alert', 'ping', 'unread'],
    sound: 'sparkle-chime',
    preset: 'peek-pop',
    layers: [
      {
        role: 'primary',
        pivot: [11.5, 12.5],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 3.2, y: 4.2, width: 16.6, height: 16.6, rx: 4.5 }],
      },
      {
        role: 'secondary',
        pivot: [11.5, 12.5],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 11.5, cy: 12.5, r: 2.3 },
          { type: 'path', d: 'M13.8 12.5v1a1.5 1.5 0 0 0 3 0v-1a5.3 5.3 0 1 0-2 4.1' },
        ],
      },
      {
        role: 'accent',
        pivot: [18.8, 5.2],
        fillable: true,
        glass: 'accent',
        shapes: [{ type: 'circle', cx: 18.8, cy: 5.2, r: 2.4 }],
      },
    ],
  },
  {
    id: 'contact-card',
    name: 'Contact Card',
    category: 'communication',
    tags: ['vcard', 'profile', 'address-book', 'id', 'directory', 'person'],
    sound: 'paper-rustle',
    preset: 'flip-turn',
    layers: [
      {
        role: 'primary',
        pivot: [12, 12],
        fillable: true,
        glass: 'back',
        shapes: [{ type: 'rect', x: 2.6, y: 4.8, width: 18.8, height: 14.4, rx: 3 }],
      },
      {
        role: 'secondary',
        pivot: [8.4, 12],
        cutout: true,
        glass: 'front',
        shapes: [
          { type: 'circle', cx: 8.4, cy: 10.2, r: 2 },
          { type: 'path', d: 'M5.4 15.8a3.2 3.2 0 0 1 6 0' },
        ],
      },
      {
        role: 'detail',
        pivot: [16.2, 12],
        cutout: true,
        shapes: [
          { type: 'line', x1: 13.6, y1: 9.6, x2: 18.6, y2: 9.6 },
          { type: 'line', x1: 13.6, y1: 12.4, x2: 18.6, y2: 12.4 },
          { type: 'line', x1: 13.6, y1: 15.2, x2: 16.8, y2: 15.2 },
        ],
      },
    ],
  },
];
