export const scrollReplayConfig = {
  reveal: {
    start: "top 88%",
    end: "bottom 12%",
    once: false,
    toggleActions: "play reset play reset",
    duration: 0.85,
    distance: 24,
    stagger: 0.08,
    ease: "power3.out",
  },

  scrollLinked: {
    scrub: 0.8,
    invalidateOnRefresh: true,
  },

  mobile: {
    duration: 0.55,
    distance: 14,
  },

  accessibility: {
    respectReducedMotion: true,
  },
} as const;
