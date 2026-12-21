import "server-only";

import { getDatabase } from "@/server/database/client";

import {
  clientQuerySchema,
  createClientSchema,
  updateClientSchema,
  changeClientStatusSchema,
  clientIdSchema,
} from "./client.validation";

import {
  requireClientAccess,
  ClientError,
} from "./client.access";

import {
  clientSelect,
  serializeClient,
  requireClient,
  listClients,
} from "./client.repository";

/*
 * Scope must originate from an authenticated
 * server session, never from public input.
 */

export async function readClients(
  rawScope: unknown,
  rawQuery: unknown = {}
) {
  const input = clientQuerySchema.parse(rawQuery);

  return getDatabase().$transaction(async db => {
    const scope = await requireClientAccess(
      db,
      rawScope,
      "clients:read"
    );

    return listClients(
      db,
      scope.workspaceId,
      input
    );
  });
}

export async function readClientProfile(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = clientIdSchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireClientAccess(
      db,
      rawScope,
      "clients:read"
    );

    const client = await db.client.findFirst({
      where: {
        id: input.clientId,
        workspaceId: scope.workspaceId,
      },
      select: {
        ...clientSelect,
        notes: true,
      },
    });

    if (!client) {
      throw new ClientError(
        "NOT_FOUND",
        "Client was not found."
      );
    }

    return {
      ...serializeClient(client),
      notes: client.notes,
    };
  });
}

export async function createClient(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = createClientSchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireClientAccess(
      db,
      rawScope,
      "clients:write"
    );

    const existing = await db.client.findUnique({
      where: {
        workspaceId_email: {
          workspaceId: scope.workspaceId,
          email: input.email,
        },
      },
      select: {
        id: true,
      },
    });

    if (existing) {
      throw new ClientError(
        "CONFLICT",
        "A client with this email already exists."
      );
    }

    const client = await db.client.create({
      data: {
        workspaceId: scope.workspaceId,
        name: input.name,
        email: input.email,
        company: input.company || null,
        phone: input.phone || null,
        website: input.website || null,
        country: input.country || null,
        notes: input.notes || null,
        status: "LEAD",
      },
      select: clientSelect,
    });

    await db.auditLog.create({
      data: {
        workspaceId: scope.workspaceId,
        actorUserId: scope.userId,
        action: "CLIENT_CREATED",
        entityType: "Client",
        entityId: client.id,
      },
    });

    return serializeClient(client);
  });
}

export async function updateClient(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = updateClientSchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireClientAccess(
      db,
      rawScope,
      "clients:write"
    );

    const client = await requireClient(
      db,
      scope.workspaceId,
      input.clientId
    );

    if (
      client.updatedAt.toISOString() !==
      new Date(input.expectedUpdatedAt).toISOString()
    ) {
      throw new ClientError(
        "CONFLICT",
        "Client information changed. Refresh and retry."
      );
    }

    if (input.email && input.email !== client.email) {
      const duplicate = await db.client.findUnique({
        where: {
          workspaceId_email: {
            workspaceId: scope.workspaceId,
            email: input.email,
          },
        },
        select: {
          id: true,
        },
      });

      if (duplicate && duplicate.id !== client.id) {
        throw new ClientError(
          "CONFLICT",
          "This email belongs to another client."
        );
      }
    }

    const updated = await db.client.updateMany({
      where: {
        id: client.id,
        workspaceId: scope.workspaceId,
        updatedAt: client.updatedAt,
      },
      data: {
        name: input.name,
        email: input.email,
        company: input.company === undefined
          ? undefined
          : input.company || null,
        phone: input.phone === undefined
          ? undefined
          : input.phone || null,
        website: input.website === undefined
          ? undefined
          : input.website || null,
        country: input.country === undefined
          ? undefined
          : input.country || null,
        notes: input.notes === undefined
          ? undefined
          : input.notes || null,
      },
    });

    if (updated.count !== 1) {
      throw new ClientError(
        "CONFLICT",
        "Client information changed. Refresh and retry."
      );
    }

    await db.auditLog.create({
      data: {
        workspaceId: scope.workspaceId,
        actorUserId: scope.userId,
        action: "CLIENT_UPDATED",
        entityType: "Client",
        entityId: client.id,
      },
    });

    const result = await db.client.findFirstOrThrow({
      where: {
        id: client.id,
        workspaceId: scope.workspaceId,
      },
      select: clientSelect,
    });

    return serializeClient(result);
  });
}

export async function changeClientStatus(
  rawScope: unknown,
  rawInput: unknown
) {
  const input =
    changeClientStatusSchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireClientAccess(
      db,
      rawScope,
      "clients:write"
    );

    const client = await requireClient(
      db,
      scope.workspaceId,
      input.clientId
    );

    if (
      client.updatedAt.toISOString() !==
      new Date(input.expectedUpdatedAt).toISOString()
    ) {
      throw new ClientError(
        "CONFLICT",
        "Client information changed. Refresh and retry."
      );
    }

    if (client.status === input.status) {
      return {
        id: client.id,
        status: client.status,
        changed: false,
      };
    }

    const updated = await db.client.updateMany({
      where: {
        id: client.id,
        workspaceId: scope.workspaceId,
        updatedAt: client.updatedAt,
      },
      data: {
        status: input.status,
      },
    });

    if (updated.count !== 1) {
      throw new ClientError(
        "CONFLICT",
        "Client status changed. Refresh and retry."
      );
    }

    await db.auditLog.create({
      data: {
        workspaceId: scope.workspaceId,
        actorUserId: scope.userId,
        action: "CLIENT_STATUS_CHANGED",
        entityType: "Client",
        entityId: client.id,
        metadata: {
          previousStatus: client.status,
          newStatus: input.status,
        },
      },
    });

    return {
      id: client.id,
      status: input.status,
      changed: true,
    };
  });
}