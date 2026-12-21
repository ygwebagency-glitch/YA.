import { cookies } from "next/headers";

import type {
  AuthenticatedSession,
} from "@/types/backend/auth";

import {
  hasPermission,
  type Permission,
} from "@/server/security/permissions";

import {
  unavailableAuthProvider,
} from "./auth-provider";

import {
  sessionCookieName,
} from "./session-cookie";

export type AccessResult =
  | {
      allowed: true;
      session: AuthenticatedSession;
    }
  | {
      allowed: false;
      reason:
        | "UNAUTHENTICATED"
        | "FORBIDDEN"
        | "SERVICE_UNAVAILABLE";
    };

export async function checkAdminAccess(
  permission: Permission
): Promise<AccessResult> {
  const cookieStore = await cookies();

  const token =
    cookieStore.get(sessionCookieName)?.value;

  if (!token) {
    return {
      allowed: false,
      reason: "UNAUTHENTICATED",
    };
  }

  const state =
    await unavailableAuthProvider.resolveSession(
      token
    );

  if (state.status === "unavailable") {
    return {
      allowed: false,
      reason: "SERVICE_UNAVAILABLE",
    };
  }

  if (state.status !== "authenticated") {
    return {
      allowed: false,
      reason: "UNAUTHENTICATED",
    };
  }

  const expiry = Date.parse(
    state.session.expiresAt
  );

  if (
    !Number.isFinite(expiry) ||
    expiry <= Date.now()
  ) {
    return {
      allowed: false,
      reason: "UNAUTHENTICATED",
    };
  }

  if (
    !hasPermission(
      state.session.workspace.role,
      permission
    )
  ) {
    return {
      allowed: false,
      reason: "FORBIDDEN",
    };
  }

  return {
    allowed: true,
    session: state.session,
  };
}