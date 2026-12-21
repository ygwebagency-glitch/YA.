import {
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageAction,
} from "@/components/internal-page";

import type {
  ServicePackage,
} from "@/types/service-detail";

import type {
  ServicePageItem,
} from "@/types/services-page";
import { serviceCategories } from "@/content/service-catalog";

import styles from "../service-detail.module.css";

function formatPrice(
  price: number | null,
  currency: string | null
): string | null {
  if (
    price === null ||
    !Number.isFinite(price) ||
    price < 0 ||
    !currency
  ) {
    return null;
  }

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(price);
  } catch {
    return null;
  }
}

export default function ServiceInvestment({
  service,
  packages,
}: {
  service: ServicePageItem;
  packages: readonly ServicePackage[];
}) {
  const availablePackages = packages.filter(
    item => item.enabled
  );

  const price = formatPrice(
    service.pricing.amount,
    service.pricing.currency
  );

  const priceLabel =
    service.pricing.mode === "quote" || !price
      ? "Custom quotation"
      : service.pricing.mode === "starting-from"
        ? `From ${price}`
        : price;
  const contactPath = serviceCategories[service.categoryId].contactPath;

  return (
    <PageSection
      id="investment"
      labelledBy="investment-heading"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="investment-heading"
          eyebrow="05 / PROJECT INVESTMENT"
          title="Tailored to"
          accent="your requirements."
          description="The scope, complexity and deliverables determine the final project investment."
        />

        <div
          className={styles.investmentPanel}
          data-internal-reveal
        >
          <div>
            <p className={styles.microLabel}>
              PROJECT PRICING
            </p>

            <h3>{priceLabel}</h3>

            <p>
              Share your project requirements to
              discuss the appropriate scope and
              receive a tailored quotation.
            </p>
          </div>

          <PageAction
            label="Request a Quote"
            href={contactPath}
          />
        </div>

        {availablePackages.length > 0 && (
          <div className={styles.packageGrid}>
            {availablePackages.map(item => (
              <article
                key={item.id}
                className={styles.packageCard}
                data-internal-reveal
              >
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <strong className={styles.packagePrice}>
                  {formatPrice(
                    item.price,
                    item.currency
                  ) ?? "Custom quotation"}
                </strong>

                <ul>
                  {item.deliverables.map(deliverable => (
                    <li key={deliverable}>
                      {deliverable}
                    </li>
                  ))}
                </ul>

                <PageAction
                  label="Discuss Package"
                  href={contactPath}
                  variant="secondary"
                />
              </article>
            ))}
          </div>
        )}
      </PageReveal>
    </PageSection>
  );
}
