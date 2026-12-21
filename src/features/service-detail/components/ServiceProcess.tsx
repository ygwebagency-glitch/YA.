"use client";

import {
  useId,
  useState,
} from "react";

import type {
  KeyboardEvent,
} from "react";

import {
  Search,
  ClipboardList,
  Code2,
  ShieldCheck,
} from "lucide-react";

import type {
  ServiceProcessStep,
} from "@/types/service-detail";

import styles from "../service-detail.module.css";

const icons = [
  Search,
  ClipboardList,
  Code2,
  ShieldCheck,
];

export default function ServiceProcess({
  steps,
}: {
  steps: readonly ServiceProcessStep[];
}) {
  const [active, setActive] = useState(0);

  const prefix = useId();

  if (!steps.length) return null;

  function handleKey(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let next = index;

    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % steps.length;
        break;

      case "ArrowLeft":
        next =
          (index - 1 + steps.length) %
          steps.length;
        break;

      case "Home":
        next = 0;
        break;

      case "End":
        next = steps.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();

    setActive(next);

    document.getElementById(
      `${prefix}-tab-${next}`
    )?.focus();
  }

  return (
    <div className={styles.process}>
      <div
        className={styles.processTabs}
        role="tablist"
        aria-label="Service development process"
      >
        {steps.map((step, index) => {
          const Icon = icons[index % icons.length];

          return (
            <button
              key={step.title}
              type="button"
              role="tab"
              id={`${prefix}-tab-${index}`}
              aria-selected={active === index}
              aria-controls={`${prefix}-panel-${index}`}
              tabIndex={active === index ? 0 : -1}
              data-active={active === index}
              className={styles.processTab}
              onClick={() => setActive(index)}
              onKeyDown={event =>
                handleKey(event, index)
              }
            >
              <Icon
                size={22}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span className={styles.microLabel}>
                0{index + 1}
              </span>

              <strong>{step.title}</strong>
            </button>
          );
        })}
      </div>

      <div
        className={styles.progressTrack}
        aria-hidden="true"
      >
        <span
          style={{
            width:
              `${((active + 1) / steps.length) * 100}%`,
          }}
        />
      </div>

      <div className={styles.processStage}>
        {steps.map((step, index) => (
          <div
            key={step.title}
            role="tabpanel"
            id={`${prefix}-panel-${index}`}
            aria-labelledby={`${prefix}-tab-${index}`}
            aria-hidden={active !== index}
            tabIndex={active === index ? 0 : -1}
            data-active={active === index}
            className={styles.processPanel}
          >
            <span className={styles.processNumber}>
              0{index + 1}
            </span>

            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}