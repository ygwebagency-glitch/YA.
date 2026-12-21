export const servicesAnimationConfig = {
  heading: {
    duration: 0.85,
    distance: 28,
    stagger: 0.1,
    ease: "power3.out",
    start: "top 88%",
  },

  content: {
    duration: 0.65,
    distance: 20,
    stagger: 0.08,
    ease: "power3.out",
    start: "top 90%",
  },

  image: {
    initialScale: 1.04,
    finalScale: 1,
    start: "top 95%",
    end: "bottom 55%",
    scrub: 0.8,
  },

  stack: {
    minimumWidth: 1024,
    minimumHeight: 801,
    initialScale: 1,
    finalScale: 0.96,
    scrub: 0.8,
  },

  mobile: {
    distance: 14,
    duration: 0.55,
  },
} as const;
