import type { AdminModuleId } from "./admin";

export type NotificationKind =
  | "INQUIRY"
  | "MESSAGE"
  | "BOOKING"
  | "PROJECT"
  | "SYSTEM";

export interface WorkspaceNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  description: string;
  destination: AdminModuleId;
  createdAt: string;
  readAt: string | null;
}

export interface NotificationSnapshot {
  available: boolean;
  unreadCount: number | null;
  items: readonly WorkspaceNotification[];
  lastSyncedAt: string | null;
}