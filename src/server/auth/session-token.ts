import {
  randomBytes,
  createHash,
} from "node:crypto";

import { authConfig } from "./auth.config";

export function createSessionToken(): string {
  return randomBytes(
    authConfig.session.tokenBytes
  ).toString("base64url");
}

export function hashSessionToken(
  token: string
): string {
  return createHash("sha256")
    .update(token, "utf8")
    .digest("hex");
}

export function getSessionExpiry(
  rememberDevice: boolean
): Date {
  const duration = rememberDevice
    ? authConfig.session.rememberedDurationSeconds
    : authConfig.session.defaultDurationSeconds;

  return new Date(
    Date.now() + duration * 1000
  );
}