export const processConfig = {
  layout: {
    maxWidth: 1264,

    desktopPadding: 32,
    tabletPadding: 24,
    mobilePadding: 20,

    desktopBreakpoint: 1024,
    mobileBreakpoint: 768,
  },

  card: {
    maxWidth: 380,

    desktopPadding: 22,
    mobilePadding: 18,

    radius: 16,
    iconSize: 36,

    compact: true,
  },

  timeline: {
    desktopRowGap: 30,
    tabletRowGap: 24,
    mobileRowGap: 18,

    desktopCenterWidth: 120,
    tabletCenterWidth: 80,
    mobileRailWidth: 30,

    pathStrokeWidth: 2,
    glowStrokeWidth: 12,

    nodeSize: 18,
    mobileNodeSize: 14,

    alternateCards: true,
  },

  animation: {
    headingDuration: 0.85,
    headingDistance: 28,

    cardDuration: 0.7,
    cardDistance: 20,

    pathScrub: 0.6,

    start: "top 75%",
    end: "bottom 35%",

    replay: true,
    reverseOnScroll: true,
    respectReducedMotion: true,
  },

  accessibility: {
    minimumTouchTarget: 44,
    semanticOrderedList: true,
    decorativeSvg: true,
    contentVisibleWithoutAnimation: true,
  },
} as const;