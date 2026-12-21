export const workMotionConfig = {
  heading: {
    distance: 28,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out",
  },

  content: {
    distance: 20,
    duration: 0.75,
    stagger: 0.08,
    ease: "power3.out",
  },

  media: {
    distance: 24,
    duration: 0.9,
    stagger: 0,
    ease: "power3.out",
  },

  projectRow: {
    distance: 18,
    duration: 0.65,
    stagger: 0,
    ease: "power3.out",
  },

  filterTransition: {
    distance: 8,
    duration: 0.35,
    ease: "power2.out",
  },

  mobile: {
    distanceMultiplier: 0.6,
    durationMultiplier: 0.75,
  },
} as const;
