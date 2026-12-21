export const aboutConfig = {
  layout: {
    maxWidth: 1200,
    desktopColumns: 12,
    desktopGap: 18,
    tabletGap: 14,
    mobileGap: 12,

    portrait: {
      aspectRatio: "3 / 4",
      desktopColumns: 4,
    },

    introduction: {
      desktopColumns: 8,
    },
  },

  card: {
    radius: 24,
    padding: 28,
    mobilePadding: 20,
  },

  rotatingBadge: {
    size: 112,
    mobileSize: 86,
    duration: 22,
    text: "DESIGN / DEVELOP / DELIVER /",
  },

  animation: {
    revealDuration: 0.85,
    revealDistance: 28,
    stagger: 0.1,
    ease: "power3.out",

    hover: {
      distance: 4,
      duration: 0.35,
    },

    scrollTrigger: {
      start: "top 85%",
      once: true,
    },
  },

  accessibility: {
    respectReducedMotion: true,
    enableKeyboardNavigation: true,
  },
} as const;
