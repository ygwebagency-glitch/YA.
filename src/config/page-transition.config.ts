export const pageTransitionConfig = {
  entrance: {
    duration: 0.65,
    distance: 18,
    opacity: 0,
    ease: "power3.out",
  },

  reducedMotion: {
    duration: 0,
  },

  preloader: {
    fallbackDuration: 5500,
  },

  excludedRoutes: ["/admin"],
} as const;