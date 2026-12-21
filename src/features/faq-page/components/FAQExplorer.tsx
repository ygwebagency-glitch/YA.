"use client";

import type {
  FAQItem,
} from "@/types/faq";

import {
  useFAQExplorer,
} from "../hooks/useFAQExplorer";

import FAQSidebar from "./FAQSidebar";

import FAQConversation from "./FAQConversation";

import styles from "../faq-page.module.css";

export default function FAQExplorer({
  items,
}: {
  items: readonly FAQItem[];
}) {
  const explorer =
    useFAQExplorer(items);

  return (
    <div className={styles.explorer}>
      <FAQSidebar
        categories={explorer.categories}
        category={explorer.category}
        total={items.length}
        onSelect={explorer.setCategory}
      />

      <FAQConversation
        items={explorer.filtered}
        query={explorer.query}
        activeId={explorer.activeId}
        onQueryChange={explorer.setQuery}
        onToggle={explorer.toggle}
        onReset={explorer.reset}
      />
    </div>
  );
}