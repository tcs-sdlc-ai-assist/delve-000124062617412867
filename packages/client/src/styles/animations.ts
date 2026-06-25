/**
 * Game-specific animation keyframes and utility classes for Delve.
 * These complement the base animations defined in tailwind.config.js
 * with card-game-specific effects.
 */

// ─── Keyframe Definitions ───

/** Card played from hand onto the battlefield — scales up and slides to target */
export const cardPlayKeyframes = `
@keyframes cardPlay {
  0% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  30% {
    transform: scale(1.15) translateY(-20px);
  }
  60% {
    transform: scale(1.05) translateY(-60px);
  }
  100% {
    opacity: 0.9;
    transform: scale(0.9) translateY(-80px);
  }
}`;

/** Card drawn from deck — slides in from the right with a slight rotation */
export const cardDrawKeyframes = `
@keyframes cardDraw {
  0% {
    opacity: 0;
    transform: translateX(120px) translateY(-20px) rotate(8deg) scale(0.8);
  }
  50% {
    opacity: 1;
    transform: translateX(30px) translateY(-5px) rotate(2deg) scale(1.02);
  }
  100% {
    opacity: 1;
    transform: translateX(0) translateY(0) rotate(0deg) scale(1);
  }
}`;

/** Damage taken — shake with red flash overlay */
export const damageKeyframes = `
@keyframes damage {
  0%, 100% {
    transform: translateX(0);
    filter: brightness(1);
  }
  10% {
    transform: translateX(-6px);
    filter: brightness(1.3) saturate(2) hue-rotate(-20deg);
  }
  20% {
    transform: translateX(6px);
    filter: brightness(1.5) saturate(3) hue-rotate(-30deg);
  }
  30% {
    transform: translateX(-4px);
    filter: brightness(1.3) saturate(2) hue-rotate(-20deg);
  }
  40% {
    transform: translateX(4px);
    filter: brightness(1.2) saturate(1.5);
  }
  50% {
    transform: translateX(-2px);
    filter: brightness(1.1);
  }
  60% {
    transform: translateX(2px);
    filter: brightness(1);
  }
}`;

/** Healing received — green pulse glow */
export const healKeyframes = `
@keyframes heal {
  0% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);
    filter: brightness(1);
  }
  25% {
    box-shadow: 0 0 20px 8px rgba(34, 197, 94, 0.4);
    filter: brightness(1.1) saturate(1.3);
  }
  50% {
    box-shadow: 0 0 30px 12px rgba(34, 197, 94, 0.6);
    filter: brightness(1.15) saturate(1.5);
  }
  75% {
    box-shadow: 0 0 20px 8px rgba(34, 197, 94, 0.3);
    filter: brightness(1.05);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);
    filter: brightness(1);
  }
}`;

/** Block/shield gained — blue flash */
export const blockGainKeyframes = `
@keyframes blockGain {
  0% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
    filter: brightness(1);
  }
  20% {
    box-shadow: 0 0 16px 6px rgba(59, 130, 246, 0.5);
    filter: brightness(1.15);
  }
  50% {
    box-shadow: 0 0 24px 10px rgba(59, 130, 246, 0.7);
    filter: brightness(1.2) saturate(1.4);
  }
  80% {
    box-shadow: 0 0 12px 4px rgba(59, 130, 246, 0.3);
    filter: brightness(1.05);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
    filter: brightness(1);
  }
}`;

/** Map node idle pulse — subtle glow for available nodes */
export const mapNodePulseKeyframes = `
@keyframes mapNodePulse {
  0%, 100% {
    box-shadow: 0 0 8px 2px rgba(99, 102, 241, 0.2);
    transform: scale(1);
  }
  50% {
    box-shadow: 0 0 16px 6px rgba(99, 102, 241, 0.45);
    transform: scale(1.05);
  }
}`;

/** Turn transition — sweep across the screen */
export const turnTransitionKeyframes = `
@keyframes turnTransition {
  0% {
    opacity: 0;
    transform: translateX(-100%) scaleX(0.8);
  }
  20% {
    opacity: 1;
    transform: translateX(0) scaleX(1);
  }
  80% {
    opacity: 1;
    transform: translateX(0) scaleX(1);
  }
  100% {
    opacity: 0;
    transform: translateX(100%) scaleX(0.8);
  }
}`;

/** Energy/mana spend — brief shrink and glow */
export const energySpendKeyframes = `
@keyframes energySpend {
  0% {
    transform: scale(1);
    filter: brightness(1);
  }
  30% {
    transform: scale(0.85);
    filter: brightness(1.4) saturate(2);
  }
  60% {
    transform: scale(1.1);
    filter: brightness(1.1);
  }
  100% {
    transform: scale(1);
    filter: brightness(1);
  }
}`;

// ─── All Keyframes Combined ───

/** Inject all game keyframes into a <style> tag or CSS-in-JS */
export const allGameKeyframes = [
  cardPlayKeyframes,
  cardDrawKeyframes,
  damageKeyframes,
  healKeyframes,
  blockGainKeyframes,
  mapNodePulseKeyframes,
  turnTransitionKeyframes,
  energySpendKeyframes,
].join('\n');

// ─── Animation Utility Classes ───

/**
 * Tailwind-compatible animation class strings.
 * Use with `className` or `clsx` to apply game animations.
 *
 * For custom durations, combine with inline style:
 *   style={{ animationDuration: '600ms' }}
 */
export const gameAnimations = {
  /** Card played from hand — 400ms spring */
  cardPlay: 'animate-[cardPlay_400ms_cubic-bezier(0.68,-0.55,0.265,1.55)_forwards]',

  /** Card drawn from deck — 500ms ease-out */
  cardDraw: 'animate-[cardDraw_500ms_cubic-bezier(0.16,1,0.3,1)_forwards]',

  /** Damage shake + red flash — 500ms */
  damage: 'animate-[damage_500ms_ease-in-out]',

  /** Heal green pulse — 800ms */
  heal: 'animate-[heal_800ms_ease-in-out]',

  /** Block/shield blue flash — 600ms */
  blockGain: 'animate-[blockGain_600ms_ease-in-out]',

  /** Map node idle pulse — 2s infinite */
  mapNodePulse: 'animate-[mapNodePulse_2s_ease-in-out_infinite]',

  /** Turn transition banner — 1.5s */
  turnTransition: 'animate-[turnTransition_1.5s_ease-in-out_forwards]',

  /** Energy/mana spend — 350ms spring */
  energySpend: 'animate-[energySpend_350ms_cubic-bezier(0.68,-0.55,0.265,1.55)]',
} as const;

export type GameAnimationKey = keyof typeof gameAnimations;

// ─── Base Animation Utilities (from Tailwind config) ───

export const baseAnimations = {
  fadeIn: 'animate-fade-in',
  fadeInUp: 'animate-fade-in-up',
  slideInRight: 'animate-slide-in-right',
  slideInLeft: 'animate-slide-in-left',
  scaleIn: 'animate-scale-in',
  pulseGlow: 'animate-pulse-glow',
  float: 'animate-float',
  shake: 'animate-shake',
  bounceIn: 'animate-bounce-in',
} as const;

export type BaseAnimationKey = keyof typeof baseAnimations;

// ─── Reduced Motion Helper ───

/**
 * Returns the animation class only if the user hasn't requested reduced motion.
 * Falls back to a simple opacity transition.
 */
export const safeAnimation = (animationClass: string): string =>
  `motion-safe:${animationClass} motion-reduce:transition-none`;
