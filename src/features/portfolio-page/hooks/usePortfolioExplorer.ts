"use client";

import {
  useMemo,
  useState,
} from "react";

import type {
  ProjectItem,
} from "@/types/projects";

import type {
  PortfolioCategory,
  PortfolioSort,
  PortfolioView,
} from "../portfolio.types";

const PAGE_SIZE = 6;

export function usePortfolioExplorer(
  projects: ProjectItem[]
) {
  const [query, setQuery] = useState("");

  const [category, setCategory] =
    useState<PortfolioCategory>("all");

  const [sort, setSort] =
    useState<PortfolioSort>("featured");

  const [view, setView] =
    useState<PortfolioView>("grid");

  const [limit, setLimit] =
    useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    const result = projects.filter(project => {
      const matchesCategory =
        category === "all" ||
        project.category === category;

      const searchable = [
        project.title,
        project.subtitle,
        project.description,
        project.categoryLabel,
        project.status,
        ...project.technologies,
        ...project.services,
      ].join(" ").toLowerCase();

      return (
        matchesCategory &&
        searchable.includes(search)
      );
    });

    return result.sort((a, b) => {
      if (sort === "alphabetical") {
        return a.title.localeCompare(
          b.title,
          "en"
        );
      }

      if (sort === "featured") {
        return (
          Number(b.featured) -
          Number(a.featured) ||
          a.order - b.order
        );
      }

      return a.order - b.order;
    });
  }, [projects, query, category, sort]);

  const counts = useMemo(() => ({
    all: projects.length,

    shopify: projects.filter(
      project => project.category === "shopify"
    ).length,
    ebay: projects.filter(
      project => project.category === "ebay"
    ).length,
  }), [projects]);

  function changeQuery(value: string) {
    setQuery(value);
    setLimit(PAGE_SIZE);
  }

  function changeCategory(
    value: PortfolioCategory
  ) {
    setCategory(value);
    setLimit(PAGE_SIZE);
  }

  function changeSort(value: PortfolioSort) {
    setSort(value);
    setLimit(PAGE_SIZE);
  }

  function reset() {
    setQuery("");
    setCategory("all");
    setSort("featured");
    setLimit(PAGE_SIZE);
  }

  const visible = filtered.slice(0, limit);

  return {
    query,
    category,
    sort,
    view,
    counts,
    filtered,
    visible,

    total: filtered.length,

    hasMore:
      filtered.length > visible.length,

    changeQuery,
    changeCategory,
    changeSort,
    setView,
    reset,

    loadMore: () =>
      setLimit(current => current + PAGE_SIZE),
  };
}
