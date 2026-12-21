export const spotlightConfig = {
  brand: {
    letters: "YA",
    accent: ".",
    loadingLabel: "PLEASE WAIT",
  },

  timing: {
    total: 3.5,
    entrance: 0.4,
    loading: 2.7,
    spotlightStart: 0.4,
    spotlightDuration: 2.3,
    exitStart: 2.7,
    exitDuration: 0.8,
    reducedMotion: 0.2,
  },

  counter: {
    start: 1,
    end: 100,
  },

  accessibility: {
    skipLabel: "Skip introduction",
    loadingLabel: "Loading portfolio",
  },
} as const;