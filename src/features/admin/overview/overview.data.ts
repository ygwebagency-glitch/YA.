import type {
  OverviewMetric,
  OverviewPeriod,
  OverviewSnapshot,
} from "@/types/backend/overview";

const definitions: readonly Omit<
  OverviewMetric,
  "value" | "status" |
  "lastSyncedAt" | "comparisonPercent"
>[] = [
  {
    id: "impressions",
    label: "Search impressions",
    format: "number",
    source: "Google Search Console",
    destination: "analytics",
  },
  {
    id: "clicks",
    label: "Search clicks",
    format: "number",
    source: "Google Search Console",
    destination: "analytics",
  },
  {
    id: "visitors",
    label: "Live visitors",
    format: "number",
    source: "First-party analytics",
    destination: "analytics",
  },
  {
    id: "conversion",
    label: "Conversion rate",
    format: "percentage",
    source: "Website analytics",
    destination: "analytics",
  },
  {
    id: "projects",
    label: "Active projects",
    format: "number",
    source: "Project management",
    destination: "projects",
  },
  {
    id: "messages",
    label: "Unread messages",
    format: "number",
    source: "Client inbox",
    destination: "inbox",
  },
  {
    id: "clients",
    label: "Total clients",
    format: "number",
    source: "Client management",
    destination: "clients",
  },
  {
    id: "bookings",
    label: "Pending bookings",
    format: "number",
    source: "Booking management",
    destination: "bookings",
  },
];

export const overviewPeriods: readonly {
  id: OverviewPeriod;
  label: string;
}[] = [
  { id: "today", label: "Today" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
  { id: "90d", label: "Last 90 days" },
];

export function getUnavailableOverview(
  period: OverviewPeriod
): OverviewSnapshot {
  return {
    period,
    status: "unavailable",
    metrics: definitions.map(item => ({
      ...item,
      value: null,
      status: "unavailable",
      lastSyncedAt: null,
      comparisonPercent: null,
    })),
    searchTrend: [],
    trafficSources: [],
    activities: [],
    lastSyncedAt: null,
  };
}