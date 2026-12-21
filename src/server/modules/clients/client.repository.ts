import "server-only";

import type { Prisma } from "@/generated/prisma/client";

import type {
  ClientRecord,
} from "@/types/backend/clients";

import type {
  ClientQuery,
} from "./client.validation";

import { ClientError } from "./client.access";

export const clientSelect = {
  id: true,
  name: true,
  email: true,
  company: true,
  phone: true,
  website: true,
  country: true,
  status: true,
  createdAt: true,
  updatedAt: true,
  _count: {
    select: {
      conversations: true,
      projects: true,
      bookings: true,
    },
  },
} satisfies Prisma.ClientSelect;

type SelectedClient = Prisma.ClientGetPayload<{
  select: typeof clientSelect;
}>;

export function serializeClient(
  client: SelectedClient
): ClientRecord {
  return {
    id: client.id,
    name: client.name,
    email: client.email,
    company: client.company,
    phone: client.phone,
    website: client.website,
    country: client.country,
    status: client.status,
    createdAt: client.createdAt.toISOString(),
    updatedAt: client.updatedAt.toISOString(),
    conversationCount: client._count.conversations,
    projectCount: client._count.projects,
    bookingCount: client._count.bookings,
  };
}

export async function requireClient(
  db: Prisma.TransactionClient,
  workspaceId: string,
  clientId: string
) {
  const client = await db.client.findFirst({
    where: {
      id: clientId,
      workspaceId,
    },
  });

  if (!client) {
    throw new ClientError(
      "NOT_FOUND",
      "Client was not found."
    );
  }

  return client;
}

export async function listClients(
  db: Prisma.TransactionClient,
  workspaceId: string,
  input: ClientQuery
) {
  const where: Prisma.ClientWhereInput = {
    workspaceId,
  };

  if (input.filter !== "all") {
    where.status = input.filter;
  }

  if (input.query) {
    const search = {
      contains: input.query,
      mode: "insensitive" as const,
    };

    where.OR = [
      { name: search },
      { email: search },
      { company: search },
      { phone: search },
    ];
  }

  const [
    records,
    matchingCount,
    totalClients,
    activeClients,
    leads,
    archivedClients,
  ] = await Promise.all([
    db.client.findMany({
      where,
      select: clientSelect,
      orderBy: [
        { updatedAt: "desc" },
        { id: "desc" },
      ],
      skip: (input.page - 1) * input.limit,
      take: input.limit,
    }),

    db.client.count({ where }),

    db.client.count({
      where: { workspaceId },
    }),

    db.client.count({
      where: {
        workspaceId,
        status: "ACTIVE",
      },
    }),

    db.client.count({
      where: {
        workspaceId,
        status: "LEAD",
      },
    }),

    db.client.count({
      where: {
        workspaceId,
        status: "ARCHIVED",
      },
    }),
  ]);

  return {
    available: true,
    clients: records.map(serializeClient),
    totalClients,
    activeClients,
    leads,
    archivedClients,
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