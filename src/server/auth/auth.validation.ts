import { z } from "zod";
import { authConfig } from "./auth.config";

export const loginSchema = z.object({
  email: z.string()
    .trim()
    .max(254)
    .email()
    .transform(value => value.toLowerCase()),

  password: z.string()
    .min(1)
    .max(authConfig.password.maximumLength),

  rememberDevice: z.boolean().default(false),
}).strict();

export const newPasswordSchema = z.string()
  .min(authConfig.password.minimumLength)
  .max(authConfig.password.maximumLength);

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}