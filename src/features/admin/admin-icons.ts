import {
  LayoutDashboard,
  Inbox,
  Users,
  Briefcase,
  CalendarDays,
  Wallet,
  FileText,
  Newspaper,
  Images,
  ChartNoAxesCombined,
  Settings,
  type LucideIcon,
} from "lucide-react";

import type {
  AdminModuleId,
} from "@/types/backend/admin";

export const adminIcons:
  Record<AdminModuleId, LucideIcon> = {
  overview: LayoutDashboard,
  inbox: Inbox,
  clients: Users,
  projects: Briefcase,
  bookings: CalendarDays,
  pricing: Wallet,
  content: FileText,
  blog: Newspaper,
  media: Images,
  analytics: ChartNoAxesCombined,
  settings: Settings,
};