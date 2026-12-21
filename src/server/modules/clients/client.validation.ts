import "server-only";

import { z } from "zod";

const identifier = z.string().trim().min(1).max(128);

export const clientScopeSchema = z.object({
  workspaceId: identifier,
  userId: identifier,
}).strict();

export const clientStatusSchema = z.enum([
  "LEAD",
  "ACTIVE",
  "INACTIVE",
  "ARCHIVED",
]);

export const clientQuerySchema = z.object({
  query: z.string().trim().max(200).default(""),
  filter: z.union([
    z.literal("all"),
    clientStatusSchema,
  ]).default("all"),
  page: z.number().int().min(1).max(10000).default(1),
  limit: z.number().int().min(1).max(100).default(20),
}).strict();

const optionalText = (max: number) =>
  z.string().trim().max(max).optional();

const websiteSchema = z.string()
  .trim()
  .max(500)
  .refine(value => {
    if (!value) return true;

    try {
      const url = new URL(value);

      return (
        ["https:", "http:"].includes(url.protocol) &&
        !url.username &&
        !url.password
      );
    } catch {
      return false;
    }
  })
  .optional();

export const createClientSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().max(254).email()
    .transform(value => value.toLowerCase()),
  company: optionalText(160),
  phone: optionalText(40),
  website: websiteSchema,
  country: optionalText(100),
  notes: optionalText(5000),
}).strict();

export const updateClientSchema =
  createClientSchema.partial().extend({
    clientId: identifier,
    expectedUpdatedAt: z.string().datetime(),
  }).strict();

export const changeClientStatusSchema = z.object({
  clientId: identifier,
  status: clientStatusSchema,
  expectedUpdatedAt: z.string().datetime(),
}).strict();

export const clientIdSchema = z.object({
  clientId: identifier,
}).strict();

export type ClientQuery =
  z.infer<typeof clientQuerySchema>;