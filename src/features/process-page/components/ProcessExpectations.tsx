import {
  Plus,
  Minus,
} from "lucide-react";

import {
  processExpectations,
} from "@/content/process-page";

import styles from "../process-page.module.css";

export default function ProcessExpectations() {
  return (
    <div className={styles.expectations}>
      {processExpectations.map((item, index) => (
        <details
          key={item.question}
          className={styles.expectation}
          data-internal-reveal
        >
          <summary>
            <span className={styles.questionNumber}>
              {String(index + 1).padStart(2, "0")}
            </span>

            <span>{item.question}</span>

            <span
              className={styles.questionIcon}
              aria-hidden="true"
            >
              <Plus
                size={20}
                className={styles.plusIcon}
              />

              <Minus
                size={20}
                className={styles.minusIcon}
              />
            </span>
          </summary>

          <div className={styles.answer}>
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}