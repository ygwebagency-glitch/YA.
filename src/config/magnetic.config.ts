export const magneticConfig = {
  strength: 0.18,

  maxDistance: 12,

  moveDuration: 0.45,

  returnDuration: 0.65,

  moveEase: "power3.out",

  returnEase: "power3.out",

  mediaQuery:
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
} as const;
