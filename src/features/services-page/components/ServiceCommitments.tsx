import {
  ClipboardList,
  Smartphone,
  Code2,
  MessageCircle,
} from "lucide-react";

import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import styles from "../services-page.module.css";

const commitments = [
  {
    title: "Clear Project Scope",
    description:
      "Requirements and deliverables agreed before development.",
    icon: ClipboardList,
  },
  {
    title: "Responsive Approach",
    description:
      "Layouts designed with different screen sizes in mind.",
    icon: Smartphone,
  },
  {
    title: "Maintainable Development",
    description:
      "Structured components that support future updates.",
    icon: Code2,
  },
  {
    title: "Open Communication",
    description:
      "Clear discussions about project decisions and progress.",
    icon: MessageCircle,
  },
];

export default function ServiceCommitments() {
  return (
    <PageSection
      id="service-approach"
      labelledBy="service-approach-heading"
      spacing="compact"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="service-approach-heading"
          eyebrow="04 / THE APPROACH"
          title="Built around"
          accent="your requirements."
        />

        <div className={styles.commitments}>
          {commitments.map(item => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className={styles.commitmentCard}
                data-internal-reveal
              >
                <Icon
                  size={24}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </PageReveal>
    </PageSection>
  );
}