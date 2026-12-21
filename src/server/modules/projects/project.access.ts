import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { hasPermission } from "@/server/security/permissions";

import {
  projectScopeSchema,
} from "./project.validation";

export class ProjectError extends Error {
  constructor(
    public readonly code:
      | "FORBIDDEN"
      | "NOT_FOUND"
      | "CONFLICT"
      | "VALIDATION_ERROR",
    message: string
  ) {
    super(message);
    this.name = "ProjectError";
  }
}

export async function requireProjectAccess(
  db: Prisma.TransactionClient,
  rawScope: unknown,
  permission: "projects:read" | "projects:write"
) {
  const scope = projectScopeSchema.parse(rawScope);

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
    throw new ProjectError(
      "FORBIDDEN",
      "Project management access is restricted."
    );
  }

  return scope;
}