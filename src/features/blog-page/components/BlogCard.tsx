import Link from "next/link";

import {
  ArrowUpRight,
  Clock3,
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

export default function BlogCard({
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
    <article className={styles.card}>
      <BlogArtwork article={article} />

      <div className={styles.cardContent}>
        <div className={styles.articleMeta}>
          <span className={styles.micro}>
            {blogCategories[article.category]}
          </span>

          {readingTime !== null && (
            <span className={styles.readingTime}>
              <Clock3
                size={13}
                aria-hidden="true"
              />
              {readingTime} min read
            </span>
          )}
        </div>

        <h3>{article.title}</h3>

        <p>{article.excerpt}</p>

        <div className={styles.tags}>
          {article.tags.slice(0, 3).map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className={styles.cardFooter}>
          {preview ? (
            <span className={styles.draftLabel}>
              Article concept
            </span>
          ) : (
            <>
              {date && (
                <time
                  dateTime={article.publishedAt ?? ""}
                >
                  {date}
                </time>
              )}

              <Link
                href={`/blog/${article.slug}`}
                className={styles.articleLink}
                aria-label={`Read ${article.title}`}
              >
                Read Article
                <ArrowUpRight size={16} />
              </Link>
            </>
          )}
        </div>
      </div>
    </article>
  );
}