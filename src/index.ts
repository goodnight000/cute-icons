export * from './types';
export * from './icons';
export { SpringIcon, type SpringIconProps } from './react';
export { mountSpringIcon, type MountIconOptions } from './vanilla';
export { createSpringAnimator, type SpringAnimatorHandle } from './engine/spring';
export { CHOREOGRAPHIES, ICON_CHOREOGRAPHIES, getChoreography, getRoleMotion } from './engine/choreography';
export { spatialAudio, SOUND_LABELS } from './engine/audio';
export { renderIconSvgMarkup } from './engine/styles';
export { generateSvgCode, generateReactCode, generateVanillaCode } from './codegen';
