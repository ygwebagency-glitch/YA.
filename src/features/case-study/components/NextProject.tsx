import Link from "next/link";

import {
  ArrowUpRight,
} from "lucide-react";

import {
  PageSection,
  PageReveal,
} from "@/components/internal-page";

import {
  getActiveProjects,
} from "@/content/projects";

import {
  getCaseStudy,
} from "@/content/case-studies";

import {
  isProjectPublished,
} from "@/config/project-publication";

import styles from "../case-study.module.css";

export default function NextProject({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const projects = getActiveProjects().filter(
    project =>
      isProjectPublished(project.slug) &&
      Boolean(getCaseStudy(project.slug))
  );

  if (projects.length < 2) return null;

  const current = projects.findIndex(
    project => project.slug === currentSlug
  );

  if (current < 0) return null;

  const next =
    projects[(current + 1) % projects.length];

  return (
    <PageSection
      id="next-project"
      labelledBy="next-project-heading"
      spacing="compact"
      divided
    >
      <PageReveal>
        <Link
          href={`/work/${next.slug}`}
          className={styles.nextProject}
          data-internal-reveal
        >
          <div>
            <p className={styles.micro}>
              NEXT PROJECT / {next.categoryLabel}
            </p>

            <h2 id="next-project-heading">
              {next.title}.
            </h2>

            <p>{next.subtitle}</p>
          </div>

          <span className={styles.nextArrow}>
            <ArrowUpRight
              size={32}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </span>
        </Link>
      </PageReveal>
    </PageSection>
  );
}