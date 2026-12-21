import type {
  AdminNavigationItem,
} from "@/types/backend/admin";

export const adminNavigation:
  readonly AdminNavigationItem[] = [
  {
    id: "overview",
    label: "Overview",
    description: "Your business at a glance.",
    group: "workspace",
  },
  {
    id: "inbox",
    label: "Inbox",
    description: "Manage client messages and conversations.",
    group: "workspace",
  },
  {
    id: "clients",
    label: "Clients",
    description: "Manage client profiles and relationships.",
    group: "workspace",
  },
  {
    id: "projects",
    label: "Projects",
    description: "Track projects, milestones and progress.",
    group: "workspace",
  },
  {
    id: "bookings",
    label: "Bookings",
    description: "Manage consultation requests.",
    group: "workspace",
  },
  {
    id: "pricing",
    label: "Services & Pricing",
    description: "Manage services, packages and prices.",
    group: "workspace",
  },
  {
    id: "content",
    label: "Website Content",
    description: "Manage public website content.",
    group: "management",
  },
  {
    id: "blog",
    label: "Blog",
    description: "Create and manage articles.",
    group: "management",
  },
  {
    id: "media",
    label: "Media Library",
    description: "Manage images and uploaded assets.",
    group: "management",
  },
  {
    id: "analytics",
    label: "Analytics",
    description: "Monitor website and search performance.",
    group: "management",
  },
  {
    id: "settings",
    label: "Settings",
    description: "Manage your business configuration.",
    group: "management",
  },
];