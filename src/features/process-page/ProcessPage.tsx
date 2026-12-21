import {
  Layers,
  MessageCircle,
  Target,
} from "lucide-react";

import {
  PageShell,
  PageHero,
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageCTA,
  PageAction,
} from "@/components/internal-page";

import {
  processWorkflows,
} from "@/content/process-page";

import ProcessRoadmap from
  "./components/ProcessRoadmap";

import ProcessPrinciples from
  "./components/ProcessPrinciples";

import ProcessExpectations from
  "./components/ProcessExpectations";

import styles from "./process-page.module.css";

export default function ProcessPage() {
  return (
    <PageShell>
      <PageHero
        typography="balanced"
        align="center"
        breadcrumbs={[
          { label: "Process" },
        ]}
        content={{
          eyebrow:
            "THE DEVELOPMENT JOURNEY",

          title:
            "From idea to impact.",

          accent:
            "Every step. A clear purpose.",

          description:
            "A structured workflow for Shopify storefront improvements and eBay marketplace tasks, from requirements and scope through review and handoff.",

          actions: [
            {
              label: "Explore the Process",
              href: "#shopify-workflow",
              variant: "primary",
            },
            {
              label: "Explore Services",
              href: "/services",
              variant: "secondary",
            },
          ],
        }}
      />

      <PageSection
        spacing="compact"
        id="process-overview"
      >
        <PageReveal>
          <div
            className={styles.overview}
            data-internal-reveal
          >
            <div>
              <Layers
                size={25}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <strong>
                02 Platform Workflows
              </strong>
            </div>

            <div>
              <MessageCircle
                size={25}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <strong>Clear Communication</strong>
            </div>

            <div>
              <Target
                size={25}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <strong>Defined Deliverables</strong>
            </div>
          </div>
        </PageReveal>
      </PageSection>

      {processWorkflows.map(workflow => (
        <PageSection
          key={workflow.id}
          id={`${workflow.id}-workflow`}
          labelledBy={`${workflow.id}-workflow-heading`}
          divided
        >
          <PageReveal>
            <PageSectionHeading
              id={`${workflow.id}-workflow-heading`}
              eyebrow={workflow.label}
              title={workflow.title}
              description={workflow.description}
              align="center"
            />
          </PageReveal>
          <ProcessRoadmap steps={workflow.steps} />
          <div className={styles.workflowAction}>
            <PageAction
              label={`Explore ${workflow.id === "shopify" ? "Shopify" : "eBay"} services`}
              href={`/services/${workflow.id}`}
              variant="secondary"
            />
          </div>
        </PageSection>
      ))}

      <PageSection
        id="collaboration"
        labelledBy="collaboration-heading"
        divided
      >
        <PageReveal>
          <PageSectionHeading
            id="collaboration-heading"
            eyebrow="03 / WORKING TOGETHER"
            title="Clarity throughout"
            accent="your project."
            description="A collaborative approach built around shared requirements, communication and thoughtful execution."
          />

          <ProcessPrinciples />
        </PageReveal>
      </PageSection>

      <PageSection
        id="project-expectations"
        labelledBy="project-expectations-heading"
        divided
      >
        <PageReveal>
          <PageSectionHeading
            id="project-expectations-heading"
            eyebrow="04 / WHAT TO EXPECT"
            title="Before we"
            accent="get started."
            description="Answers to common questions about the development workflow."
          />

          <ProcessExpectations />
        </PageReveal>
      </PageSection>

      <PageCTA
        id="process-contact"
        title="Your Shopify or eBay project starts here."
        description="Share the store or seller context, your priorities and the support you need to discuss a suitable next step."
        actions={[
          {
            label: "Start a Project",
            href: "/contact?mode=brief",
            variant: "primary",
          },
          {
            label: "Explore My Work",
            href: "/work",
            variant: "secondary",
          },
        ]}
      />
    </PageShell>
  );
}
