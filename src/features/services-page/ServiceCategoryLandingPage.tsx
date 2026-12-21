import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ShoppingBag } from "lucide-react";
import EbayBagIcon from "@/icons/EbayBagIcon";

import {
  PageCTA,
  PageHero,
  PageReveal,
  PageSection,
  PageSectionHeading,
  PageShell,
} from "@/components/internal-page";
import { getServicesByCategory, serviceCategories } from "@/content/service-catalog";
import type { ServiceCategoryId } from "@/types/service-catalog";
import ServiceFAQ from "@/features/service-detail/components/ServiceFAQ";
import JsonLd from "@/lib/seo/JsonLd";
import { getServiceStructuredData } from "@/lib/seo/structured-data";
import PlatformWorkflowRows from "@/features/services/PlatformWorkflowRows";

import styles from "./service-category.module.css";

function EbayWordmark() {
  return (
    <span className={styles.ebayWordmark} role="img" aria-label="eBay">
      <i>e</i><i>b</i><i>a</i><i>y</i>
    </span>
  );
}

function CategoryArtwork({ categoryId }: { categoryId: ServiceCategoryId }) {
  const category = serviceCategories[categoryId];
  const visualService = getServicesByCategory(categoryId)[0];

  return (
    <figure className={styles.artwork}>
      <div className={styles.artworkStage} data-platform={categoryId}>
        {categoryId === "shopify" && visualService?.image.src ? (
          <Image
            src={visualService.image.src}
            alt={visualService.image.alt}
            fill
            sizes="(max-width: 900px) 90vw, 590px"
            quality={78}
            className={styles.artworkImage}
          />
        ) : (
          <div className={styles.marketplaceVisual}>
            <div className={styles.marketplaceHeader}>
              {categoryId === "ebay" ? (
                <EbayBagIcon size={20} />
              ) : (
                <ShoppingBag size={17} aria-hidden="true" />
              )}
              <span>{category.landing.visualLabel}</span>
              {categoryId === "ebay" && <EbayWordmark />}
            </div>
            <PlatformWorkflowRows platform={categoryId} />
            <p>ILLUSTRATIVE WORKFLOW · SCOPE AGREED BEFORE WORK</p>
          </div>
        )}
        <div className={styles.artworkOverlay} aria-hidden="true" />
        <div className={styles.artworkLabel}>
          <span>YA. / {category.shortLabel.toUpperCase()}</span>
          <strong>{category.landing.visualLabel}</strong>
        </div>
      </div>
      <figcaption className={styles.artworkCaption}>{category.landing.visualNote}</figcaption>
    </figure>
  );
}

