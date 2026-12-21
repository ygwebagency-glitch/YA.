import "server-only";

import type { Prisma } from "@/generated/prisma/client";

import { hasPermission } from "@/server/security/permissions";

import { clientScopeSchema } from "./client.validation";

export class ClientError extends Error {
  constructor(
    public readonly code:
      | "FORBIDDEN"
      | "NOT_FOUND"
      | "CONFLICT",
    message: string
  ) {
    super(message);
    this.name = "ClientError";
  }
}

export async function requireClientAccess(
  db: Prisma.TransactionClient,
  rawScope: unknown,
  permission: "clients:read" | "clients:write"
) {
  const scope = clientScopeSchema.parse(rawScope);

  const membership = await db.membership.findUnique({
    where: {
      workspaceId_userId: {
        workspaceId: scope.workspaceId,
        userId: scope.userId,
      },
    },
    select: {
      role: true,
      enabled: true,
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
    throw new ClientError(
      "FORBIDDEN",
      "Client management access is restricted."
    );
  }

  return scope;
}