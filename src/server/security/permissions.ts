import type { UserRole } from "@/types/backend/domain";

export type Permission =
  | "dashboard:read"
  | "clients:read"
  | "clients:write"
  | "inbox:read"
  | "inbox:write"
  | "projects:read"
  | "projects:write"
  | "bookings:read"
  | "bookings:write"
  | "pricing:read"
  | "pricing:write"
  | "content:read"
  | "content:write"
  | "content:publish"
  | "media:write"
  | "analytics:read"
  | "analytics:export"
  | "settings:write"
  | "users:manage"
  | "audit:read";

const rolePermissions: Record<
  UserRole,
  readonly Permission[] | "*"
> = {
  OWNER: "*",

  ADMIN: [
    "dashboard:read",
    "clients:read",
    "clients:write",
    "inbox:read",
    "inbox:write",
    "projects:read",
    "projects:write",
    "bookings:read",
    "bookings:write",
    "pricing:read",
    "pricing:write",
    "content:read",
    "content:write",
    "content:publish",
    "media:write",
    "analytics:read",
    "analytics:export",
    "audit:read",
  ],

  MANAGER: [
    "dashboard:read",
    "clients:read",
    "clients:write",
    "inbox:read",
    "inbox:write",
    "projects:read",
    "projects:write",
    "bookings:read",
    "bookings:write",
    "pricing:read",
    "analytics:read",
  ],

  EDITOR: [
    "dashboard:read",
    "content:read",
    "content:write",
    "media:write",
  ],

  SUPPORT: [
    "dashboard:read",
    "clients:read",
    "inbox:read",
    "inbox:write",
    "bookings:read",
  ],

  ANALYST: [
    "dashboard:read",
    "analytics:read",
    "analytics:export",
  ],
};

export function hasPermission(
  role: UserRole,
  permission: Permission
): boolean {
  const permissions = rolePermissions[role];

  return permissions === "*" ||
    Boolean(permissions?.includes(permission));
}