import type {
  NotificationSnapshot,
} from "@/types/backend/notifications";

export function getUnavailableNotifications():
  NotificationSnapshot {
  return {
    available: false,
    unreadCount: null,
    items: [],
    lastSyncedAt: null,
  };
}