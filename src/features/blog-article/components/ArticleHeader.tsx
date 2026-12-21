import Link from "next/link";

import {
  ArrowLeft,
  Clock3,
  CalendarDays,
} from "lucide-react";

import type { BlogArticle } from "@/types/blog";

import { blogCategories } from "@/content/blog";

import {
  formatArticleDate,
  getReadingTime,
} from "@/features/blog-page/blog.utils";

import BlogArtwork from "@/features/blog-page/components/BlogArtwork";

import {
  PageReveal,
} from "@/components/internal-page";

import styles from "../article.module.css";

export default function ArticleHeader({
  article,
  preview,
}: {
  article: BlogArticle;
  preview: boolean;
}) {
  const date = formatArticleDate(
    article.publishedAt
  );

  const readingTime = getReadingTime(article);

  return (
    <header className={styles.header}>
      <PageReveal>
        <div
          className={styles.headerContent}
          data-internal-reveal
        >
          <Link
            href="/blog"
            className={styles.backLink}
          >
            <ArrowLeft size={16} />
            All Insights
          </Link>

          {preview && (
            <p className={styles.preview}>
              DEVELOPMENT PREVIEW - NOT PUBLISHED
            </p>
          )}

          <div className={styles.category}>
            {blogCategories[article.category]}
          </div>

          <h1>{article.title}</h1>

          <p className={styles.excerpt}>
            {article.excerpt}
          </p>

          <div className={styles.metadata}>
            {article.author && (
              <span className={styles.authorInline}>
                <span
                  className={styles.avatar}
                  aria-hidden="true"
                >
                  {article.author.slice(0, 1)}
                </span>

                {article.author}
              </span>
            )}

            {date && (
              <span>
                <CalendarDays
                  size={15}
                  aria-hidden="true"
                />

                <time
                  dateTime={article.publishedAt ?? ""}
                >
                  {date}
                </time>
              </span>
            )}

            {readingTime !== null && (
              <span>
                <Clock3
                  size={15}
                  aria-hidden="true"
                />

                {readingTime} min read
              </span>
            )}
          </div>
        </div>

        <div
          className={styles.heroArtwork}
          data-internal-reveal
        >
          <BlogArtwork
            article={article}
            featured
          />
        </div>
      </PageReveal>
    </header>
  );
}