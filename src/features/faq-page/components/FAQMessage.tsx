"use client";

import {
  useId,
} from "react";

import {
  Plus,
  Minus,
} from "lucide-react";

import type {
  FAQItem,
} from "@/types/faq";

import {
  getFAQCategoryLabel,
} from "@/content/faq-page";

import styles from "../faq-page.module.css";

export default function FAQMessage({
  item,
  open,
  onToggle,
}: {
  item: FAQItem;
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();

  const questionId = `${id}-question`;
  const answerId = `${id}-answer`;

  return (
    <article
      className={styles.message}
      data-open={open}
    >
      <div className={styles.questionRow}>
        <div className={styles.questionGroup}>
          <span className={styles.categoryLabel}>
            {getFAQCategoryLabel(item.category)}
          </span>

          <h3 className={styles.questionHeading}>
            <button
              id={questionId}
              type="button"
              className={styles.question}
              aria-expanded={open}
              aria-controls={answerId}
              onClick={onToggle}
            >
              <span>{item.question}</span>

              <span
                className={styles.questionIcon}
                aria-hidden="true"
              >
                {open ? (
                  <Minus size={19} />
                ) : (
                  <Plus size={19} />
                )}
              </span>
            </button>
          </h3>
        </div>
      </div>

      <div
        id={answerId}
        role="region"
        aria-labelledby={questionId}
        aria-hidden={!open}
        className={styles.answerPanel}
        data-expanded={open}
      >
        <div className={styles.answerClip}>
          <div className={styles.answerRow}>
            <span
              className={styles.avatar}
              aria-hidden="true"
            >
              YA<span>.</span>
            </span>

            <div className={styles.answerBubble}>
              <div className={styles.answerIdentity}>
                <span>YOUSAF ABBAS</span>
                <span>FAQ ANSWER</span>
              </div>

              <span
                className={styles.typing}
                aria-hidden="true"
              >
                <i />
                <i />
                <i />
              </span>

              <p className={styles.answerText}>
                {item.answer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}