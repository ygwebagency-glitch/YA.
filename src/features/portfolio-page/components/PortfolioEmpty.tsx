"use client";

import { SearchX } from "lucide-react";
import Link from "next/link";
import type { PortfolioCategory } from "../portfolio.types";

import styles from "../portfolio-page.module.css";

export default function PortfolioEmpty({
  onReset,
  category,
  query,
}: {
  onReset: () => void;
  category: PortfolioCategory;
  query: string;
}) {
  const noEbayWork = category === "ebay" && !query.trim();
  return (
    <div className={styles.emptyState} data-category={noEbayWork ? "ebay" : undefined}>
      <SearchX
        size={46}
        strokeWidth={1}
        aria-hidden="true"
      />

      <h3>{noEbayWork ? "eBay case studies are not published yet." : "No matching projects."}</h3>

      <p>{noEbayWork
        ? "There is no approved eBay portfolio work to show at this time. Ask about eBay marketplace support and we can discuss your requirements."
        : "Try another search term or reset your selected filters."}</p>

      {noEbayWork && <Link href="/services/ebay" className={styles.emptyLink}>Explore eBay services</Link>}

      <button
        type="button"
        className={styles.primaryButton}
        onClick={onReset}
      >
        Reset Filters
      </button>
    </div>
  );
}
