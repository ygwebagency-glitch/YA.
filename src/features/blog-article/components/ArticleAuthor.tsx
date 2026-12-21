import Link from "next/link";

import {
  ArrowUpRight,
} from "lucide-react";

import styles from "../article.module.css";

export default function ArticleAuthor({
  author,
}: {
  author: string | null;
}) {
  if (!author) return null;

  const isOwner = author === "Yousaf Abbas";

  return (
    <section className={styles.authorPanel}>
      <div
        className={styles.authorAvatar}
        aria-hidden="true"
      >
        {isOwner ? "YA." : author.slice(0, 1)}
      </div>

      <div className={styles.authorDetails}>
        <span className={styles.micro}>
          ABOUT THE AUTHOR
        </span>

        <h2>{author}</h2>

        {isOwner && (
          <>
            <p>
              Shopify &amp; eBay E-commerce Specialist.
              Focused on Shopify storefronts, eBay marketplace
              operations and e-commerce user experience.
            </p>

            <Link
              href="/about"
              className={styles.backLink}
            >
              Explore Professional Profile
              <ArrowUpRight size={16} />
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
