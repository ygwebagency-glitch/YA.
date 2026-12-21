"use client";

import {
  useState,
} from "react";

import Image from "next/image";

import {
  Quote,
  Star,
  UserRound,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import type {
  Testimonial,
} from "@/types/testimonials";

import {
  isValidRating,
  getSafeReviewSource,
} from "../review.utils";

import styles from "../testimonials-page.module.css";

export default function ReviewCard({
  item,
  preview = false,
}: {
  item: Testimonial;
  preview?: boolean;
}) {
  const [imageFailed, setImageFailed] =
    useState(false);

  const rating =
    !preview && isValidRating(item.rating)
      ? item.rating
      : null;

  const source =
    !preview
      ? getSafeReviewSource(item.sourceUrl)
      : null;

  const identity = [
    item.role,
    item.company,
  ].filter(Boolean).join(" / ");

  const localAvatar =
    item.avatar &&
    item.avatar.startsWith("/") &&
    !item.avatar.startsWith("//")
      ? item.avatar
      : null;

  return (
    <article className={styles.reviewCard}>
      <div className={styles.reviewTop}>
        <Quote
          size={34}
          strokeWidth={1.2}
          aria-hidden="true"
          className={styles.quoteIcon}
        />

        {preview ? (
          <span className={styles.micro}>
            DESIGN PREVIEW
          </span>
        ) : (
          item.verified && (
            <span className={styles.verified}>
              <ShieldCheck
                size={16}
                aria-hidden="true"
              />
              Verified feedback
            </span>
          )
        )}
      </div>

      {rating !== null && (
        <div
          className={styles.rating}
          role="img"
          aria-label={`${rating} out of 5 stars`}
        >
          {Array.from(
            { length: 5 },
            (_, index) => (
              <Star
                key={index}
                size={17}
                strokeWidth={1.5}
                fill={
                  index < rating
                    ? "currentColor"
                    : "none"
                }
                aria-hidden="true"
              />
            )
          )}

          <span>{rating}/5</span>
        </div>
      )}

      <blockquote className={styles.quote}>
        <p>{item.quote}</p>
      </blockquote>

      <div className={styles.reviewBottom}>
        <div className={styles.identity}>
          <span className={styles.avatar}>
            {!preview &&
            localAvatar &&
            !imageFailed ? (
              <Image
                src={localAvatar}
                alt=""
                width={48}
                height={48}
                className={styles.avatarImage}
                onError={() =>
                  setImageFailed(true)
                }
              />
            ) : (
              <UserRound
                size={24}
                strokeWidth={1.4}
                aria-hidden="true"
              />
            )}
          </span>

          <div className={styles.identityText}>
            <h3>{item.name}</h3>

            {identity && <p>{identity}</p>}
          </div>
        </div>

        <div className={styles.reviewMeta}>
          {item.project && (
            <span className={styles.projectTag}>
              {item.project}
            </span>
          )}

          {source && (
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sourceLink}
            >
              View source

              <ArrowUpRight
                size={15}
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}