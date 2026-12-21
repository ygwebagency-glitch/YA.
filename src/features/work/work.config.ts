export const workConfig = {
  layout: {
    maxWidth: 1200,
    desktopGap: 48,
    tabletGap: 28,
    mobileGap: 20,
  },

  featured: {
    radius: 24,
    mobileRadius: 18,
    padding: 24,
    imageAspectRatio: "16 / 10",
  },

  comparison: {
    initialPosition: 50,
    minimum: 0,
    maximum: 100,
    keyboardStep: 5,
    handleSize: 44,
  },

  projectList: {
    desktopRowHeight: 112,
    mobileRowHeight: 92,
  },

  hoverPreview: {
    width: 320,
    height: 220,
    offsetX: 24,
    offsetY: 24,
    minimumWidth: 1024,
    duration: 0.35,
  },

  animation: {
    duration: 0.85,
    distance: 28,
    stagger: 0.1,
    ease: "power3.out",
    scrollStart: "top 88%",
  },
} as const;