export default function ServiceCategoryLandingPage({
  categoryId,
}: {
  categoryId: ServiceCategoryId;
}) {
  const category = serviceCategories[categoryId];
  const services = getServicesByCategory(categoryId);
  const otherId: ServiceCategoryId = categoryId === "shopify" ? "ebay" : "shopify";
  const otherCategory = serviceCategories[otherId];

  return (
    <PageShell>
      <JsonLd
        data={getServiceStructuredData(
          category.label,
          category.description,
          category.landingPath
        )}
      />

      <PageHero
        typography="balanced"
        align="left"
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: category.label },
        ]}
        content={{
          eyebrow: category.landing.eyebrow,
          title: category.landing.title,
          accent: category.landing.accent,
          description: category.landing.introduction,
          actions: [
            {
              label: services.length ? "Explore services" : "Discuss your requirements",
              href: services.length ? "#published-services" : category.contactPath,
              variant: "primary",
            },
            {
              label: "Request a quote",
              href: category.contactPath,
              variant: "secondary",
            },
          ],
        }}
        artwork={<CategoryArtwork categoryId={categoryId} />}
      />

      <PageSection id="service-approach" labelledBy="service-approach-heading" divided>
        <PageReveal>
          <div className={styles.approach}>
            <div className={styles.approachIntro}>
              <p className={styles.eyebrow}>A FOCUSED SERVICE CATEGORY</p>
              <h2 id="service-approach-heading">Built around the work that matters.</h2>
              <p>{category.landing.focusIntro}</p>
              <p className={styles.audience}>{category.landing.audience}</p>
            </div>
            <ul className={styles.focusList}>
              {category.landing.focusPoints.map((point, index) => (
                <li key={point} data-internal-reveal>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{point}</strong>
                  <Check size={17} aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </PageReveal>
      </PageSection>

      <PageSection
        id="published-services"
        labelledBy="published-services-heading"
        spacing="compact"
      >
        <PageReveal>
          <PageSectionHeading
            id="published-services-heading"
            eyebrow="02 / PUBLISHED SERVICES"
            title={services.length ? "Explore the current" : "Start with a clear"}
            accent={services.length ? "service options." : "scope discussion."}
            description={
              services.length
                ? "Each service page explains its scope, deliverables, working process and project-specific questions."
                : "Share your marketplace context and priorities. Availability, fit and a suitable task scope are confirmed before any engagement is agreed."
            }
          />

          {services.length ? (
            <div className={styles.serviceGrid}>
              {services.map((service, index) => (
                <article className={styles.serviceCard} key={service.slug} data-internal-reveal>
                  <div className={styles.cardTop}>
                    <span>{String(index + 1).padStart(2, "0")} / {service.category}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.deliverables.slice(0, 3).map(item => <li key={item}>{item}</li>)}
                  </ul>
                  <Link href={service.href} className={styles.serviceLink}>
                    View service details <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.scopePanel} data-internal-reveal>
              <span className={styles.scopeIndex}>eBay / PROJECT SCOPE</span>
              <h3>Tell me what your seller account needs.</h3>
              <p>We can discuss your goals, current context and any access or policy boundaries before deciding whether a defined engagement is a fit.</p>
              <Link href={category.contactPath} className={styles.serviceLink}>
                Start an eBay conversation <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </PageReveal>
      </PageSection>

      <PageSection id="service-benefits" labelledBy="service-benefits-heading" divided>
        <PageReveal>
          <PageSectionHeading
            id="service-benefits-heading"
            eyebrow="03 / PROJECT BENEFITS"
            title="A considered way"
            accent="to move forward."
            description="The project scope is shaped around the current store or seller context, with practical expectations and clear review points."
          />
          <div className={styles.benefits}>
            {category.landing.benefits.map((benefit, index) => (
              <article key={benefit.title} data-internal-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </PageReveal>
      </PageSection>

      <PageSection id="category-process" labelledBy="category-process-heading">
        <PageReveal>
          <PageSectionHeading
            id="category-process-heading"
            eyebrow="04 / WORKING PROCESS"
            title="Clear steps."
            accent="Agreed together."
            description="A practical process that keeps responsibilities and deliverables visible throughout the engagement."
          />
          <ol className={styles.process}>
            {category.landing.process.map((step, index) => (
              <li key={step.title} data-internal-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </li>
            ))}
          </ol>
        </PageReveal>
      </PageSection>

      <PageSection id="category-faq" labelledBy="category-faq-heading" divided>
        <PageReveal>
          <PageSectionHeading
            id="category-faq-heading"
            eyebrow="05 / COMMON QUESTIONS"
            title="Good questions."
            accent="Clear answers."
          />
          <ServiceFAQ items={category.faqs} />
        </PageReveal>
      </PageSection>

      <PageCTA
        id="category-contact"
        title={categoryId === "shopify" ? "Let's plan your Shopify project." : "Let's discuss your eBay priorities."}
        description="Share the context, goals and questions that will help define a suitable next step."
        actions={[
          { label: "Request a project quote", href: category.contactPath, variant: "primary" },
          { label: `Explore ${otherCategory.shortLabel} services`, href: otherCategory.landingPath, variant: "secondary" },
        ]}
      />
    </PageShell>
  );
}
