import "server-only";

import { z } from "zod";

const identifier = z.string().trim().min(1).max(128);

export const inboxScopeSchema = z.object({
  workspaceId: identifier,
  userId: identifier,
}).strict();

export const conversationQuerySchema = z.object({
  query: z.string().trim().max(200).default(""),
  filter: z.enum([
    "all",
    "unread",
    "open",
    "pending",
    "resolved",
    "archived",
  ]).default("all"),
  page: z.number().int().min(1).max(10000).default(1),
  limit: z.number().int().min(1).max(100).default(20),
}).strict();

export const messageHistorySchema = z.object({
  conversationId: identifier,
  page: z.number().int().min(1).max(10000).default(1),
  limit: z.number().int().min(1).max(100).default(50),
}).strict();

export const replySchema = z.object({
  conversationId: identifier,
  requestId: z.string().uuid(),
  body: z.string().trim().min(1).max(5000),
  internal: z.boolean().default(false),
}).strict();

export const readSchema = z.object({
  conversationId: identifier,
  messageIds: z.array(identifier).min(1).max(100),
}).strict();

export const conversationStatusSchema = z.object({
  conversationId: identifier,
  status: z.enum([
    "OPEN",
    "PENDING",
    "RESOLVED",
    "ARCHIVED",
  ]),
}).strict();

export type InboxScope =
  z.infer<typeof inboxScopeSchema>;

export type ConversationQuery =
  z.infer<typeof conversationQuerySchema>;

export type MessageHistoryQuery =
  z.infer<typeof messageHistorySchema>;

export type ReplyInput =
  z.infer<typeof replySchema>;