export const cursorConfig = {
  animation: {
    dotDuration: 0.12,
    ringDuration: 0.3,
    stateDuration: 0.22,
    ease: "power3.out",
  },

  sizes: {
    dot: 6,
    default: 32,
    interactive: 46,
    project: 72,
  },

  selectors: {
    interactive: [
      "a[href]",
      "button:not(:disabled)",
      '[role="button"]',
      '[data-cursor="hover"]',
    ].join(", "),

    native: [
      "input",
      "textarea",
      "select",
      '[contenteditable="true"]',
      '[data-cursor="native"]',
      "dialog",
      "iframe",
      "video[controls]",
    ].join(", "),
  },

  projectLabel: "VIEW",
} as const;