
"use client";

import { useState } from "react";
import Image from "next/image";

import type { HeroStore } from "@/types/hero";

import styles from "./hero.module.css";

interface HeroStoreCardProps {
  store: HeroStore;
  active: boolean;
  onSelect: () => void;
}

export default function HeroStoreCard({
  store,
  active,
  onSelect,
}: HeroStoreCardProps) {
  const [imageFailed, setImageFailed] =
    useState(false);

  return (
    <button
      type="button"
      className={[
        styles.storeCard,
        active ? styles.storeCardActive : "",
      ].filter(Boolean).join(" ")}
      aria-label={`Select ${store.title}`}
      aria-pressed={active}
      onClick={onSelect}
      data-hero-card
      data-cursor="hover"
    >
      <span className={styles.browserBar}>
        <span
          className={styles.browserDots}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </span>

        <span className={styles.browserAddress}>
          {store.title}
        </span>

        <span
          className={styles.browserSpacer}
          aria-hidden="true"
        />
      </span>

      <span className={styles.storeImage}>
        {!imageFailed ? (
          <Image
            src={store.image}
            alt={store.imageAlt}
            fill
            sizes="(max-width: 767px) 85vw, 640px"
            className={styles.storeScreenshot}
            onError={() => setImageFailed(true)}
            loading={active ? "eager" : "lazy"}
            draggable={false}
          />
        ) : (
          <span className={styles.storePlaceholder}>
            <span className={styles.placeholderLabel}>
              YA. / STOREFRONT CONCEPT
            </span>

            <span className={styles.placeholderTitle}>
              {store.title}
            </span>

            <span className={styles.placeholderCategory}>
              {store.category}
            </span>

            <span
              className={styles.placeholderGrid}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </span>
          </span>
        )}
      </span>

      <span className={styles.storeCardFooter}>
        <span>{store.title}</span>

        <span className={styles.storeCategory}>
          {store.category}
        </span>
      </span>
    </button>
  );
}
