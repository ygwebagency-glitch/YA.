import {
  PageShell,
  PageHero,
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageCTA,
} from "@/components/internal-page";

import {
  getActiveSkills,
} from "@/content/skills";

import SkillsOverview from
  "./components/SkillsOverview";

import TechnologyExplorer from
  "./components/TechnologyExplorer";

import SkillsApplications from
  "./components/SkillsApplications";
import SkillsPractice from "./components/SkillsPractice";

export default function SkillsPage() {
  const skills = getActiveSkills();

  return (
    <PageShell>
      <PageHero
        typography="balanced"
        align="center"
        breadcrumbs={[
          { label: "Skills" },
        ]}
        content={{
          eyebrow:
            "SHOPIFY & EBAY / MY TOOLKIT",

          title:
            "E-commerce expertise.",

          accent:
            "Applied with purpose.",

          description:
            "Explore the technologies and practical capabilities behind Shopify storefronts and eBay marketplace operations.",

          actions: [
            {
              label: "Explore Technologies",
              href: "#technology-toolkit",
              variant: "primary",
            },
            {
              label: "Explore My Work",
              href: "/work",
              variant: "secondary",
            },
          ],
        }}
      />

      <PageSection
        id="platform-capabilities"
        labelledBy="platform-capabilities-heading"
        spacing="compact"
      >
        <PageReveal>
          <PageSectionHeading
            id="platform-capabilities-heading"
            eyebrow="01 / PLATFORM CAPABILITIES"
            title="Practical platform"
            accent="knowledge."
            description="Explore Shopify storefront capabilities and eBay marketplace knowledge. Individual service scope is confirmed separately."
          />
          <SkillsPractice />
        </PageReveal>
      </PageSection>

      <PageSection
        id="expertise-overview"
        labelledBy="expertise-overview-heading"
        spacing="compact"
      >
        <PageReveal>
          <PageSectionHeading
            id="expertise-overview-heading"
            eyebrow="02 / TECHNICAL TOOLKIT"
            title="A focused"
            accent="technical foundation."
            description="Shopify and eBay capabilities supported by a practical e-commerce technology toolkit."
          />

          <SkillsOverview skills={skills} />
        </PageReveal>
      </PageSection>

      <PageSection
        id="technology-toolkit"
        labelledBy="technology-toolkit-heading"
        divided
      >
        <PageReveal>
          <PageSectionHeading
            id="technology-toolkit-heading"
            eyebrow="03 / EXPLORE MY TOOLKIT"
            title="Technology meets"
            accent="creativity."
            description="Search technologies by e-commerce focus and practical application."
          />

          <div data-internal-reveal>
            <TechnologyExplorer skills={skills} />
          </div>
        </PageReveal>
      </PageSection>

      <PageSection
        id="practical-applications"
        labelledBy="practical-applications-heading"
        divided
      >
        <PageReveal>
          <PageSectionHeading
            id="practical-applications-heading"
            eyebrow="04 / PRACTICAL APPLICATIONS"
            title="Skills that solve"
            accent="real problems."
            description="How technical tools support Shopify storefronts and eBay marketplace workflows."
          />

          <SkillsApplications />
        </PageReveal>
      </PageSection>

      <PageCTA
        id="skills-contact"
        title="Let's put these skills to work."
        description="Tell me about your Shopify store or eBay marketplace requirements."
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
