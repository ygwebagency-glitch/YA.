import {
  PageShell,
  PageHero,
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageCTA,
} from "@/components/internal-page";

import type {
  ServicePageItem,
} from "@/types/services-page";

import type {
  ServiceDetailContent,
} from "@/types/service-detail";

import ServiceArtwork from
  "@/features/services-page/components/ServiceArtwork";

import ServiceChallenges from
  "./components/ServiceChallenges";

import ServiceDeliverables from
  "./components/ServiceDeliverables";

import ServiceProcess from
  "./components/ServiceProcess";

import ServiceInvestment from
  "./components/ServiceInvestment";

import ServiceFAQ from
  "./components/ServiceFAQ";

import RelatedServices from
  "./components/RelatedServices";

import { serviceCategories } from "@/content/service-catalog";
import styles from "./service-detail.module.css";

export default function ServiceDetailPage({
  service,
  detail,
}: {
  service: ServicePageItem;
  detail: ServiceDetailContent;
}) {
  const contactPath = serviceCategories[service.categoryId].contactPath;
  return (
    <PageShell>
      <PageHero
        typography="balanced"
        content={{
          eyebrow:
            `${service.number} / ${service.category}`,

          title: service.title,
          accent: detail.headline,

          description: detail.introduction,

          actions: [
            {
              label: "Request a Quote",
              href: contactPath,
              variant: "primary",
            },
            {
              label: "View Deliverables",
              href: "#deliverables",
              variant: "secondary",
            },
          ],
        }}
        breadcrumbs={[
          {
            label: "Services",
            href: "/services",
          },
          {
            label: service.title,
          },
        ]}
        artwork={
          <ServiceArtwork service={service} />
        }
      />

      <ServiceChallenges
        items={detail.challenges}
      />

      <PageSection id="service-benefits" labelledBy="service-benefits-heading" divided>
        <PageReveal>
          <PageSectionHeading
            id="service-benefits-heading"
            eyebrow="03 / BUSINESS BENEFITS"
            title="A clearer path"
            accent="for your store."
            description="The work is scoped around practical improvements and the requirements agreed for your project."
          />
          <ul className={styles.serviceBenefits}>
            {service.benefits.map((benefit, index) => (
              <li key={benefit} data-internal-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{benefit}</p>
              </li>
            ))}
          </ul>
        </PageReveal>
      </PageSection>

      <ServiceDeliverables
        service={service}
      />

      <PageSection
        id="development-process"
        labelledBy="development-process-heading"
        divided
      >
        <PageReveal>
          <PageSectionHeading
            id="development-process-heading"
            eyebrow="04 / DEVELOPMENT PROCESS"
            title="A clear path"
            accent="from idea to delivery."
            description="Explore the proposed development stages for this service."
          />

          <div data-internal-reveal>
            <ServiceProcess
              steps={detail.process}
            />
          </div>
        </PageReveal>
      </PageSection>

      <ServiceInvestment
        service={service}
        packages={detail.packages}
      />

      <PageSection
        id="service-faq"
        labelledBy="service-faq-heading"
        divided
      >
        <PageReveal>
          <PageSectionHeading
            id="service-faq-heading"
            eyebrow="06 / COMMON QUESTIONS"
            title="Good questions."
            accent="Clear answers."
          />

          <div data-internal-reveal>
            <ServiceFAQ items={detail.faq} />
          </div>
        </PageReveal>
      </PageSection>

      <RelatedServices
        currentSlug={service.slug}
      />

      <PageCTA
        id="service-contact"
        title="Ready to discuss your project?"
        description="Share your requirements, goals and existing website details to explore the right development approach."
        actions={[
          {
            label: "Start a Project",
            href: contactPath,
            variant: "primary",
          },
          {
            label: "All Services",
            href: "/services",
            variant: "secondary",
          },
        ]}
      />
    </PageShell>
  );
}
