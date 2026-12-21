import Link from "next/link";

import {
  ArrowUpRight,
} from "lucide-react";

import type { BlogArticle } from "@/types/blog";

import BlogCard from "@/features/blog-page/components/BlogCard";

import {
  getRelatedArticles,
} from "../article.utils";

import styles from "../article.module.css";

export default function RelatedArticles({
  article,
  articles,
  preview,
}: {
  article: BlogArticle;
  articles: readonly BlogArticle[];
  preview: boolean;
}) {
  const related = getRelatedArticles(
    article,
    articles
  );

  if (!related.length) return null;

  return (
    <section className={styles.related}>
      <div className={styles.relatedHeading}>
        <div>
          <span className={styles.micro}>
            CONTINUE EXPLORING
          </span>

          <h2>More ideas. More insights.</h2>
        </div>

        <Link
          href="/blog"
          className={styles.backLink}
        >
          All Articles
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className={styles.relatedGrid}>
        {related.map(item => (
          <BlogCard
            key={item.id}
            article={item}
            preview={preview}
          />
        ))}
      </div>
    </section>
  );
}