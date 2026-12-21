"use client";

import { useId, useState } from "react";
import type { KeyboardEvent } from "react";

import {
  Search,
  ClipboardList,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  CheckCircle2,
} from "lucide-react";

import type {
  ProcessStep,
  ProcessIconName,
} from "@/types/process";

import styles from "../compact-process.module.css";

const icons = {
  discovery: Search,
  strategy: ClipboardList,
  design: PenTool,
  development: Code2,
  testing: ShieldCheck,
  launch: Rocket,
};

const labels: Record<ProcessIconName, string> = {
  discovery: "Discovery",
  strategy: "Strategy",
  design: "Design",
  development: "Development",
  testing: "Testing",
  launch: "Launch",
};

interface ProcessJourneyProps {
  steps: ProcessStep[];
}

export default function ProcessJourney({
  steps,
}: ProcessJourneyProps) {
  const [selected, setSelected] = useState(0);
  const id = useId();

  const activeIndex = Math.min(
    selected,
    Math.max(0, steps.length - 1)
  );

  if (!steps.length) {
    return null;
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let next = index;

    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % steps.length;
        break;

      case "ArrowLeft":
        next = (index - 1 + steps.length) % steps.length;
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

    setSelected(next);

    document
      .getElementById(`${id}-tab-${next}`)
      ?.focus();
  }

  return (
    <div
      className={styles.journey}
      data-process-reveal
    >
      <div
        className={styles.steps}
        role="tablist"
        aria-label="Development stages"
      >
        {steps.map((step, index) => {
          const Icon = icons[step.icon];
          const active = index === activeIndex;

          return (
            <button
              key={step.id}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={active ? 0 : -1}
              data-active={active}
              className={styles.step}
              onClick={() => setSelected(index)}
              onKeyDown={(event) =>
                handleKeyDown(event, index)
              }
            >
              <span className={styles.stepTop}>
                <Icon
                  size={20}
                  aria-hidden="true"
                />

                <span className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>

              <span className={styles.stepLabel}>
                {labels[step.icon]}
              </span>
            </button>
          );
        })}
      </div>

      <div
        className={styles.progress}
        aria-hidden="true"
      >
        <span
          style={{
            width: `${((activeIndex + 1) / steps.length) * 100}%`,
          }}
        />
      </div>

      <div className={styles.panels}>
        {steps.map((step, index) => {
          const active = index === activeIndex;

          return (
            <div
              key={step.id}
              id={`${id}-panel-${index}`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${index}`}
              aria-hidden={!active}
              tabIndex={active ? 0 : -1}
              data-active={active}
              className={styles.panel}
            >
              <div className={styles.panelContent}>
                <p className={styles.panelNumber}>
                  STEP {String(index + 1).padStart(2, "0")}
                  {" / "}
                  {String(steps.length).padStart(2, "0")}
                </p>

                <h3>{step.title}</h3>

                <p className={styles.description}>
                  {step.description}
                </p>
              </div>

              <div className={styles.deliverable}>
                <CheckCircle2
                  size={22}
                  aria-hidden="true"
                />

                <div>
                  <span>KEY DELIVERABLE</span>
                  <p>{step.deliverable}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}