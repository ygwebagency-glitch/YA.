export const backendConfig = {
  application: {
    name: "YA. Studio",
    apiVersion: "v1",
    apiPrefix: "/api/v1",
    businessMode: "personal",
    defaultLocale: "en",
    defaultTimezone: "Asia/Karachi",
    storageTimezone: "UTC",
    defaultCurrency: "USD",
  },

  pagination: {
    defaultLimit: 20,
    maximumLimit: 100,
  },

  validation: {
    maximumMessageLength: 5000,
    maximumSubjectLength: 200,
    maximumNameLength: 120,
    maximumEmailLength: 254,
  },

  analytics: {
    liveRefreshIntervalMs: 15000,
    activeVisitorWindowSeconds: 300,
    searchConsoleRefreshIntervalMs: 3600000,
    excludeDevelopmentTraffic: true,
    excludeAdminTraffic: true,
    showSourceTimestamps: true,
    showDataFreshness: true,
  },
} as const;