import type {
  InboxConversation,
  InboxFilter,
} from "@/types/backend/inbox";

export function filterConversations(
  conversations: readonly InboxConversation[],
  query: string,
  filter: InboxFilter
): InboxConversation[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return conversations
    .filter(conversation => {
      if (
        filter === "unread" &&
        conversation.unreadCount === 0
      ) {
        return false;
      }

      if (
        filter !== "all" &&
        filter !== "unread" &&
        conversation.status.toLowerCase() !== filter
      ) {
        return false;
      }

      const text = [
        conversation.client.name,
        conversation.client.email,
        conversation.client.company ?? "",
        conversation.subject,
        conversation.lastMessage ?? "",
      ].join(" ").toLowerCase();

      return tokens.every(token =>
        text.includes(token)
      );
    })
    .sort(
      (a, b) =>
        Date.parse(b.lastMessageAt) -
        Date.parse(a.lastMessageAt)
    );
}

export function formatInboxTime(value: string) {
  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "Unknown time";
  }

  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function getClientInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join("") || "?";
}