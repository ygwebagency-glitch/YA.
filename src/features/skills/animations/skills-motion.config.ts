export const skillsMotionConfig = {
  heading: {
    distance: 28,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out",
  },

  content: {
    distance: 20,
    duration: 0.7,
    stagger: 0.08,
    ease: "power3.out",
  },

  filters: {
    distance: 12,
    duration: 0.45,
    stagger: 0.05,
    ease: "power2.out",
  },

  marquee: {
    distance: 24,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out",
  },

  results: {
    distance: 8,
    duration: 0.35,
    ease: "power2.out",
  },

  mobile: {
    distanceMultiplier: 0.55,
    durationMultiplier: 0.75,
  },
} as const;
