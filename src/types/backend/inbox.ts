export type InboxConversationStatus =
  | "OPEN"
  | "PENDING"
  | "RESOLVED"
  | "ARCHIVED";

export type InboxFilter =
  | "all"
  | "unread"
  | "open"
  | "pending"
  | "resolved"
  | "archived";

export type InboxMessageDirection =
  | "INBOUND"
  | "OUTBOUND"
  | "INTERNAL";

export type InboxDeliveryStatus =
  | "PENDING"
  | "SENT"
  | "DELIVERED"
  | "FAILED";

export interface InboxClient {
  id: string;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
}

export interface InboxConversation {
  id: string;
  client: InboxClient;
  subject: string;
  status: InboxConversationStatus;
  lastMessage: string | null;
  lastMessageAt: string;
  unreadCount: number;
}

export interface InboxMessage {
  id: string;
  conversationId: string;
  direction: InboxMessageDirection;
  deliveryStatus: InboxDeliveryStatus;
  body: string;
  createdAt: string;
  adminReadAt: string | null;
  clientReadAt: string | null;
  deliveredAt: string | null;
}

export interface InboxSnapshot {
  available: boolean;
  conversations: readonly InboxConversation[];
  totalConversations: number | null;
  unreadMessages: number | null;
  resolvedConversations: number | null;
  lastSyncedAt: string | null;
}

export interface InboxReplyInput {
  conversationId: string;
  body: string;
  internal: boolean;
}