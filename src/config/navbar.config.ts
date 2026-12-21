export const navbarConfig = {
  scroll: {
    start: 0,
    end: 120,
    activeThreshold: 40,
  },

  desktop: {
    initialHeight: 68,
    compactHeight: 60,
    initialTop: 24,
    compactTop: 16,
  },

  mobile: {
    initialHeight: 56,
    compactHeight: 56,
    initialTop: 16,
    compactTop: 12,
  },

  glass: {
    initialOpacity: 0.82,
    compactOpacity: 0.94,
    initialBlur: 18,
    compactBlur: 24,
  },

  shadow: {
    initialOpacity: 0,
    compactOpacity: 0.32,
  },

  border: {
    initialOpacity: 0.15,
    compactOpacity: 0.3,
  },
} as const;