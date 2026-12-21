import "server-only";

import type { Prisma } from "@/generated/prisma/client";

import type {
  ConversationQuery,
} from "./inbox.validation";

import { InboxError } from "./inbox.errors";

export async function requireConversation(
  db: Prisma.TransactionClient,
  workspaceId: string,
  conversationId: string
) {
  const conversation = await db.conversation.findFirst({
    where: {
      id: conversationId,
      workspaceId,
    },
  });

  if (!conversation) {
    throw new InboxError(
      "NOT_FOUND",
      "Conversation was not found."
    );
  }

  return conversation;
}

export async function listConversations(
  db: Prisma.TransactionClient,
  workspaceId: string,
  input: ConversationQuery
) {
  const where: Prisma.ConversationWhereInput = {
    workspaceId,
  };

  switch (input.filter) {
    case "unread":
      where.messages = {
        some: {
          direction: "INBOUND",
          adminReadAt: null,
        },
      };
      break;

    case "open":
      where.status = "OPEN";
      break;

    case "pending":
      where.status = "PENDING";
      break;

    case "resolved":
      where.status = "RESOLVED";
      break;

    case "archived":
      where.status = "ARCHIVED";
      break;
  }

  if (input.query) {
    const search = {
      contains: input.query,
      mode: "insensitive" as const,
    };

    where.OR = [
      { subject: search },
      { client: { name: search } },
      { client: { email: search } },
      { client: { company: search } },
    ];
  }

  const [
    records,
    matchingCount,
    totalConversations,
    unreadMessages,
    resolvedConversations,
  ] = await Promise.all([
    db.conversation.findMany({
      where,
      orderBy: [
        { lastMessageAt: "desc" },
        { id: "desc" },
      ],
      skip: (input.page - 1) * input.limit,
      take: input.limit,
      select: {
        id: true,
        subject: true,
        status: true,
        lastMessageAt: true,
        client: {
          select: {
            id: true,
            name: true,
            email: true,
            company: true,
            phone: true,
          },
        },
        messages: {
          orderBy: [
            { createdAt: "desc" },
            { id: "desc" },
          ],
          take: 1,
          select: {
            body: true,
          },
        },
        _count: {
          select: {
            messages: {
              where: {
                direction: "INBOUND",
                adminReadAt: null,
              },
            },
          },
        },
      },
    }),

    db.conversation.count({ where }),

    db.conversation.count({
      where: { workspaceId },
    }),

    db.message.count({
      where: {
        workspaceId,
        direction: "INBOUND",
        adminReadAt: null,
      },
    }),

    db.conversation.count({
      where: {
        workspaceId,
        status: "RESOLVED",
      },
    }),
  ]);

  return {
    available: true,
    conversations: records.map(record => ({
      id: record.id,
      client: record.client,
      subject: record.subject,
      status: record.status,
      lastMessage: record.messages[0]?.body ?? null,
      lastMessageAt: record.lastMessageAt.toISOString(),
      unreadCount: record._count.messages,
    })),
    totalConversations,
    unreadMessages,
    resolvedConversations,
    lastSyncedAt: new Date().toISOString(),
    pagination: {
      page: input.page,
      limit: input.limit,
      total: matchingCount,
      totalPages: Math.ceil(
        matchingCount / input.limit
      ),
    },
  };
}