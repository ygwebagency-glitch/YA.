import Link from "next/link";

import {
  Mail,
  ArrowUpRight,
} from "lucide-react";

import styles from "../blog-page.module.css";

export default function BlogNewsletter() {
  return (
    <div className={styles.newsletter}>
      <div className={styles.newsletterIcon}>
        <Mail
          size={34}
          strokeWidth={1.3}
          aria-hidden="true"
        />
      </div>

      <div className={styles.newsletterContent}>
        <span className={styles.micro}>
          KEEP EXPLORING
        </span>

        <h2>Stay curious. Keep learning.</h2>

        <p>
          Have a development question
          or a topic you would like to discuss?
          Get in touch.
        </p>

        <span className={styles.note}>
          Newsletter subscriptions are not
          available yet.
        </span>
      </div>

      <Link
        href="/contact?mode=brief"
        className={styles.primaryButton}
      >
        Suggest a Topic
        <ArrowUpRight size={18} />
      </Link>
    </div>
  );
}