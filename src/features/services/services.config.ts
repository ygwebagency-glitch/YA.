export const servicesConfig = {
  layout: {
    maxWidth: 1200,
    desktopColumns: 12,
    navigationColumns: 4,
    cardColumns: 8,
    desktopGap: 48,
    tabletGap: 28,
    mobileGap: 20,
  },

  navigation: {
    stickyTop: 140,
    activationOffset: 0.35,
    scrollDuration: 1.2,
  },

  card: {
    radius: 24,
    mobileRadius: 20,
    padding: 32,
    mobilePadding: 20,
    imageAspectRatio: "16 / 10",
  },

  stack: {
    offset: 14,
    scaleStep: 0.035,
    minimumScale: 0.88,
    desktopBreakpoint: 1024,
  },

  animation: {
    revealDuration: 0.85,
    revealDistance: 28,
    stagger: 0.1,
    ease: "power3.out",
    scrollStart: "top 85%",
    respectReducedMotion: true,
  },
} as const;
