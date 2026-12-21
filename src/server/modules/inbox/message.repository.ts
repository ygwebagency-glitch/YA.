import "server-only";

import type { Prisma } from "@/generated/prisma/client";

import type {
  MessageHistoryQuery,
} from "./inbox.validation";

import {
  requireConversation,
} from "./conversation.repository";

export const messageSelect = {
  id: true,
  conversationId: true,
  direction: true,
  deliveryStatus: true,
  body: true,
  createdAt: true,
  adminReadAt: true,
  clientReadAt: true,
  deliveredAt: true,
} satisfies Prisma.MessageSelect;

type SelectedMessage = Prisma.MessageGetPayload<{
  select: typeof messageSelect;
}>;

export function serializeMessage(
  message: SelectedMessage
) {
  return {
    id: message.id,
    conversationId: message.conversationId,
    direction: message.direction,
    deliveryStatus: message.deliveryStatus,
    body: message.body,
    createdAt: message.createdAt.toISOString(),
    adminReadAt:
      message.adminReadAt?.toISOString() ?? null,
    clientReadAt:
      message.clientReadAt?.toISOString() ?? null,
    deliveredAt:
      message.deliveredAt?.toISOString() ?? null,
  };
}

export async function getMessageHistory(
  db: Prisma.TransactionClient,
  workspaceId: string,
  input: MessageHistoryQuery
) {
  await requireConversation(
    db,
    workspaceId,
    input.conversationId
  );

  const where = {
    workspaceId,
    conversationId: input.conversationId,
  };

  const [records, total] = await Promise.all([
    db.message.findMany({
      where,
      select: messageSelect,
      orderBy: [
        { createdAt: "desc" },
        { id: "desc" },
      ],
      skip: (input.page - 1) * input.limit,
      take: input.limit,
    }),

    db.message.count({ where }),
  ]);

  return {
    messages: records.reverse().map(serializeMessage),
    pagination: {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    },
  };
}