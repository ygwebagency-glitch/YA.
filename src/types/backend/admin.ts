export type AdminModuleId =
  | "overview"
  | "inbox"
  | "clients"
  | "projects"
  | "bookings"
  | "pricing"
  | "content"
  | "blog"
  | "media"
  | "analytics"
  | "settings";

export interface AdminNavigationItem {
  id: AdminModuleId;
  label: string;
  description: string;
  group: "workspace" | "management";
}