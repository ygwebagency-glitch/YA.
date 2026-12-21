import type {
  InboxSnapshot,
  InboxFilter,
} from "@/types/backend/inbox";

export const inboxFilters: readonly {
  id: InboxFilter;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "open", label: "Open" },
  { id: "pending", label: "Pending" },
  { id: "resolved", label: "Resolved" },
  { id: "archived", label: "Archived" },
];

export function getUnavailableInbox(): InboxSnapshot {
  return {
    available: false,
    conversations: [],
    totalConversations: null,
    unreadMessages: null,
    resolvedConversations: null,
    lastSyncedAt: null,
  };
}