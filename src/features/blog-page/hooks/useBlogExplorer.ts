"use client";

import {
  useMemo,
  useState,
} from "react";

import type {
  BlogArticle,
  BlogFilter,
  BlogSort,
} from "@/types/blog";
import { blogCategoryOrder } from "@/content/blog";

const PAGE_SIZE = 6;

export function useBlogExplorer(
  articles: readonly BlogArticle[]
) {
  const [query, setQuery] = useState("");

  const [category, setCategory] =
    useState<BlogFilter>("all");

  const [sort, setSort] =
    useState<BlogSort>("newest");

  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    const counts = new Map<BlogFilter, number>([["all", articles.length]]);
    blogCategoryOrder.forEach(category => counts.set(category, 0));

    articles.forEach(article => {
      counts.set(
        article.category,
        (counts.get(article.category) ?? 0) + 1
      );
    });

    return Array.from(
      counts,
      ([id, count]) => ({ id, count })
    );
  }, [articles]);

  const topics = useMemo(() => {
    const counts = new Map<string, number>();

    articles.forEach(article => {
      article.tags.forEach(tag => {
        counts.set(
          tag,
          (counts.get(tag) ?? 0) + 1
        );
      });
    });

    return Array.from(
      counts,
      ([label, count]) => ({ label, count })
    )
      .sort((a, b) =>
        b.count - a.count ||
        a.label.localeCompare(b.label)
      )
      .slice(0, 12);
  }, [articles]);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return articles
      .filter(article => {
        const matchesCategory =
          category === "all" ||
          article.category === category;

        const text = [
          article.title,
          article.excerpt,
          article.category,
          ...article.tags,
        ].join(" ").toLowerCase();

        return (
          matchesCategory &&
          search.split(/\s+/).every(
            term => text.includes(term)
          )
        );
      })
      .sort((a, b) => {
        const aDate = a.publishedAt ?? "";
        const bDate = b.publishedAt ?? "";

        const difference =
          aDate.localeCompare(bDate);

        return (
          (sort === "newest"
            ? -difference
            : difference) ||
          a.order - b.order
        );
      });
  }, [articles, query, category, sort]);

  const showSpotlight =
    category === "all" &&
    !query.trim() &&
    sort === "newest";

  const featured = showSpotlight
    ? filtered.find(article => article.featured)
    : undefined;

  const remaining = featured
    ? filtered.filter(
        article => article.id !== featured.id
      )
    : filtered;

  const pageCount = Math.max(
    1,
    Math.ceil(remaining.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, pageCount);

  const visible = remaining.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function search(value: string) {
    setQuery(value);
    setPage(1);
  }

  function selectCategory(value: BlogFilter) {
    setCategory(value);
    setPage(1);
  }

  function selectSort(value: BlogSort) {
    setSort(value);
    setPage(1);
  }

  function selectTopic(value: string) {
    setCategory("all");
    setQuery(value);
    setPage(1);
  }

  function reset() {
    setQuery("");
    setCategory("all");
    setSort("newest");
    setPage(1);
  }

  return {
    query,
    category,
    sort,
    categories,
    topics,
    filtered,
    featured,
    visible,
    page: currentPage,
    pageCount,
    search,
    selectCategory,
    selectSort,
    selectTopic,
    setPage,
    reset,
  };
}
