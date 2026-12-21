"use client";

import { useRef } from "react";

import type {
  BlogArticle,
} from "@/types/blog";

import {
  useBlogExplorer,
} from "../hooks/useBlogExplorer";

import BlogToolbar from "./BlogToolbar";
import BlogSpotlight from "./BlogSpotlight";
import BlogCard from "./BlogCard";
import BlogSidebar from "./BlogSidebar";
import BlogPagination from "./BlogPagination";
import BlogEmpty from "./BlogEmpty";

import styles from "../blog-page.module.css";

export default function BlogExplorer({
  articles,
  preview,
}: {
  articles: readonly BlogArticle[];
  preview: boolean;
}) {
  const explorer = useBlogExplorer(articles);

  const resultsRef =
    useRef<HTMLDivElement>(null);

  function changePage(value: number) {
    explorer.setPage(value);

    requestAnimationFrame(() => {
      resultsRef.current?.focus();

      resultsRef.current?.scrollIntoView({
        block: "start",
        behavior: "instant",
      });
    });
  }

  return (
    <div className={styles.explorer}>
      {preview && (
        <p className={styles.previewNotice}>
          DEVELOPMENT PREVIEW:
          Draft article concepts are shown
          for design testing only.
        </p>
      )}

      {explorer.featured && (
        <BlogSpotlight
          article={explorer.featured}
          preview={preview}
        />
      )}

      <BlogToolbar
          query={explorer.query}
          category={explorer.category}
          sort={explorer.sort}
          categories={explorer.categories}
          onSearch={explorer.search}
          onCategory={explorer.selectCategory}
          onSort={explorer.selectSort}
      />

      <div className={styles.explorerLayout}>
        <div
          className={styles.results}
          ref={resultsRef}
          tabIndex={-1}
        >
          <div className={styles.resultsHeader}>
            <h2>
              {preview
                ? "Article concepts"
                : "Latest insights"}
            </h2>

            <span
              role="status"
              aria-live="polite"
            >
              {explorer.filtered.length}
              {explorer.filtered.length === 1
                ? " article"
                : " articles"}
            </span>
          </div>

          {explorer.visible.length > 0 ? (
            <div
              className={styles.articleGrid}
              key={`${explorer.category}-${explorer.query}-${explorer.sort}-${explorer.page}`}
            >
              {explorer.visible.map(article => (
                <BlogCard
                  key={article.id}
                  article={article}
                  preview={preview}
                />
              ))}
            </div>
          ) : !explorer.featured ? (
            <BlogEmpty
              filtered={articles.length > 0}
              onReset={explorer.reset}
            />
          ) : (
            <p className={styles.note}>
              Explore the featured article above.
            </p>
          )}

          <BlogPagination
            page={explorer.page}
            pageCount={explorer.pageCount}
            onChange={changePage}
          />
        </div>

        {articles.length > 0 && (
          <BlogSidebar
            topics={explorer.topics}
            onTopic={explorer.selectTopic}
          />
        )}
      </div>
    </div>
  );
}
