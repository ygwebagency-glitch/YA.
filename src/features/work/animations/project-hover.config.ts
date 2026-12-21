export const projectHoverConfig = {
  mediaQuery:
    "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",

  preview: {
    width: 320,
    offsetX: 28,
    offsetY: 24,
    viewportPadding: 16,
  },

  movement: {
    duration: 0.32,
    ease: "power3.out",
  },

  entrance: {
    duration: 0.3,
    scale: 0.94,
    ease: "power3.out",
  },

  exit: {
    duration: 0.2,
    scale: 0.96,
    ease: "power2.inOut",
  },
} as const;
