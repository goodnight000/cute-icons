import React, { useCallback, useEffect, useId, useMemo, useRef } from 'react';
import type { IconDef, IconStyle, SpringConfig } from './types';
import { getChoreography } from './engine/choreography';
import { createSpringAnimator, type SpringAnimatorHandle } from './engine/spring';
import { spatialAudio } from './engine/audio';
import { renderIconSvgMarkup } from './engine/styles';

export interface SpringIconProps {
  icon: IconDef;
  styleVariant?: IconStyle;
  size?: number;
  strokeWidth?: number;
  trigger?: 'hover' | 'click' | 'both' | 'manual';
  sound?: boolean;
  springOverride?: Partial<SpringConfig>;
  className?: string;
  showPivots?: boolean;
  onTrigger?: () => void;
  playRef?: React.MutableRefObject<(() => void) | null>;
}

export const SpringIcon: React.FC<SpringIconProps> = ({
  icon,
  styleVariant = 'outline',
  size = 24,
  strokeWidth = 1.5,
  trigger = 'both',
  sound = true,
  springOverride,
  className,
  showPivots = false,
  onTrigger,
  playRef
}) => {
  const reactUid = useId().replace(/:/g, '');
  const hostRef = useRef<HTMLSpanElement | null>(null);
  const animatorRef = useRef<SpringAnimatorHandle | null>(null);

  const svgMarkup = useMemo(
    () => renderIconSvgMarkup(icon, styleVariant, { size, strokeWidth, uid: `${icon.id}-${styleVariant}-${reactUid}` }),
    [icon, styleVariant, size, strokeWidth, reactUid]
  );

  useEffect(() => {
    const svg = hostRef.current?.querySelector('svg');
    if (!svg) return;
    const anim = createSpringAnimator(svg, icon);
    animatorRef.current = anim;
    return () => {
      anim.stop();
      animatorRef.current = null;
    };
  }, [icon, svgMarkup]);

  const play = useCallback(
    (fromClick = false) => {
      animatorRef.current?.trigger(springOverride);
      if (sound) {
        const pan = spatialAudio.panFromElement(hostRef.current);
        const sweep = getChoreography(icon).panSweep ?? 0;
        spatialAudio.play(icon.sound, pan, sweep, fromClick);
      }
      onTrigger?.();
    },
    [icon, sound, springOverride, onTrigger]
  );

  useEffect(() => {
    if (playRef) {
      playRef.current = () => play(true);
      return () => {
        playRef.current = null;
      };
    }
  }, [playRef, play]);

  const handleMouseEnter = useCallback(() => {
    if (trigger === 'hover' || trigger === 'both') play(false);
  }, [trigger, play]);

  const handleClick = useCallback(() => {
    if (trigger === 'click' || trigger === 'both') play(true);
  }, [trigger, play]);

  return (
    <span
      ref={hostRef}
      className={className}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      style={{
        display: 'inline-grid',
        placeItems: 'center',
        position: 'relative',
        width: size,
        height: size,
        lineHeight: 0,
        overflow: 'visible'
      }}
    >
      <span
        style={{ display: 'contents' }}
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
      {showPivots && (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
        >
          {icon.layers.map((layer, idx) => {
            const [px, py] = layer.pivot ?? [12, 12];
            const color =
              layer.role === 'primary'
                ? '#3b82f6'
                : layer.role === 'secondary'
                  ? '#f97316'
                  : layer.role === 'accent'
                    ? '#ec4899'
                    : '#10b981';
            return (
              <g key={idx}>
                <circle cx={px} cy={py} r={1.1} fill={color} stroke="#fff" strokeWidth={0.45} />
              </g>
            );
          })}
        </svg>
      )}
    </span>
  );
};
