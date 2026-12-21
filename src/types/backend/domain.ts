export type BusinessMode =
  | "personal"
  | "agency";

export type UserRole =
  | "OWNER"
  | "ADMIN"
  | "MANAGER"
  | "EDITOR"
  | "SUPPORT"
  | "ANALYST";

export type ClientStatus =
  | "LEAD"
  | "ACTIVE"
  | "INACTIVE"
  | "ARCHIVED";

export type ConversationStatus =
  | "OPEN"
  | "PENDING"
  | "RESOLVED"
  | "ARCHIVED";

export type ProjectStatus =
  | "PROPOSED"
  | "APPROVED"
  | "IN_PROGRESS"
  | "ON_HOLD"
  | "COMPLETED"
  | "CANCELLED";

export type BookingStatus =
  | "REQUESTED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

export type PublicationStatus =
  | "DRAFT"
  | "PUBLISHED"
  | "ARCHIVED";

export type AnalyticsSource =
  | "FIRST_PARTY"
  | "GOOGLE_ANALYTICS"
  | "SEARCH_CONSOLE";

export type DataFreshness =
  | "LIVE"
  | "RECENT"
  | "DELAYED"
  | "STALE"
  | "UNAVAILABLE";