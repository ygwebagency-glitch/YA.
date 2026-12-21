"use client";

import { useMemo, useState } from "react";
import { Database, CircleAlert } from "lucide-react";

import type {
  AdminModuleId,
} from "@/types/backend/admin";

import type {
  OverviewPeriod,
} from "@/types/backend/overview";

import {
  getUnavailableOverview,
} from "./overview.data";

import { OverviewHeader } from "./components/OverviewHeader";
import { MetricCard } from "./components/MetricCard";
import { SearchPerformance } from "./components/SearchPerformance";
import { TrafficSources } from "./components/TrafficSources";
import { RecentActivity } from "./components/RecentActivity";
import { QuickActions } from "./components/QuickActions";

import styles from "./overview.module.css";

export function AdminOverview({
  onNavigate,
}: {
  onNavigate: (id: AdminModuleId) => void;
}) {
  const [period, setPeriod] =
    useState<OverviewPeriod>("7d");

  const snapshot = useMemo(
    () => getUnavailableOverview(period),
    [period]
  );

  return (
    <div className={styles.overview}>
      <OverviewHeader />

      <div className={styles.connectionBanner}>
        <span className={styles.connectionIcon}>
          <Database size={22} />
        </span>

        <div>
          <strong>Workspace setup in progress</strong>

          <p>
            Database and analytics connections are
            pending. Metrics are intentionally
            unavailable until real data is connected.
          </p>
        </div>

        <span className={styles.connectionLabel}>
          <CircleAlert size={14} />
          Setup pending
        </span>
      </div>

      <section
        className={styles.metrics}
        aria-label="Business overview metrics"
      >
        {snapshot.metrics.map(metric => (
          <MetricCard
            key={metric.id}
            metric={metric}
            onNavigate={onNavigate}
          />
        ))}
      </section>

      <SearchPerformance
        snapshot={snapshot}
        onPeriodChange={setPeriod}
      />

      <div className={styles.secondaryGrid}>
        <TrafficSources />

        <RecentActivity
          onNavigate={onNavigate}
        />
      </div>

      <QuickActions onNavigate={onNavigate} />

      <footer className={styles.footer}>
        <span>YA. Studio / Business intelligence</span>
        <span>Pakistan Standard Time</span>
      </footer>
    </div>
  );
}