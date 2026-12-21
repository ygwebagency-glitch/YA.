import type {
  AnalyticsSource,
  DataFreshness,
} from "./domain";

export type AnalyticsMetric =
  | "search_impressions"
  | "search_clicks"
  | "search_ctr"
  | "average_search_position"
  | "active_visitors"
  | "unique_visitors"
  | "page_views"
  | "cta_clicks"
  | "whatsapp_clicks"
  | "email_clicks"
  | "successful_inquiries"
  | "conversion_rate";

export interface AnalyticsMetricValue {
  metric: AnalyticsMetric;
  value: number | null;
  source: AnalyticsSource;
  freshness: DataFreshness;
  periodStart: string;
  periodEnd: string;
  lastSyncedAt: string | null;
  dataThrough: string | null;
  provisional: boolean;
}

export type WebsiteEventType =
  | "PAGE_VIEW"
  | "CTA_CLICK"
  | "WHATSAPP_CLICK"
  | "EMAIL_CLICK"
  | "SERVICE_VIEW"
  | "PROJECT_VIEW"
  | "ARTICLE_VIEW"
  | "INQUIRY_SUBMITTED"
  | "BOOKING_REQUESTED";

export interface WebsiteEventInput {
  eventId: string;
  type: WebsiteEventType;
  pathname: string;
  targetId?: string;
}

export interface AnalyticsDateRange {
  start: string;
  end: string;
  timezone: string;
}