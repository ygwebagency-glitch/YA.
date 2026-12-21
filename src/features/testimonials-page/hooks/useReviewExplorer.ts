"use client";

import {
  useMemo,
  useState,
} from "react";

import type {
  Testimonial,
} from "@/types/testimonials";

import {
  getReviewCategory,
} from "../review.utils";

export function useReviewExplorer(
  items: readonly Testimonial[]
) {
  const [query, setQuery] = useState("");

  const [category, setCategory] =
    useState<string | null>(null);

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        items.map(getReviewCategory)
      )
    ).sort((a, b) => a.localeCompare(b));
  }, [items]);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return items.filter(item => {
      const matchesCategory =
        category === null ||
        getReviewCategory(item) === category;

      const searchable = [
        item.name,
        item.role,
        item.company,
        item.project,
        item.quote,
      ].join(" ").toLowerCase();

      return (
        matchesCategory &&
        searchable.includes(search)
      );
    });
  }, [items, query, category]);

  function reset() {
    setQuery("");
    setCategory(null);
  }

  return {
    query,
    category,
    categories,
    filtered,
    setQuery,
    setCategory,
    reset,
  };
}