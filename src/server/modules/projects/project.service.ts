import "server-only";

import { getDatabase } from "@/server/database/client";

import {
  projectQuerySchema,
  createProjectSchema,
  updateProjectSchema,
  projectProgressSchema,
  projectTransitionSchema,
  projectIdSchema,
} from "./project.validation";

import {
  requireProjectAccess,
  ProjectError,
} from "./project.access";

import {
  projectSelect,
  serializeProject,
  requireProject,
  verifyProjectClient,
  listProjects,
} from "./project.repository";

import {
  canTransitionProject,
  canEditProjectProgress,
} from "./project.policy";

function verifyVersion(
  updatedAt: Date,
  expectedUpdatedAt: string
) {
  if (
    updatedAt.toISOString() !==
    new Date(expectedUpdatedAt).toISOString()
  ) {
    throw new ProjectError(
      "CONFLICT",
      "Project information changed. Refresh and retry."
    );
  }
}

function verifyDates(
  startsAt: Date | null,
  deadline: Date | null
) {
  if (
    startsAt &&
    deadline &&
    deadline.getTime() < startsAt.getTime()
  ) {
    throw new ProjectError(
      "VALIDATION_ERROR",
      "Deadline cannot be before the start date."
    );
  }
}

function parseDate(
  value: string | null | undefined
): Date | null {
  return value ? new Date(value) : null;
}

/*
 * rawScope must come from a verified
 * authenticated server session.
 */

export async function readProjects(
  rawScope: unknown,
  rawQuery: unknown = {}
) {
  const input = projectQuerySchema.parse(rawQuery);

  return getDatabase().$transaction(async db => {
    const scope = await requireProjectAccess(
      db,
      rawScope,
      "projects:read"
    );

    return listProjects(
      db,
      scope.workspaceId,
      input
    );
  });
}

export async function readProject(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = projectIdSchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireProjectAccess(
      db,
      rawScope,
      "projects:read"
    );

    const project = await db.project.findFirst({
      where: {
        id: input.projectId,
        workspaceId: scope.workspaceId,
      },
      select: projectSelect,
    });

    if (!project) {
      throw new ProjectError(
        "NOT_FOUND",
        "Project was not found."
      );
    }

    return serializeProject(project);
  });
}

export async function createProject(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = createProjectSchema.parse(rawInput);

  const startsAt = parseDate(input.startsAt);
  const deadline = parseDate(input.deadline);

  verifyDates(startsAt, deadline);

  return getDatabase().$transaction(async db => {
    const scope = await requireProjectAccess(
      db,
      rawScope,
      "projects:write"
    );

    if (input.clientId) {
      await verifyProjectClient(
        db,
        scope.workspaceId,
        input.clientId
      );
    }

    const project = await db.project.create({
      data: {
        workspaceId: scope.workspaceId,
        clientId: input.clientId ?? null,
        title: input.title,
        description: input.description || null,
        status: "PROPOSED",
        progress: 0,
        budget: input.budget ?? null,
        currency: input.currency,
        startsAt,
        deadline,
      },
      select: projectSelect,
    });

    await db.auditLog.create({
      data: {
        workspaceId: scope.workspaceId,
        actorUserId: scope.userId,
        action: "PROJECT_CREATED",
        entityType: "Project",
        entityId: project.id,
      },
    });

    return serializeProject(project);
  });
}

