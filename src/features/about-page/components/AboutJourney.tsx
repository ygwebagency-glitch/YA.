"use client";

import {
  useId,
  useState,
} from "react";

import { ArrowDownRight } from "lucide-react";

import type {
  AboutJourneyItem,
} from "@/types/about-page";

import styles from "../about-page.module.css";

export default function AboutJourney({
  items,
}: {
  items: readonly AboutJourneyItem[];
}) {
  const [active, setActive] = useState<string | null>(
    items[0]?.id ?? null
  );

  const prefix = useId();

  return (
    <div className={styles.journey}>
      {items.map(item => {
        const expanded = active === item.id;

        const buttonId =
          `${prefix}-${item.id}-button`;

        const panelId =
          `${prefix}-${item.id}-panel`;

        return (
          <article
            key={item.id}
            className={styles.journeyItem}
            data-expanded={expanded}
          >
            <div
              className={styles.journeyNode}
              aria-hidden="true"
            >
              <span />
            </div>

            <div className={styles.journeyCard}>
              <h3 className={styles.journeyHeading}>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  className={styles.journeyButton}
                  onClick={() =>
                    setActive(current =>
                      current === item.id
                        ? null
                        : item.id
                    )
                  }
                >
                  <span>
                    <span className={styles.microLabel}>
                      {item.label}
                    </span>

                    <span className={styles.journeyTitle}>
                      {item.title}
                    </span>
                  </span>

                  <ArrowDownRight
                    size={22}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!expanded}
                className={styles.journeyPanel}
              >
                <div className={styles.journeyInner}>
                  <p>{item.description}</p>

                  <ul className={styles.tags}>
                    {item.focus.map(focus => (
                      <li key={focus}>{focus}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}