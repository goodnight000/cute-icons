import type { CategoryId, IconDef } from '../types';
import { ESSENTIALS_ICONS } from './packs/essentials';
import { ARROWS_NAV_ICONS } from './packs/arrows-nav';
import { COMMUNICATION_ICONS } from './packs/communication';
import { MEDIA_AUDIO_ICONS } from './packs/media-audio';
import { FILES_FOLDERS_ICONS } from './packs/files-folders';
import { COMMERCE_FINANCE_ICONS } from './packs/commerce-finance';
import { WEATHER_NATURE_ICONS } from './packs/weather-nature';
import { DEVICES_TECH_ICONS } from './packs/devices-tech';
import { TOOLS_CRAFT_ICONS } from './packs/tools-craft';
import { FOOD_DRINK_ICONS } from './packs/food-drink';
import { TRAVEL_TRANSPORT_ICONS } from './packs/travel-transport';
import { PEOPLE_FACES_ICONS } from './packs/people-faces';
import { HOME_LIVING_ICONS } from './packs/home-living';
import { SPORTS_GAMES_ICONS } from './packs/sports-games';
import { HEALTH_SCIENCE_ICONS } from './packs/health-science';
import { CELEBRATION_MAGIC_ICONS } from './packs/celebration-magic';

export const ALL_ICONS: IconDef[] = [
  ...ESSENTIALS_ICONS,
  ...ARROWS_NAV_ICONS,
  ...COMMUNICATION_ICONS,
  ...MEDIA_AUDIO_ICONS,
  ...FILES_FOLDERS_ICONS,
  ...COMMERCE_FINANCE_ICONS,
  ...WEATHER_NATURE_ICONS,
  ...DEVICES_TECH_ICONS,
  ...TOOLS_CRAFT_ICONS,
  ...FOOD_DRINK_ICONS,
  ...TRAVEL_TRANSPORT_ICONS,
  ...PEOPLE_FACES_ICONS,
  ...HOME_LIVING_ICONS,
  ...SPORTS_GAMES_ICONS,
  ...HEALTH_SCIENCE_ICONS,
  ...CELEBRATION_MAGIC_ICONS
];

export const ICON_MAP: Map<string, IconDef> = new Map(ALL_ICONS.map((icon) => [icon.id, icon]));

export function getIcon(id: string): IconDef | undefined {
  return ICON_MAP.get(id);
}

export function getIconsByCategory(category: CategoryId): IconDef[] {
  return ALL_ICONS.filter((icon) => icon.category === category);
}

export function searchIcons(query: string, category?: CategoryId | 'all'): IconDef[] {
  const q = query.trim().toLowerCase();
  return ALL_ICONS.filter((icon) => {
    if (category && category !== 'all' && icon.category !== category) return false;
    if (!q) return true;
    if (icon.id.includes(q) || icon.name.toLowerCase().includes(q)) return true;
    if (icon.preset.includes(q) || icon.sound.includes(q)) return true;
    return icon.tags.some((t) => t.toLowerCase().includes(q));
  });
}

export {
  ESSENTIALS_ICONS,
  ARROWS_NAV_ICONS,
  COMMUNICATION_ICONS,
  MEDIA_AUDIO_ICONS,
  FILES_FOLDERS_ICONS,
  COMMERCE_FINANCE_ICONS,
  WEATHER_NATURE_ICONS,
  DEVICES_TECH_ICONS,
  TOOLS_CRAFT_ICONS,
  FOOD_DRINK_ICONS,
  TRAVEL_TRANSPORT_ICONS,
  PEOPLE_FACES_ICONS,
  HOME_LIVING_ICONS,
  SPORTS_GAMES_ICONS,
  HEALTH_SCIENCE_ICONS,
  CELEBRATION_MAGIC_ICONS
};
