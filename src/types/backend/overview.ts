import type { AdminModuleId } from "./admin";

export type OverviewPeriod =
  | "today"
  | "7d"
  | "30d"
  | "90d";

export type OverviewMetricId =
  | "impressions"
  | "clicks"
  | "visitors"
  | "conversion"
  | "projects"
  | "messages"
  | "clients"
  | "bookings";

export type OverviewDataStatus =
  | "available"
  | "delayed"
  | "unavailable";

export interface OverviewMetric {
  id: OverviewMetricId;
  label: string;
  value: number | null;
  format: "number" | "percentage";
  source: string;
  status: OverviewDataStatus;
  destination: AdminModuleId;
  lastSyncedAt: string | null;
  comparisonPercent: number | null;
}

export interface OverviewTrendPoint {
  date: string;
  impressions: number | null;
  clicks: number | null;
}

export interface OverviewTrafficSource {
  label: string;
  visits: number;
}

export interface OverviewActivity {
  id: string;
  title: string;
  description: string;
  occurredAt: string;
  destination: AdminModuleId;
}

export interface OverviewSnapshot {
  period: OverviewPeriod;
  status: OverviewDataStatus;
  metrics: readonly OverviewMetric[];
  searchTrend: readonly OverviewTrendPoint[];
  trafficSources: readonly OverviewTrafficSource[];
  activities: readonly OverviewActivity[];
  lastSyncedAt: string | null;
}