export const aboutAnimationConfig = {
  reveal: {
    duration: 0.85,
    distance: 28,
    mobileDistance: 16,
    stagger: 0.1,
    ease: "power3.out",
    start: "top 88%",
    once: true,
  },

  heading: {
    duration: 0.85,
    distance: 24,
    stagger: 0.12,
  },

  image: {
    duration: 1.1,
    scale: 1.045,
    ease: "power2.out",
  },

  breakpoints: {
    mobile: 767,
  },

  accessibility: {
    respectReducedMotion: true,
  },
} as const;
