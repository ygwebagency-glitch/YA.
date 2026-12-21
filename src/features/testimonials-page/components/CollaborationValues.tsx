import {
  MessageCircle,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

import {
  collaborationValues,
} from "@/content/testimonials-page";

import styles from "../testimonials-page.module.css";

const icons = {
  communication: MessageCircle,
  transparency: ShieldCheck,
  collaboration: HeartHandshake,
};

export default function CollaborationValues() {
  return (
    <div className={styles.valuesGrid}>
      {collaborationValues.map(item => {
        const Icon = icons[item.id];

        return (
          <article
            key={item.id}
            className={styles.valueCard}
            data-internal-reveal
          >
            <span className={styles.valueIcon}>
              <Icon
                size={28}
                strokeWidth={1.4}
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