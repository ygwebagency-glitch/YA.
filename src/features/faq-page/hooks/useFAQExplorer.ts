"use client";

import {
  useMemo,
  useState,
} from "react";

import type {
  FAQItem,
} from "@/types/faq";
import { getFAQCategoryLabel } from "@/content/faq-page";

export function useFAQExplorer(
  items: readonly FAQItem[]
) {
  const [query, setQuery] = useState("");

  const [category, setCategory] =
    useState<string | null>(null);

  const [activeId, setActiveId] =
    useState<string | null>(
      items[0]?.id ?? null
    );

  const categories = useMemo(() => {
    const counts = new Map<string, number>();

    items.forEach(item => {
      counts.set(
        item.category,
        (counts.get(item.category) ?? 0) + 1
      );
    });

    return Array.from(
      counts,
      ([id, count]) => ({ id, count })
    );
  }, [items]);

  const filtered = useMemo(() => {
    const search =
      query.trim().toLowerCase();

    return items.filter(item => {
      const matchesCategory =
        category === null ||
        item.category === category;

      const text = [
        item.question,
        item.answer,
        item.category,
        getFAQCategoryLabel(item.category),
      ].join(" ").toLowerCase();

      const matchesSearch =
        search.split(/\s+/).every(
          term => text.includes(term)
        );

      return (
        matchesCategory &&
        matchesSearch
      );
    });
  }, [items, query, category]);

  function toggle(id: string) {
    setActiveId(current =>
      current === id ? null : id
    );
  }

  function reset() {
    setQuery("");
    setCategory(null);
    setActiveId(items[0]?.id ?? null);
  }

  return {
    query,
    category,
    categories,
    activeId,
    filtered,
    setQuery,
    setCategory,
    toggle,
    reset,
  };
}
