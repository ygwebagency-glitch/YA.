"use client";

import { useState } from "react";

import Image from "next/image";

import {
  BookOpen,
  Layers,
  Search,
} from "lucide-react";

import type {
  BlogArticle,
  BlogCategory,
} from "@/types/blog";

import {
  blogCategories,
} from "@/content/blog";

import styles from "../blog-page.module.css";

const icons: Record<BlogCategory, typeof Layers> = {
  shopify: Layers,
  ebay: Search,
  ecommerce: BookOpen,
  "marketplace-management": Layers,
  "ecommerce-seo": Search,
  "store-optimization": Layers,
};

export default function BlogArtwork({
  article,
  featured = false,
}: {
  article: BlogArticle;
  featured?: boolean;
}) {
  const [failed, setFailed] =
    useState(false);

  const Icon =
    icons[article.category] ?? BookOpen;

  return (
    <div
      className={styles.artwork}
      data-featured={featured}
    >
      {article.cover.src && !failed ? (
        <Image
          src={article.cover.src}
          alt={article.cover.alt}
          fill
          sizes={
            featured
              ? "(max-width: 767px) 100vw, 650px"
              : "(max-width: 767px) 100vw, 420px"
          }
          quality={75}
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className={styles.artworkFallback}
          aria-hidden="true"
        >
          <Icon
            size={72}
            strokeWidth={1}
          />
        </div>
      )}

      <div
        className={styles.artworkOverlay}
        aria-hidden="true"
      />

      <div className={styles.artworkTop}>
        <span className={styles.wordmark}>
          YA<span>.</span>
        </span>

        <span className={styles.artworkCategory}>
          {blogCategories[article.category]}
        </span>
      </div>

      {article.cover.temporary && (
        <span className={styles.imageNote}>
          Illustrative image
        </span>
      )}
    </div>
  );
}
