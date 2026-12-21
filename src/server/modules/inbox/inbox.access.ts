import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { hasPermission } from "@/server/security/permissions";

import {
  inboxScopeSchema,
} from "./inbox.validation";

import { InboxError } from "./inbox.errors";

export async function requireInboxAccess(
  db: Prisma.TransactionClient,
  rawScope: unknown,
  permission: "inbox:read" | "inbox:write"
) {
  const scope = inboxScopeSchema.parse(rawScope);

  const membership = await db.membership.findUnique({
    where: {
      workspaceId_userId: {
        workspaceId: scope.workspaceId,
        userId: scope.userId,
      },
    },
    select: {
      enabled: true,
      role: true,
      user: {
        select: {
          enabled: true,
        },
      },
    },
  });

  if (
    !membership ||
    !membership.enabled ||
    !membership.user.enabled ||
    !hasPermission(membership.role, permission)
  ) {
    throw new InboxError(
      "FORBIDDEN",
      "You do not have permission to access this inbox."
    );
  }

  return scope;
}