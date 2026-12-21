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

import styles from "../process-page.module.css";

const icons: Record<
  ProcessIconName,
  typeof Search
> = {
  discovery: Search,
  strategy: ClipboardList,
  design: PenTool,
  development: Code2,
  testing: ShieldCheck,
  launch: Rocket,
};

export default function ProcessStage({
  step,
  index,
  total,
}: {
  step: ProcessStep;
  index: number;
  total: number;
}) {
  const Icon = icons[step.icon];

  const number = String(
    index + 1
  ).padStart(2, "0");

  return (
    <li
      className={styles.stage}
      data-side={
        index % 2 === 0
          ? "left"
          : "right"
      }
    >
      <div
        className={styles.stageNode}
        data-journey-node
        aria-hidden="true"
      >
        <span>{number}</span>
      </div>

      <article className={styles.stageCard}>
        <div className={styles.stageTop}>
          <span className={styles.stageIcon}>
            <Icon
              size={30}
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </span>

          <span className={styles.micro}>
            STAGE {number}
            {" / "}
            {String(total).padStart(2, "0")}
          </span>
        </div>

        <h3>{step.title}</h3>

        <p>{step.description}</p>

        <div className={styles.deliverable}>
          <CheckCircle2
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <div>
            <span>EXPECTED DELIVERABLE</span>

            <p>{step.deliverable}</p>
          </div>
        </div>
      </article>
    </li>
  );
}