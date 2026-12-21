"use client";

import {
  LayoutGrid,
  Layers,
  Wallet,
  Clock3,
  LifeBuoy,
  CircleHelp,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";

import {
  PageAction,
} from "@/components/internal-page";

import {
  getFAQCategoryLabel,
} from "@/content/faq-page";

import styles from "../faq-page.module.css";

const icons: Record<
  string,
  typeof LayoutGrid
> = {
  shopify: Layers,
  ebay: ShoppingBag,
  pricing: Wallet,
  process: Clock3,
  support: LifeBuoy,
};

export default function FAQSidebar({
  categories,
  category,
  total,
  onSelect,
}: {
  categories: readonly {
    id: string;
    count: number;
  }[];

  category: string | null;
  total: number;

  onSelect:
    (value: string | null) => void;
}) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarPanel}>
        <p className={styles.micro}>
          BROWSE BY TOPIC
        </p>

        <div
          className={styles.categoryList}
          role="group"
          aria-label="FAQ categories"
        >
          <button
            type="button"
            className={styles.categoryButton}
            aria-pressed={category === null}
            onClick={() => onSelect(null)}
          >
            <LayoutGrid
              size={19}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span>All Questions</span>

            <small>{total}</small>
          </button>

          {categories.map(item => {
            const Icon =
              icons[item.id] ?? CircleHelp;

            return (
              <button
                key={item.id}
                type="button"
                className={styles.categoryButton}
                aria-pressed={category === item.id}
                onClick={() => onSelect(item.id)}
              >
                <Icon
                  size={19}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <span>
                  {getFAQCategoryLabel(item.id)}
                </span>

                <small>{item.count}</small>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.sidebarContact}>
        <MessageCircle
          size={30}
          strokeWidth={1.4}
          aria-hidden="true"
        />

        <h3>Need a personal answer?</h3>

        <p>
          Share your requirements and
          discuss your project directly.
        </p>

        <PageAction
          label="Get in Touch"
          href="/contact?mode=brief"
          variant="secondary"
        />
      </div>
    </aside>
  );
}
