"use client";

import { useId, useState } from "react";
import type { FAQItem } from "@/types/faq";

import styles from "../faq.module.css";

interface Props {
  items: FAQItem[];
}

export default function FAQAccordion({
  items,
}: Props) {
  const id = useId();

  const [active, setActive] = useState<string | null>(
    items[0]?.id ?? null
  );

  return (
    <div
      className={styles.accordion}
      data-faq-reveal
    >
      {items.map((item, index) => {
        const open = active === item.id;
        const buttonId = `${id}-button-${index}`;
        const panelId = `${id}-panel-${index}`;

        return (
          <article
            key={item.id}
            className={styles.item}
            data-open={open}
          >
            <h3 className={styles.question}>
              <button
                id={buttonId}
                type="button"
                className={styles.trigger}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() =>
                  setActive(open ? null : item.id)
                }
              >
                <span
                  className={styles.number}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className={styles.questionText}>
                  {item.question}
                </span>

                <span
                  className={styles.icon}
                  aria-hidden="true"
                >
                  <span />
                  <span />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              className={styles.panel}
            >
              <div className={styles.panelInner}>
                <p className={styles.answer}>
                  {item.answer}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}