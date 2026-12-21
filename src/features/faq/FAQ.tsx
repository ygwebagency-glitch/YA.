import { getHomepageFAQs } from "@/content/faq";

import FAQAccordion from "./components/FAQAccordion";
import FAQMotion from "./components/FAQMotion";

import styles from "./faq.module.css";

export default function FAQ() {
  const items = getHomepageFAQs();

  if (!items.length) return null;

  return (
    <FAQMotion>
      <div className={styles.container}>
        <header
          className={styles.heading}
          data-faq-reveal
        >
          <p className={styles.eyebrow}>
            <span />
            07 / FREQUENTLY ASKED QUESTIONS
          </p>

          <h2 id="faq-heading">
            Good questions.
            <br />
            <span>Clear answers.</span>
          </h2>

          <p className={styles.introduction}>
            Everything you need to know before
            getting started.
          </p>
        </header>

        <FAQAccordion items={items} />
      </div>
    </FAQMotion>
  );
}