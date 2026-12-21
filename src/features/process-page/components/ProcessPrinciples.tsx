import {
  MessageCircle,
  ClipboardCheck,
  RefreshCw,
} from "lucide-react";

import {
  processPrinciples,
} from "@/content/process-page";

import styles from "../process-page.module.css";

const icons = {
  communication: MessageCircle,
  scope: ClipboardCheck,
  refinement: RefreshCw,
};

export default function ProcessPrinciples() {
  return (
    <div className={styles.principles}>
      {processPrinciples.map(item => {
        const Icon = icons[item.id];

        return (
          <article
            key={item.id}
            className={styles.principleCard}
            data-internal-reveal
          >
            <span className={styles.stageIcon}>
              <Icon
                size={27}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>

            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </article>
        );
      })}
    </div>
  );
}