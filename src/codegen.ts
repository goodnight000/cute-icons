import type { IconDef, IconStyle } from './types';
import { renderIconSvgMarkup } from './engine/styles';

function pascalCase(id: string): string {
  return id
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join('');
}

export function generateSvgCode(icon: IconDef, style: IconStyle, size = 24): string {
  return renderIconSvgMarkup(icon, style, { size, uid: `${icon.id}-${style}` });
}

export function generateReactCode(icon: IconDef, style: IconStyle): string {
  const compName = `${pascalCase(icon.id)}Icon`;
  return `import { SpringIcon, getIcon } from 'springicons';

const iconDef = getIcon('${icon.id}')!;

export function ${compName}({ size = 24, styleVariant = '${style}' as const }) {
  return (
    <SpringIcon
      icon={iconDef}
      styleVariant={styleVariant}
      size={size}
      trigger="both"
      sound
    />
  );
}`;
}

export function generateVanillaCode(icon: IconDef, style: IconStyle): string {
  return `import { mountSpringIcon, getIcon } from 'springicons';

const el = document.querySelector('#icon-${icon.id}')!;
const handle = mountSpringIcon(el, getIcon('${icon.id}')!, {
  style: '${style}',
  size: 24,
  sound: true,
  trigger: 'both'
});`;
}
