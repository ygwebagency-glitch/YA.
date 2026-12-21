import type {
  InternalPageAction,
} from "@/types/internal-page";

import PageSection from "./PageSection";
import PageReveal from "./PageReveal";
import PageAction from "./PageAction";

import styles from "./internal-page.module.css";

interface PageCTAProps {
  id: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  actions?: readonly InternalPageAction[];
}

export default function PageCTA({
  id,
  eyebrow = "LET'S WORK TOGETHER",
  title = "Have a project in mind?",
  description =
    "Let's discuss your ideas and build the right solution for your business.",
  actions = [
    {
      label: "Start a Project",
      href: "/contact?mode=brief",
      variant: "primary",
    },
  ],
}: PageCTAProps) {
  const headingId = `${id}-heading`;

  return (
    <PageSection
      id={id}
      labelledBy={headingId}
      spacing="compact"
    >
      <PageReveal>
        <div
          className={styles.ctaPanel}
          data-internal-reveal
        >
          <div className={styles.ctaContent}>
            <p className={styles.eyebrow}>
              {eyebrow}
            </p>

            <h2
              id={headingId}
              className={styles.ctaTitle}
            >
              {title}
            </h2>

            <p className={styles.ctaDescription}>
              {description}
            </p>
          </div>

          <div className={styles.actions}>
            {actions.map(action => (
              <PageAction
                key={action.href}
                {...action}
              />
            ))}
          </div>
        </div>
      </PageReveal>
    </PageSection>
  );
}