export async function updateProject(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = updateProjectSchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireProjectAccess(
      db,
      rawScope,
      "projects:write"
    );

    const project = await requireProject(
      db,
      scope.workspaceId,
      input.projectId
    );

    verifyVersion(
      project.updatedAt,
      input.expectedUpdatedAt
    );

    if (
      project.status === "COMPLETED" ||
      project.status === "CANCELLED"
    ) {
      throw new ProjectError(
        "CONFLICT",
        "Closed projects cannot be edited."
      );
    }

    if (input.clientId) {
      await verifyProjectClient(
        db,
        scope.workspaceId,
        input.clientId
      );
    }

    const startsAt =
      input.startsAt === undefined
        ? project.startsAt
        : parseDate(input.startsAt);

    const deadline =
      input.deadline === undefined
        ? project.deadline
        : parseDate(input.deadline);

    verifyDates(startsAt, deadline);

    const updated = await db.project.updateMany({
      where: {
        id: project.id,
        workspaceId: scope.workspaceId,
        updatedAt: project.updatedAt,
      },
      data: {
        title: input.title,
        description: input.description,
        clientId: input.clientId,
        budget: input.budget,
        currency: input.currency,
        startsAt,
        deadline,
      },
    });

    if (updated.count !== 1) {
      throw new ProjectError(
        "CONFLICT",
        "Project information changed."
      );
    }

    await db.auditLog.create({
      data: {
        workspaceId: scope.workspaceId,
        actorUserId: scope.userId,
        action: "PROJECT_UPDATED",
        entityType: "Project",
        entityId: project.id,
      },
    });

    const result = await db.project.findFirstOrThrow({
      where: {
        id: project.id,
        workspaceId: scope.workspaceId,
      },
      select: projectSelect,
    });

    return serializeProject(result);
  });
}

export async function updateProjectProgress(
  rawScope: unknown,
  rawInput: unknown
) {
  const input = projectProgressSchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireProjectAccess(
      db,
      rawScope,
      "projects:write"
    );

    const project = await requireProject(
      db,
      scope.workspaceId,
      input.projectId
    );

    verifyVersion(
      project.updatedAt,
      input.expectedUpdatedAt
    );

    if (!canEditProjectProgress(project.status)) {
      throw new ProjectError(
        "CONFLICT",
        "Only active projects support progress updates."
      );
    }

    const updated = await db.project.updateMany({
      where: {
        id: project.id,
        workspaceId: scope.workspaceId,
        updatedAt: project.updatedAt,
        status: "IN_PROGRESS",
      },
      data: {
        progress: input.progress,
      },
    });

    if (updated.count !== 1) {
      throw new ProjectError(
        "CONFLICT",
        "Project information changed."
      );
    }

    await db.auditLog.create({
      data: {
        workspaceId: scope.workspaceId,
        actorUserId: scope.userId,
        action: "PROJECT_PROGRESS_UPDATED",
        entityType: "Project",
        entityId: project.id,
        metadata: {
          previousProgress: project.progress,
          newProgress: input.progress,
        },
      },
    });

    return {
      id: project.id,
      progress: input.progress,
    };
  });
}

export async function changeProjectStatus(
  rawScope: unknown,
  rawInput: unknown
) {
  const input =
    projectTransitionSchema.parse(rawInput);

  return getDatabase().$transaction(async db => {
    const scope = await requireProjectAccess(
      db,
      rawScope,
      "projects:write"
    );

    const project = await requireProject(
      db,
      scope.workspaceId,
      input.projectId
    );

    verifyVersion(
      project.updatedAt,
      input.expectedUpdatedAt
    );

    if (!canTransitionProject(
      project.status,
      input.status
    )) {
      throw new ProjectError(
        "CONFLICT",
        "This project status transition is not allowed."
      );
    }

    if (project.status === input.status) {
      return {
        id: project.id,
        status: project.status,
        changed: false,
      };
    }

    const completed =
      input.status === "COMPLETED";

    const updated = await db.project.updateMany({
      where: {
        id: project.id,
        workspaceId: scope.workspaceId,
        updatedAt: project.updatedAt,
        status: project.status,
      },
      data: {
        status: input.status,
        progress: completed
          ? 100
          : project.progress,
        completedAt: completed
          ? new Date()
          : null,
      },
    });

    if (updated.count !== 1) {
      throw new ProjectError(
        "CONFLICT",
        "Project status changed. Refresh and retry."
      );
    }

    await db.auditLog.create({
      data: {
        workspaceId: scope.workspaceId,
        actorUserId: scope.userId,
        action: "PROJECT_STATUS_CHANGED",
        entityType: "Project",
        entityId: project.id,
        metadata: {
          previousStatus: project.status,
          newStatus: input.status,
        },
      },
    });

    return {
      id: project.id,
      status: input.status,
      changed: true,
    };
  });
}