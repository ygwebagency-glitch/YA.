import {
  PageShell,
  PageHero,
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageCTA,
} from "@/components/internal-page";

import type {
  ProjectItem,
} from "@/types/projects";

import type {
  CaseStudyContent,
} from "@/types/case-study";

import CaseStudyImage from
  "./components/CaseStudyImage";

import CaseStudyGallery from
  "./components/CaseStudyGallery";

import CaseStudyObjectives from
  "./components/CaseStudyObjectives";

import CaseStudyApproach from
  "./components/CaseStudyApproach";

import CaseStudyComparison from
  "./components/CaseStudyComparison";

import CaseStudyOutcomes from
  "./components/CaseStudyOutcomes";

import NextProject from
  "./components/NextProject";

import styles from "./case-study.module.css";
import { serviceCategories } from "@/content/service-catalog";

const statusLabels = {
  concept: "Concept Project",
  "in-progress": "In Progress",
  completed: "Completed Project",
};

export default function CaseStudyPage({
  project,
  detail,
}: {
  project: ProjectItem;
  detail: CaseStudyContent;
}) {
  const gallery = project.gallery.filter(
    image => image.src !== project.cover.src
  );

  return (
    <PageShell>
      <PageHero
        typography="balanced"
        content={{
          eyebrow:
            `${project.number} / ${project.categoryLabel}`,

          title: project.title,
          accent: detail.headline,

          description: project.description,

          actions: [
            {
              label: "Explore Project",
              href: "#project-overview",
              variant: "primary",
            },
            {
              label: "All Projects",
              href: "/work",
              variant: "secondary",
            },
          ],
        }}
        breadcrumbs={[
          {
            label: "Work",
            href: "/work",
          },
          {
            label: project.title,
          },
        ]}
        artwork={
          <CaseStudyImage
            image={project.cover}
            hero
          />
        }
      />

      <PageSection
        id="project-overview"
        labelledBy="project-overview-heading"
        spacing="compact"
      >
        <PageReveal>
          <div
            className={styles.facts}
            data-internal-reveal
          >
            <div>
              <span>PROJECT CATEGORY</span>
              <strong>{project.categoryLabel}</strong>
            </div>

            <div>
              <span>PROJECT STATUS</span>
              <strong>
                {statusLabels[project.status]}
              </strong>
            </div>

            <div>
              <span>DEVELOPMENT FOCUS</span>
              <strong>{project.subtitle}</strong>
            </div>
          </div>

          <PageSectionHeading
            id="project-overview-heading"
            eyebrow="PROJECT OVERVIEW"
            title="The idea behind"
            accent="the experience."
          />

          <div
            className={styles.overview}
            data-internal-reveal
          >
            <p>{detail.overview}</p>

            {project.status === "concept" && (
              <aside className={styles.evidence}>
                <strong>Project context</strong>

                <p>
                  This is an illustrative project
                  concept. The objectives and
                  development approach describe
                  proposed work, not verified
                  client outcomes.
                </p>
              </aside>
            )}
          </div>
        </PageReveal>
      </PageSection>

      <CaseStudyObjectives
        items={detail.objectives}
      />

      <CaseStudyApproach
        steps={detail.approach}
        isConcept={project.status === "concept"}
      />

      <CaseStudyComparison
        comparison={project.comparison}
      />

      <CaseStudyGallery
        images={gallery}
      />

      <PageSection
        id="project-technologies"
        labelledBy="project-technologies-heading"
        divided
      >
        <PageReveal>
          <PageSectionHeading
            id="project-technologies-heading"
            eyebrow="TECHNOLOGY & SCOPE"
            title="The tools behind"
            accent="the concept."
          />

          <div className={styles.stackGrid}>
            <article
              className={styles.stackPanel}
              data-internal-reveal
            >
              <h3>Technology stack</h3>

              <ul className={styles.tags}>
                {project.technologies.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article
              className={styles.stackPanel}
              data-internal-reveal
            >
              <h3>Project scope</h3>

              <ul className={styles.scope}>
                {project.services.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </PageReveal>
      </PageSection>

      <CaseStudyOutcomes
        outcomes={detail.outcomes}
      />

      <NextProject
        currentSlug={project.slug}
      />

      <PageCTA
        id="case-study-contact"
        title="Let's build your next project."
        description="Share your business goals and development requirements to explore the right approach."
        actions={[
          {
            label: "Start a Project",
            href: serviceCategories[project.category === "ebay" ? "ebay" : "shopify"].contactPath,
            variant: "primary",
          },
          {
            label: "Explore Services",
            href: "/services",
            variant: "secondary",
          },
        ]}
      />
    </PageShell>
  );
}
