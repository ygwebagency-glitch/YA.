import "server-only";

import { getDatabase } from "@/server/database/client";

import {
  conversationQuerySchema,
  messageHistorySchema,
  replySchema,
  readSchema,
  conversationStatusSchema,
} from "./inbox.validation";

import { requireInboxAccess } from "./inbox.access";
import { InboxError } from "./inbox.errors";

import {
  listConversations,
  requireConversation,
} from "./conversation.repository";

import {
  getMessageHistory,
  messageSelect,
  serializeMessage,
} from "./message.repository";

/*
 * rawScope must be derived from a verified server
 * session, never directly from a public request.
 */

export async function readInbox(
  rawScope: unknown,
  rawQuery: unknown = {}
) {
  const input = conversationQuerySchema.parse(rawQuery);

  return getDatabase().$transaction(async db => {
    const scope = await requireInboxAccess(
      db,
      rawScope,
      "inbox:read"
    );

    return listConversations(
      db,
      scope.workspaceId,
      input
    );
  });
}

export async function readConversationMessages(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = messageHistorySchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireInboxAccess(
      db,
      rawScope,
      "inbox:read"
    );

    return getMessageHistory(
      db,
      scope.workspaceId,
      input
    );
  });
}

export async function queueInboxReply(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = replySchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireInboxAccess(
      db,
      rawScope,
      "inbox:write"
    );

    const conversation = await requireConversation(
      db,
      scope.workspaceId,
      input.conversationId
    );

    const externalId = `local:${input.requestId}`;

    const direction = input.internal
      ? "INTERNAL"
      : "OUTBOUND";

    const existing = await db.message.findFirst({
      where: {
        workspaceId: scope.workspaceId,
        externalId,
      },
      select: {
        ...messageSelect,
        senderUserId: true,
      },
    });

    if (existing) {
      if (
        existing.conversationId !== conversation.id ||
        existing.senderUserId !== scope.userId ||
        existing.body !== input.body ||
        existing.direction !== direction
      ) {
        throw new InboxError(
          "CONFLICT",
          "This submission identifier is already in use."
        );
      }

      return {
        message: serializeMessage(existing),
        duplicate: true,
        deliveryRequested: false,
      };
    }

    if (conversation.status === "ARCHIVED") {
      throw new InboxError(
        "CONFLICT",
        "Reopen this conversation before replying."
      );
    }

    const now = new Date();

    const updated = await db.conversation.updateMany({
      where: {
        id: conversation.id,
        workspaceId: scope.workspaceId,
        status: {
          not: "ARCHIVED",
        },
      },
      data: {
        updatedAt: now,
      },
    });

    if (updated.count !== 1) {
      throw new InboxError(
        "CONFLICT",
        "Conversation is no longer available for replies."
      );
    }

    const message = await db.message.create({
      data: {
        workspaceId: scope.workspaceId,
        conversationId: conversation.id,
        senderUserId: scope.userId,
        direction,
        deliveryStatus: "PENDING",
        body: input.body,
        externalId,
        adminReadAt: now,
      },
      select: messageSelect,
    });

    await db.conversation.updateMany({
      where: {
        id: conversation.id,
        workspaceId: scope.workspaceId,
        lastMessageAt: {
          lt: message.createdAt,
        },
      },
      data: {
        lastMessageAt: message.createdAt,
      },
    });

    await db.auditLog.create({
      data: {
        workspaceId: scope.workspaceId,
        actorUserId: scope.userId,
        action: input.internal
          ? "INTERNAL_NOTE_CREATED"
          : "INBOX_REPLY_QUEUED",
        entityType: "Message",
        entityId: message.id,
        requestId: input.requestId,
      },
    });

    return {
      message: serializeMessage(message),
      duplicate: false,
      deliveryRequested: false,
    };
  });
}

export async function markInboxMessagesRead(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = readSchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireInboxAccess(
      db,
      rawScope,
      "inbox:write"
    );

    await requireConversation(
      db,
      scope.workspaceId,
      input.conversationId
    );

    const result = await db.message.updateMany({
      where: {
        workspaceId: scope.workspaceId,
        conversationId: input.conversationId,
        id: {
          in: input.messageIds,
        },
        direction: "INBOUND",
        adminReadAt: null,
      },
      data: {
        adminReadAt: new Date(),
      },
    });

    if (result.count > 0) {
      await db.auditLog.create({
        data: {
          workspaceId: scope.workspaceId,
          actorUserId: scope.userId,
          action: "INBOX_MESSAGES_READ",
          entityType: "Conversation",
          entityId: input.conversationId,
          metadata: {
            updatedCount: result.count,
          },
        },
      });
    }

    return {
      updatedCount: result.count,
    };
  });
}

export async function changeConversationStatus(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = conversationStatusSchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireInboxAccess(
      db,
      rawScope,
      "inbox:write"
    );

    const conversation = await requireConversation(
      db,
      scope.workspaceId,
      input.conversationId
    );

    if (conversation.status === input.status) {
      return {
        id: conversation.id,
        status: conversation.status,
        changed: false,
      };
    }

    const result = await db.conversation.updateMany({
      where: {
        id: conversation.id,
        workspaceId: scope.workspaceId,
        status: conversation.status,
      },
      data: {
        status: input.status,
      },
    });

    if (result.count !== 1) {
      throw new InboxError(
        "CONFLICT",
        "Conversation status changed. Refresh and retry."
      );
    }

    await db.auditLog.create({
      data: {
        workspaceId: scope.workspaceId,
        actorUserId: scope.userId,
        action: "CONVERSATION_STATUS_CHANGED",
        entityType: "Conversation",
        entityId: conversation.id,
        metadata: {
          previousStatus: conversation.status,
          newStatus: input.status,
        },
      },
    });

    return {
      id: conversation.id,
      status: input.status,
      changed: true,
    };
  });
}