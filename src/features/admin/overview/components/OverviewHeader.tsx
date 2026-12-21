"use client";

import { Clock3 } from "lucide-react";

import { usePakistanClock } from "../hooks/usePakistanClock";
import styles from "../overview.module.css";

export function OverviewHeader() {
  const clock = usePakistanClock();

  return (
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>
          BUSINESS COMMAND CENTER
        </p>

        <h1>
          Welcome back, <span>Yousaf.</span>
        </h1>

        <p className={styles.description}>
          Your entire digital business, in one workspace.
        </p>
      </div>

      <div className={styles.clock}>
        <Clock3 size={19} />

        <div>
          <strong>{clock.time}</strong>
          <small>{clock.date}</small>
          <small>{clock.timezone}</small>
        </div>
      </div>
    </header>
  );
}