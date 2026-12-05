import type { IconDef, IconStyle, SpringConfig } from './types';
import { getChoreography } from './engine/choreography';
import { createSpringAnimator } from './engine/spring';
import { spatialAudio } from './engine/audio';
import { renderIconSvgMarkup } from './engine/styles';

export interface MountIconOptions {
  style?: IconStyle;
  size?: number;
  strokeWidth?: number;
  sound?: boolean;
  trigger?: 'hover' | 'click' | 'both' | 'manual';
  spring?: Partial<SpringConfig>;
}

/**
 * Mounts an animated Cute Icons icon into any DOM container (zero framework dependency).
 */
export function mountSpringIcon(
  container: HTMLElement,
  icon: IconDef,
  options: MountIconOptions = {}
) {
  const style = options.style ?? 'outline';
  const size = options.size ?? 24;
  const trigger = options.trigger ?? 'both';
  const sound = options.sound ?? true;

  container.innerHTML = renderIconSvgMarkup(icon, style, {
    size,
    strokeWidth: options.strokeWidth ?? 1.5,
    uid: `${icon.id}-${style}-${Math.random().toString(36).slice(2, 7)}`
  });

  const svg = container.querySelector('svg');
  if (!svg) {
    return { play: () => {}, destroy: () => {} };
  }
  svg.style.overflow = 'visible';

  const animator = createSpringAnimator(svg, icon);

  const play = (fromClick = false) => {
    animator.trigger(options.spring);
    if (sound) {
      const pan = spatialAudio.panFromElement(container);
      const sweep = getChoreography(icon).panSweep ?? 0;
      spatialAudio.play(icon.sound, pan, sweep, fromClick);
    }
  };

  const onEnter = () => {
    if (trigger === 'hover' || trigger === 'both') play(false);
  };
  const onClick = () => {
    if (trigger === 'click' || trigger === 'both') play(true);
  };

  container.addEventListener('mouseenter', onEnter);
  container.addEventListener('click', onClick);

  return {
    play: () => play(true),
    destroy: () => {
      animator.stop();
      container.removeEventListener('mouseenter', onEnter);
      container.removeEventListener('click', onClick);
      container.innerHTML = '';
    }
  };
}
