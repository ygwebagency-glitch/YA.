import "server-only";

import { z } from "zod";

const identifier =
  z.string().trim().min(1).max(128);

export const projectScopeSchema = z.object({
  workspaceId: identifier,
  userId: identifier,
}).strict();

export const projectStatusSchema = z.enum([
  "PROPOSED",
  "APPROVED",
  "IN_PROGRESS",
  "ON_HOLD",
  "COMPLETED",
  "CANCELLED",
]);

export const projectQuerySchema = z.object({
  query: z.string().trim().max(200).default(""),
  filter: z.union([
    z.literal("all"),
    projectStatusSchema,
  ]).default("all"),
  page: z.number().int().min(1).max(10000).default(1),
  limit: z.number().int().min(1).max(100).default(20),
}).strict();

const budgetSchema = z.string()
  .regex(/^\d{1,12}(\.\d{1,2})?$/)
  .nullable()
  .optional();

const dateSchema =
  z.string().datetime().nullable().optional();

export const createProjectSchema = z.object({
  title: z.string().trim().min(2).max(200),
  description: z.string().trim().max(10000)
    .nullable().optional(),
  clientId: identifier.nullable().optional(),
  budget: budgetSchema,
  currency: z.string()
    .regex(/^[A-Z]{3}$/)
    .default("USD"),
  startsAt: dateSchema,
  deadline: dateSchema,
}).strict();

export const updateProjectSchema =
  createProjectSchema.partial().extend({
    projectId: identifier,
    expectedUpdatedAt: z.string().datetime(),
  }).strict();

export const projectProgressSchema = z.object({
  projectId: identifier,
  progress: z.number().int().min(0).max(100),
  expectedUpdatedAt: z.string().datetime(),
}).strict();

export const projectTransitionSchema = z.object({
  projectId: identifier,
  status: projectStatusSchema,
  expectedUpdatedAt: z.string().datetime(),
}).strict();

export const projectIdSchema = z.object({
  projectId: identifier,
}).strict();

export type ProjectQuery =
  z.infer<typeof projectQuerySchema>;