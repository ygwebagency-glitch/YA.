export const heroConfig = {
  layout: {
    desktopNavbarSpace: 110,
    mobileNavbarSpace: 96,
    contentMaxWidth: 1000,
    descriptionMaxWidth: 560,
    stackMaxWidth: 1320,
    centerCardWidth: 580,
    perspective: 1800,
  },

  stack: {
    initialActiveIndex: 2,

    positions: {
      "far-left": {
        xPercent: -78,
        y: 52,
        rotateY: 8,
        rotateZ: -7,
        scale: 0.74,
        opacity: 1,
        zIndex: 1,
      },

      left: {
        xPercent: -42,
        y: 24,
        rotateY: 4,
        rotateZ: -4,
        scale: 0.87,
        opacity: 1,
        zIndex: 3,
      },

      center: {
        xPercent: 0,
        y: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        opacity: 1,
        zIndex: 10,
      },

      right: {
        xPercent: 42,
        y: 24,
        rotateY: -4,
        rotateZ: 4,
        scale: 0.87,
        opacity: 1,
        zIndex: 3,
      },

      "far-right": {
        xPercent: 78,
        y: 52,
        rotateY: -8,
        rotateZ: 7,
        scale: 0.74,
        opacity: 1,
        zIndex: 1,
      },
    },
  },

  animation: {
    intro: {
      duration: 2,
      ease: "power3.out",
      headlineDuration: 0.9,
      headlineStagger: 0.025,
      contentDuration: 0.65,
      contentStagger: 0.1,
      cardDuration: 0.8,
      cardStagger: 0.12,
      badgeDuration: 0.45,
      badgeStagger: 0.08,
    },

    hover: {
      cardLift: -12,
      cardScale: 1.03,
      inactiveOpacity: 1,
      duration: 0.4,
    },

    parallax: {
      maxRotation: 4,
      duration: 0.6,
    },

    magnetic: {
      strength: 0.18,
      maxDistance: 12,
      duration: 0.4,
    },

    floating: {
      distance: 8,
      duration: 5.5,
    },

    stats: {
      duration: 1.4,
    },

    scrollExit: {
      scale: 0.94,
      borderRadius: 24,
    },
  },

  mobile: {
    breakpoint: 767,
    carouselStartIndex: 2,
    carouselLoop: false,
  },

  accessibility: {
    respectReducedMotion: true,
    enableKeyboardNavigation: true,
    enableTouchSwipe: true,
  },
} as const;