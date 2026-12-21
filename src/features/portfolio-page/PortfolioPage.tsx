import {
  PageShell,
  PageHero,
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageCTA,
} from "@/components/internal-page";

import {
  getActiveProjects,
} from "@/content/projects";

import PortfolioExplorer from
  "./components/PortfolioExplorer";

import styles from "./portfolio-page.module.css";

export default function PortfolioPage() {
  const projects = getActiveProjects();

  return (
    <PageShell>
      <PageHero
        typography="balanced"
        align="center"
        breadcrumbs={[
          { label: "Work" },
        ]}
        content={{
          eyebrow: "SELECTED WORK / PORTFOLIO",

          title: "Ideas brought to life.",
          accent: "Built with purpose.",

          description:
            "Explore Shopify storefront concepts and approved eBay marketplace work. Concepts are labeled clearly; no client results or projects are implied.",

          actions: [
            {
              label: "Explore Projects",
              href: "#project-gallery",
              variant: "primary",
            },
            {
              label: "Discuss Your Project",
              href: "/contact?mode=brief",
              variant: "secondary",
            },
          ],
        }}
      />

      <PageSection
        id="project-gallery"
        labelledBy="project-gallery-heading"
      >
        <PageReveal>
          <PageSectionHeading
            id="project-gallery-heading"
            eyebrow="01 / PROJECT COLLECTION"
            title="Selected projects."
            accent="Different challenges."
            description="Explore projects by Shopify or eBay category."
          />

          <div data-internal-reveal>
            <PortfolioExplorer
              projects={projects}
            />
          </div>
        </PageReveal>
      </PageSection>

      <PageSection
        id="portfolio-approach"
        labelledBy="portfolio-approach-heading"
        spacing="compact"
        divided
      >
        <PageReveal>
          <div
            className={styles.approach}
            data-internal-reveal
          >
            <div>
              <p className={styles.eyebrow}>
                02 / DEVELOPMENT PHILOSOPHY
              </p>

              <h2 id="portfolio-approach-heading">
                More than a visual showcase.
              </h2>
            </div>

            <div>
              <p>
                My Shopify concepts bring together storefront
                usability, theme implementation and thoughtful
                e-commerce design. eBay work is categorized
                separately when approved examples are available.
              </p>

              <p>
                Project labels distinguish illustrative
                concepts, work in progress and completed
                projects. Approved eBay case studies will
                appear here when available. Reference
                imagery is identified where applicable.
              </p>
            </div>
          </div>
        </PageReveal>
      </PageSection>

      <PageCTA
        id="portfolio-contact"
        title="Your project could be next."
        description="Have a Shopify store or eBay marketplace project in mind? Let's discuss your requirements."
        actions={[
          {
            label: "Start a Project",
            href: "/contact?mode=brief",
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
