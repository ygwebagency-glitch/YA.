import Link from "next/link";

import {
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

import type {
  BlogArticle,
} from "@/types/blog";

import {
  blogCategories,
} from "@/content/blog";

import {
  getReadingTime,
  formatArticleDate,
} from "../blog.utils";

import BlogArtwork from "./BlogArtwork";

import styles from "../blog-page.module.css";

export default function BlogSpotlight({
  article,
  preview,
}: {
  article: BlogArticle;
  preview: boolean;
}) {
  const readingTime = getReadingTime(article);

  const date =
    formatArticleDate(article.publishedAt);

  return (
    <article className={styles.spotlight}>
      <BlogArtwork
        article={article}
        featured
      />

      <div className={styles.spotlightContent}>
        <div className={styles.featuredLabel}>
          <BookOpen
            size={17}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <span>
            {preview
              ? "FEATURED ARTICLE CONCEPT"
              : "FEATURED INSIGHT"}
          </span>
        </div>

        <span className={styles.micro}>
          {blogCategories[article.category]}
        </span>

        <h2>{article.title}</h2>

        <p>{article.excerpt}</p>

        <div className={styles.articleMeta}>
          {date && (
            <time
              dateTime={article.publishedAt ?? ""}
            >
              {date}
            </time>
          )}

          {readingTime !== null && (
            <span>
              {readingTime} min read
            </span>
          )}
        </div>

        {preview ? (
          <p className={styles.draftLabel}>
            Draft topic awaiting editorial approval.
          </p>
        ) : (
          <Link
            href={`/blog/${article.slug}`}
            className={styles.primaryButton}
          >
            Read Featured Article
            <ArrowUpRight size={18} />
          </Link>
        )}
      </div>
    </article>
  );
}