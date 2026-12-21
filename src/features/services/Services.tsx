import "./services-motion.css";
import "./services-responsive.css";
import "./services-overlap.css";

import {
  ArrowUpRight,
  Check,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import EbayBagIcon from "@/icons/EbayBagIcon";

import {
  getServicesByCategory,
  serviceCategories,
} from "@/content/service-catalog";

import type { ServiceCategoryId } from "@/types/service-catalog";
import ServicesMotion from "./components/ServicesMotion";
import PlatformWorkflowRows from "./PlatformWorkflowRows";

import styles from "./homepage-services.module.css";

export default function Services() {
  const shopifyServices = getServicesByCategory("shopify");
  const categories: ServiceCategoryId[] = ["shopify", "ebay"];

  return (
    <ServicesMotion className={styles.services}>
      <div
        className={styles.backgroundGlow}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <header className={styles.homeServicesHeading} data-services-heading>
          <div className={styles.homeServicesEyebrow} data-services-reveal>
            <span aria-hidden="true" /> 02 / SHOPIFY & EBAY SERVICES
          </div>
          <div className={styles.homeServicesTitleRow}>
            <h2 id="services-heading">
              Two platforms.
              <span>Clear e-commerce focus.</span>
            </h2>
            <p>
              From a considered Shopify storefront to eBay marketplace operations,
              begin with the needs of your business and agree the scope together.
            </p>
          </div>
        </header>

        <div className={styles.homeServiceList}>
          {categories.map((categoryId, index) => {
            const category = serviceCategories[categoryId];
            const isShopify = categoryId === "shopify";
            const activeServices = isShopify ? shopifyServices : [];

            return (
              <article
                className={styles.homeService}
                data-platform={categoryId}
                data-services-reveal
                key={categoryId}
                aria-labelledby={`${categoryId}-services-heading`}
              >
                <div className={styles.homeServiceCopy}>
                  <div className={styles.homeServiceBrand}>
                    {isShopify ? (
                      <>
                        <Image src="/images/skills/shopify.svg" width={30} height={30} alt="" />
                        <span>Shopify</span>
                      </>
                    ) : (
                      <span className={styles.ebayWordmark} role="img" aria-label="eBay">
                        <i>e</i><i>b</i><i>a</i><i>y</i>
                      </span>
                    )}
                    <span className={styles.homeServiceIndex}>0{index + 1} / PLATFORM</span>
                  </div>

                  <h3 id={`${categoryId}-services-heading`}>
                    {isShopify ? "Shopify Services" : "eBay Services"}
                  </h3>
                  <p className={styles.homeServiceDescription}>
                    {isShopify
                      ? "Thoughtful storefront development and optimization, tailored to your products, customers and store requirements."
                      : "Discuss the goals and day-to-day needs of your eBay business. Any marketplace work is scoped individually before tasks are agreed."}
                  </p>

                  {isShopify ? (
                    <ul className={styles.serviceLinks}>
                      {activeServices.map(service => (
                        <li key={service.slug}>
                          <Link href={service.href}>
                            <Check size={15} aria-hidden="true" />
                            <span>{service.shortTitle}</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={styles.scopeNote}>
                      Share your marketplace context and priorities; availability and fit are confirmed before any engagement.
                    </p>
                  )}

                  <Link
                    className={styles.homeServiceAction}
                    href={isShopify ? "/services" : category.contactPath}
                  >
                    {isShopify ? "Explore Shopify services" : "Discuss eBay requirements"}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>

                <div className={styles.homeServiceVisual}>
                  {isShopify ? (
                    <>
                      <div className={styles.visualMeta}>
                        <span>STOREFRONT STUDY</span><span>SHOPIFY CONCEPT</span>
                      </div>
                      <div className={styles.storefrontPreview}>
                        <Image
                          src="/images/projects/sadamart/preview.jpg"
                          alt="Temporary visual of the SadaMart Shopify concept storefront"
                          fill
                          sizes="(max-width: 767px) 90vw, 580px"
                          quality={78}
                        />
                        <span className={styles.conceptFlag}>Concept work</span>
                      </div>
                      <p className={styles.visualCaption}>Illustrative project concept · replace or confirm image rights before launch</p>
                    </>
                  ) : (
                    <>
                      <div className={styles.visualMeta}>
                        <span>SELLER WORKFLOW</span><span>ILLUSTRATIVE</span>
                      </div>
                      <div className={styles.marketplacePreview}>
                        <div className={styles.workflowHeader}>
                          <EbayBagIcon size={20} />
                          <span>Marketplace operations</span>
                          <span className={styles.workflowStatus}>SCOPE FIRST</span>
                        </div>
                        <PlatformWorkflowRows platform="ebay" />
                        <div className={styles.workflowFooter}>Illustrative scope · availability confirmed for each inquiry</div>
                      </div>
                      <p className={styles.visualCaption}>Illustrative workflow · not a live eBay Seller Hub screenshot</p>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </ServicesMotion>
  );
}

