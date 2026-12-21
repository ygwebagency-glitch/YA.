"use client";

import {
  Eye,
  MousePointerClick,
  Activity,
  ChartNoAxesCombined,
  Briefcase,
  Inbox,
  Users,
  CalendarDays,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

import type {
  OverviewMetric,
  OverviewMetricId,
} from "@/types/backend/overview";

import type {
  AdminModuleId,
} from "@/types/backend/admin";

import styles from "../overview.module.css";

const icons: Record<OverviewMetricId, LucideIcon> = {
  impressions: Eye,
  clicks: MousePointerClick,
  visitors: Activity,
  conversion: ChartNoAxesCombined,
  projects: Briefcase,
  messages: Inbox,
  clients: Users,
  bookings: CalendarDays,
};

function formatValue(metric: OverviewMetric) {
  if (
    metric.value === null ||
    !Number.isFinite(metric.value)
  ) {
    return "\u2014";
  }

  if (metric.format === "percentage") {
    return `${metric.value.toFixed(2)}%`;
  }

  return new Intl.NumberFormat("en-US")
    .format(metric.value);
}

export function MetricCard({
  metric,
  onNavigate,
}: {
  metric: OverviewMetric;
  onNavigate: (id: AdminModuleId) => void;
}) {
  const Icon = icons[metric.id];

  return (
    <button
      type="button"
      className={styles.metricCard}
      onClick={() => onNavigate(metric.destination)}
      aria-label={`Open ${metric.label} module`}
    >
      <div className={styles.metricTop}>
        <span className={styles.metricIcon}>
          <Icon size={21} strokeWidth={1.7} />
        </span>

        <ArrowUpRight
          size={17}
          className={styles.metricArrow}
        />
      </div>

      <span className={styles.metricLabel}>
        {metric.label}
      </span>

      <strong className={styles.metricValue}>
        {formatValue(metric)}
      </strong>

      <span className={styles.metricSource}>
        {metric.source}
      </span>

      <span className={styles.metricStatus}>
        <span />
        {metric.status === "unavailable"
          ? "Not connected"
          : metric.status === "delayed"
            ? "Delayed data"
            : "Data available"}
      </span>
    </button>
  );
}