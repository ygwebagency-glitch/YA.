"use client";

import {
  useId,
  useState,
} from "react";

import { Plus } from "lucide-react";

import type {
  ServiceQuestion,
} from "@/types/service-detail";

import styles from "../service-detail.module.css";

export default function ServiceFAQ({
  items,
}: {
  items: readonly ServiceQuestion[];
}) {
  const [active, setActive] =
    useState<number | null>(0);

  const prefix = useId();

  return (
    <div className={styles.faq}>
      {items.map((item, index) => {
        const expanded = active === index;

        const buttonId =
          `${prefix}-question-${index}`;

        const panelId =
          `${prefix}-answer-${index}`;

        return (
          <article
            key={item.question}
            className={styles.faqItem}
            data-expanded={expanded}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={expanded}
                aria-controls={panelId}
                className={styles.faqButton}
                onClick={() =>
                  setActive(current =>
                    current === index
                      ? null
                      : index
                  )
                }
              >
                <span>{item.question}</span>

                <Plus
                  size={20}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!expanded}
              className={styles.faqPanel}
            >
              <div className={styles.faqInner}>
                <p>{item.answer}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}