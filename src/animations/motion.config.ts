export const motionConfig = {
  duration: {
    fast: 0.18,
    normal: 0.3,
    medium: 0.6,
    slow: 0.9,
    reveal: 1.2,
  },

  ease: {
    default: "power3.out",
    reveal: "power4.out",
    smooth: "power2.inOut",
    exit: "power2.in",
  },

  distance: {
    small: 12,
    medium: 24,
    large: 48,
    extraLarge: 80,
  },

  stagger: {
    fast: 0.04,
    normal: 0.08,
    slow: 0.12,
  },

  scroll: {
    duration: 1.2,
    wheelMultiplier: 1,
    touchMultiplier: 1,
  },

  preloader: {
    initialDuration: 3.5,
    returningDuration: 3.5,
    reducedDuration: 0.2,
    loadingDuration: 2.7,
    completionHold: 0,
    curtainDuration: 0.8,
  },
} as const;