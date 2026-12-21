import "server-only";

import type { Prisma } from "@/generated/prisma/client";

import type {
  ProjectRecord,
} from "@/types/backend/projects";

import type {
  ProjectQuery,
} from "./project.validation";

import { ProjectError } from "./project.access";

export const projectSelect = {
  id: true,
  title: true,
  description: true,
  status: true,
  progress: true,
  budget: true,
  currency: true,
  startsAt: true,
  deadline: true,
  completedAt: true,
  createdAt: true,
  updatedAt: true,
  client: {
    select: {
      id: true,
      name: true,
      email: true,
    },
  },
} satisfies Prisma.ProjectSelect;

type SelectedProject = Prisma.ProjectGetPayload<{
  select: typeof projectSelect;
}>;

export function serializeProject(
  project: SelectedProject
): ProjectRecord {
  return {
    id: project.id,
    title: project.title,
    description: project.description,
    status: project.status,
    progress: project.progress,
    budget: project.budget?.toFixed(2) ?? null,
    currency: project.currency,
    startsAt: project.startsAt?.toISOString() ?? null,
    deadline: project.deadline?.toISOString() ?? null,
    completedAt:
      project.completedAt?.toISOString() ?? null,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
    client: project.client,
  };
}

export async function requireProject(
  db: Prisma.TransactionClient,
  workspaceId: string,
  projectId: string
) {
  const project = await db.project.findFirst({
    where: {
      id: projectId,
      workspaceId,
    },
  });

  if (!project) {
    throw new ProjectError(
      "NOT_FOUND",
      "Project was not found."
    );
  }

  return project;
}

export async function verifyProjectClient(
  db: Prisma.TransactionClient,
  workspaceId: string,
  clientId: string
) {
  const client = await db.client.findFirst({
    where: {
      id: clientId,
      workspaceId,
      status: {
        not: "ARCHIVED",
      },
    },
    select: {
      id: true,
    },
  });

  if (!client) {
    throw new ProjectError(
      "NOT_FOUND",
      "An eligible client was not found."
    );
  }
}

export async function listProjects(
  db: Prisma.TransactionClient,
  workspaceId: string,
  input: ProjectQuery
) {
  const now = new Date();

  const where: Prisma.ProjectWhereInput = {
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
      { title: search },
      { client: { name: search } },
      { client: { email: search } },
    ];
  }

  const [
    records,
    matchingCount,
    totalProjects,
    activeProjects,
    completedProjects,
    overdueProjects,
  ] = await Promise.all([
    db.project.findMany({
      where,
      select: projectSelect,
      orderBy: [
        { updatedAt: "desc" },
        { id: "desc" },
      ],
      skip: (input.page - 1) * input.limit,
      take: input.limit,
    }),

    db.project.count({ where }),

    db.project.count({
      where: { workspaceId },
    }),

    db.project.count({
      where: {
        workspaceId,
        status: "IN_PROGRESS",
      },
    }),

    db.project.count({
      where: {
        workspaceId,
        status: "COMPLETED",
      },
    }),

    db.project.count({
      where: {
        workspaceId,
        deadline: { lt: now },
        status: {
          in: [
            "APPROVED",
            "IN_PROGRESS",
            "ON_HOLD",
          ],
        },
      },
    }),
  ]);

  return {
    available: true,
    projects: records.map(serializeProject),
    totalProjects,
    activeProjects,
    completedProjects,
    overdueProjects,
    lastSyncedAt: now.toISOString(),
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