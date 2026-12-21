export const heroEntranceConfig = {
  ease: "power3.out",

  fallbackDelay: 5500,

  availability: {
    start: 0,
    duration: 0.55,
    distance: 12,
  },

  headline: {
    start: 0.12,
    duration: 0.9,
    distance: 32,
  },

  description: {
    start: 0.48,
    duration: 0.65,
    distance: 18,
  },

  actions: {
    start: 0.65,
    duration: 0.65,
    distance: 16,
  },

  badges: {
    start: 0.8,
    duration: 0.6,
    stagger: 0.04,
  },

  storefronts: {
    start: 0.85,
    duration: 1,
    distance: 30,
  },

  statistics: {
    start: 1.3,
    duration: 0.65,
    distance: 18,
  },

  scrollIndicator: {
    start: 1.55,
    duration: 0.6,
    distance: 10,
  },
} as const;
