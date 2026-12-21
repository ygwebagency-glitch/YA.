import { authConfig } from "./auth.config";

export function getSessionCookieOptions(
  expiresAt: Date
) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    expires: expiresAt,
  };
}

export const sessionCookieName =
  authConfig.session.cookieName;