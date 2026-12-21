import "server-only";

export function getEmailConfiguration() {
  const apiKey =
    process.env.RESEND_API_KEY?.trim();

  const from =
    process.env.EMAIL_FROM?.trim();

  const enabled =
    process.env.EMAIL_DELIVERY_ENABLED === "true";

  if (!enabled || !apiKey || !from) {
    return null;
  }

  return {
    apiKey,
    from,
  };
}