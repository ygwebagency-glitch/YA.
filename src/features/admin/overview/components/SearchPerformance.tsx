"use client";

import { ChartNoAxesCombined } from "lucide-react";

import type {
  OverviewPeriod,
  OverviewSnapshot,
} from "@/types/backend/overview";

import { overviewPeriods } from "../overview.data";
import styles from "../overview.module.css";

export function SearchPerformance({
  snapshot,
  onPeriodChange,
}: {
  snapshot: OverviewSnapshot;
  onPeriodChange: (period: OverviewPeriod) => void;
}) {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <h2>Search performance</h2>
          <p>Google impressions and search clicks</p>
        </div>

        <select
          className={styles.select}
          aria-label="Search reporting period"
          value={snapshot.period}
          onChange={event =>
            onPeriodChange(
              event.target.value as OverviewPeriod
            )
          }
        >
          {overviewPeriods.map(period => (
            <option key={period.id} value={period.id}>
              {period.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.legend}>
        <span>
          <i className={styles.impressionDot} />
          Impressions
        </span>

        <span>
          <i className={styles.clickDot} />
          Clicks
        </span>
      </div>

      <div className={styles.chart}>
        <svg
          viewBox="0 0 800 240"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={styles.chartGrid}
        >
          {[20, 65, 110, 155, 200].map(y => (
            <line
              key={y}
              x1="0"
              x2="800"
              y1={y}
              y2={y}
              stroke="#35484d"
              strokeDasharray="4 6"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <div className={styles.chartEmpty}>
          <ChartNoAxesCombined size={30} />

          <strong>Analytics unavailable</strong>

          <p>
            Connect Google Search Console to view
            actual impressions and clicks.
          </p>
        </div>
      </div>

      <div className={styles.panelFooter}>
        <span>Source: Google Search Console</span>
        <span>Last sync: Not connected</span>
      </div>
    </section>
  );
}