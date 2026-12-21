import "server-only";

export function getInquiryConfiguration() {
  return {
    enabled:
      process.env.PUBLIC_INQUIRIES_ENABLED === "true",

    workspaceSlug:
      process.env.INQUIRY_WORKSPACE_SLUG?.trim() ||
      "ya-studio",

    maxRequestBytes: 16384,
  };
}