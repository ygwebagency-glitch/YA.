import {
  Activity,
  Layers,
  ListChecks,
  Monitor,
  Search,
  ShoppingCart,
  Store,
} from "lucide-react";

import { platformWorkflowPreviews } from "@/content/platform-workflow-previews";
import type { ServiceCategoryId } from "@/types/service-catalog";

import styles from "./platform-workflow-rows.module.css";

const icons = {
  research: Search,
  listing: ListChecks,
  store: Store,
  monitoring: Activity,
  structure: Layers,
  responsive: Monitor,
  product: ShoppingCart,
  performance: Activity,
} as const;

export default function PlatformWorkflowRows({
  platform,
}: {
  platform: ServiceCategoryId;
}) {
  const steps = platformWorkflowPreviews[platform];

  return (
    <div
      className={styles.rows}
      role="group"
      aria-label={`Illustrative ${platform === "ebay" ? "eBay marketplace" : "Shopify storefront"} workflow`}
    >
      {steps.map(step => {
        const Icon = icons[step.icon];

        return (
          <div
            className={styles.row}
            key={step.number}
            data-workflow-step={step.number}
          >
            <span className={styles.icon} aria-hidden="true">
              <Icon size={17} strokeWidth={1.7} />
            </span>
            <span className={styles.copy}>
              <strong>{step.title}</strong>
              <span>{step.description}</span>
            </span>
            <span className={styles.number} aria-hidden="true">
              {step.number}
            </span>
          </div>
        );
      })}
    </div>
  );
}
