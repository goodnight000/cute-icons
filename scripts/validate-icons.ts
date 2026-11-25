import { ALL_ICONS } from '../src/icons';
import { CATEGORIES, type CategoryId, type RigPreset, type SoundProfile } from '../src/types';
import { CHOREOGRAPHIES } from '../src/engine/choreography';
import { SOUND_LABELS } from '../src/engine/audio';
import { renderIconSvgMarkup } from '../src/engine/styles';

const validCategories = new Set<CategoryId>(CATEGORIES.map((c) => c.id));
const validPresets = new Set<RigPreset>(Object.keys(CHOREOGRAPHIES) as RigPreset[]);
const validSounds = new Set<SoundProfile>(Object.keys(SOUND_LABELS) as SoundProfile[]);

const seenIds = new Set<string>();
const errors: string[] = [];
const perCategory: Record<string, number> = {};
let multiLayerCount = 0;

for (const icon of ALL_ICONS) {
  perCategory[icon.category] = (perCategory[icon.category] ?? 0) + 1;

  if (!icon.id || !/^[a-z0-9-]+$/.test(icon.id)) {
    errors.push(`Invalid id format: "${icon.id}"`);
  }
  if (seenIds.has(icon.id)) {
    errors.push(`Duplicate icon id: "${icon.id}"`);
  }
  seenIds.add(icon.id);

  if (!validCategories.has(icon.category)) {
    errors.push(`Icon "${icon.id}" has invalid category: "${icon.category}"`);
  }
  if (!validPresets.has(icon.preset)) {
    errors.push(`Icon "${icon.id}" has invalid preset: "${icon.preset}"`);
  }
  if (!validSounds.has(icon.sound)) {
    errors.push(`Icon "${icon.id}" has invalid sound: "${icon.sound}"`);
  }
  if (!icon.layers || icon.layers.length === 0) {
    errors.push(`Icon "${icon.id}" has no layers`);
    continue;
  }
  if (icon.layers.length >= 2) multiLayerCount++;

  for (let i = 0; i < icon.layers.length; i++) {
    const layer = icon.layers[i];
    if (!layer.shapes || layer.shapes.length === 0) {
      errors.push(`Icon "${icon.id}" layer ${i} has no shapes`);
    }
    if (layer.pivot) {
      const [px, py] = layer.pivot;
      if (Number.isNaN(px) || Number.isNaN(py) || px < -4 || px > 28 || py < -4 || py > 28) {
        errors.push(`Icon "${icon.id}" layer ${i} has out-of-range pivot [${px}, ${py}]`);
      }
    }
    for (const sh of layer.shapes) {
      if (sh.type === 'path' && (!sh.d || sh.d.trim().length < 4)) {
        errors.push(`Icon "${icon.id}" layer ${i} has empty/invalid path`);
      }
    }
  }

  // Test rendering all 4 styles
  for (const st of ['outline', 'solid', 'duotone', 'glass'] as const) {
    const svg = renderIconSvgMarkup(icon, st);
    if (!svg.startsWith('<svg') || !svg.endsWith('</svg>')) {
      errors.push(`Icon "${icon.id}" failed rendering style "${st}"`);
    }
  }
}

console.log(`Total icons: ${ALL_ICONS.length} (${ALL_ICONS.length * 4} style variants)`);
console.log(`Multi-layer rigged icons: ${multiLayerCount}/${ALL_ICONS.length} (${Math.round((multiLayerCount / ALL_ICONS.length) * 100)}%)`);
console.log('Category counts:', perCategory);

if (errors.length > 0) {
  console.error(`\nValidation FAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 40)) console.error(' -', e);
  process.exit(1);
}

console.log('\nValidation PASSED with 0 errors!');
