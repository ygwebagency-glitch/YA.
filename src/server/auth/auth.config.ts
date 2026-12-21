export const authConfig = {
  password: {
    minimumLength: 12,
    maximumLength: 128,
    keyLength: 64,
    saltLength: 32,
    cost: 32768,
    blockSize: 8,
    parallelization: 3,
    maxMemory: 64 * 1024 * 1024,
  },

  session: {
    cookieName: "ya_studio_session",
    defaultDurationSeconds: 8 * 60 * 60,
    rememberedDurationSeconds: 7 * 24 * 60 * 60,
    tokenBytes: 32,
  },

  login: {
    maximumAttempts: 5,
    attemptWindowSeconds: 900,
  },

  routes: {
    login: "/admin/login",
    dashboard: "/admin",
  },
} as const;