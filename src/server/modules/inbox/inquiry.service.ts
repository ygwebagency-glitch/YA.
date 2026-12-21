import "server-only";

import { getDatabase } from "@/server/database/client";

import type {
  InquiryReceipt,
} from "@/types/backend/inquiry";

import {
  publicInquirySchema,
  buildInquiryContent,
} from "./inquiry.validation";

import {
  getInquiryConfiguration,
} from "./inquiry.config";

import { InboxError } from "./inbox.errors";

/*
 * Invoke only after distributed rate limiting,
 * request-size enforcement and abuse protection.
 */

export async function storeWebsiteInquiry(
  rawInput: unknown
): Promise<InquiryReceipt> {
  const config = getInquiryConfiguration();

  if (!config.enabled) {
    throw new InboxError(
      "SERVICE_UNAVAILABLE",
      "Website inquiry service is unavailable."
    );
  }

  const input = publicInquirySchema.parse(rawInput);
  const content = buildInquiryContent(input);

  return getDatabase().$transaction(async db => {
    const workspace = await db.workspace.findUnique({
      where: {
        slug: config.workspaceSlug,
      },
      select: {
        id: true,
      },
    });

    if (!workspace) {
      throw new InboxError(
        "SERVICE_UNAVAILABLE",
        "Inquiry service is not configured."
      );
    }

    const workspaceId = workspace.id;
    const externalId = `website:${input.requestId}`;

    const existing = await db.message.findFirst({
      where: {
        workspaceId,
        externalId,
      },
      select: {
        body: true,
        createdAt: true,
        direction: true,
        conversation: {
          select: {
            subject: true,
            client: {
              select: {
                email: true,
              },
            },
          },
        },
      },
    });

    if (existing) {
      if (
        existing.direction !== "INBOUND" ||
        existing.body !== content.body ||
        existing.conversation.subject !== content.subject ||
        existing.conversation.client.email !== input.email
      ) {
        throw new InboxError(
          "CONFLICT",
          "Submission identifier has already been used."
        );
      }

      return {
        reference: input.requestId,
        receivedAt: existing.createdAt.toISOString(),
        status: "RECEIVED",
      };
    }

    const client = await db.client.upsert({
      where: {
        workspaceId_email: {
          workspaceId,
          email: input.email,
        },
      },
      create: {
        workspaceId,
        name: input.name,
        email: input.email,
        company: input.company || null,
        status: "LEAD",
      },
      update: {},
      select: {
        id: true,
      },
    });

    const conversation = await db.conversation.create({
      data: {
        workspaceId,
        clientId: client.id,
        subject: content.subject,
        status: "OPEN",
      },
      select: {
        id: true,
      },
    });

    const message = await db.message.create({
      data: {
        workspaceId,
        conversationId: conversation.id,
        direction: "INBOUND",
        deliveryStatus: "DELIVERED",
        externalId,
        body: content.body,
      },
      select: {
        id: true,
        createdAt: true,
      },
    });

    await db.conversation.update({
      where: {
        id: conversation.id,
      },
      data: {
        lastMessageAt: message.createdAt,
      },
    });

    const owners = await db.membership.findMany({
      where: {
        workspaceId,
        enabled: true,
        role: "OWNER",
        user: {
          enabled: true,
        },
      },
      select: {
        userId: true,
      },
    });

    if (owners.length > 0) {
      await db.notification.createMany({
        data: owners.map(owner => ({
          workspaceId,
          recipientUserId: owner.userId,
          type: "NEW_INQUIRY" as const,
          title: "New website inquiry",
          body: "A new client inquiry has been received.",
          targetId: conversation.id,
        })),
      });
    }

    await db.auditLog.create({
      data: {
        workspaceId,
        action: "WEBSITE_INQUIRY_RECEIVED",
        entityType: "Conversation",
        entityId: conversation.id,
        requestId: input.requestId,
        metadata: {
          kind: input.kind,
          messageId: message.id,
        },
      },
    });

    return {
      reference: input.requestId,
      receivedAt: message.createdAt.toISOString(),
      status: "RECEIVED",
    };
  });
}