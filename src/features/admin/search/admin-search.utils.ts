import { adminNavigation } from "@/config/admin-navigation";

import type {
  AdminModuleId,
  AdminNavigationItem,
} from "@/types/backend/admin";

const keywords: Record<AdminModuleId, string> = {
  overview: "home dashboard summary metrics business",
  inbox: "messages chat conversation inquiry reply",
  clients: "customers leads contacts relationships",
  projects: "work portfolio milestones progress",
  bookings: "appointments consultation schedule calendar",
  pricing: "services packages rates prices cost",
  content: "website pages cms text homepage",
  blog: "articles posts publishing writing",
  media: "images files assets uploads photos",
  analytics: "seo geo aeo traffic visitors clicks impressions",
  settings: "account preferences security configuration",
};

export function searchAdminModules(
  query: string
): readonly AdminNavigationItem[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (!tokens.length) {
    return adminNavigation;
  }

  return adminNavigation.filter(item => {
    const text = [
      item.label,
      item.description,
      item.id,
      keywords[item.id],
    ].join(" ").toLowerCase();

    return tokens.every(token =>
      text.includes(token)
    );
  });
}