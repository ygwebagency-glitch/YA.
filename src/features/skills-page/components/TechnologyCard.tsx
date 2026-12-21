"use client";

import {
  useId,
  useState,
} from "react";

import type {
  CSSProperties,
} from "react";

import Image from "next/image";
import EbayBagIcon from "@/icons/EbayBagIcon";

import {
  ArrowUpRight,
  Check,
  Minus,
} from "lucide-react";

import type {
  SkillItem,
} from "@/types/skills";

import styles from "../skills-page.module.css";

export default function TechnologyCard({
  skill,
}: {
  skill: SkillItem;
}) {
  const [expanded, setExpanded] =
    useState(false);

  const [failed, setFailed] =
    useState(false);

  const prefix = useId();

  const headingId = `${prefix}-heading`;
  const detailsId = `${prefix}-details`;

  const customStyle = {
    "--technology-color":
      skill.brandColor || "#e8845c",
  } as CSSProperties;

  return (
    <article
      className={styles.technologyCard}
      aria-labelledby={headingId}
      data-technology={skill.id}
      data-expanded={expanded}
      style={customStyle}
    >
      <div className={styles.technologyTop}>
        <div className={styles.logoFrame}>
          {skill.id === "ebay" ? (
            <EbayBagIcon size={44} />
          ) : skill.icon && !failed ? (
            <Image
              src={skill.icon}
              alt=""
              width={44}
              height={44}
              unoptimized
              className={styles.logo}
              onError={() => setFailed(true)}
            />
          ) : (
            <span
              className={styles.logoFallback}
              aria-hidden="true"
            >
              {skill.fallbackLabel}
            </span>
          )}
        </div>

        <button
          type="button"
          className={styles.expandButton}
          aria-label={
            expanded
              ? `Hide ${skill.name} details`
              : `Explore ${skill.name} details`
          }
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={() =>
            setExpanded(current => !current)
          }
        >
          {expanded ? (
            <Minus
              size={21}
              aria-hidden="true"
            />
          ) : (
            <ArrowUpRight
              size={21}
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      <p className={styles.categoryLabel}>
        {skill.categoryLabel}
      </p>

      <h3 id={headingId}>{skill.name}</h3>

      <p className={styles.technologyDescription}>
        {skill.description}
      </p>

      <div
        id={detailsId}
        className={styles.detailsPanel}
        data-expanded={expanded}
        aria-hidden={!expanded}
      >
        <div className={styles.detailsInner}>
          <div className={styles.detailsContent}>
            <h4>Practical applications</h4>

            <ul>
              {skill.applications.map(application => (
                <li key={application}>
                  <Check
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                  <span>{application}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={styles.detailsButton}
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() =>
          setExpanded(current => !current)
        }
      >
        {expanded
          ? "Hide applications"
          : "Explore applications"}

        {expanded ? (
          <Minus size={15} aria-hidden="true" />
        ) : (
          <ArrowUpRight
            size={15}
            aria-hidden="true"
          />
        )}
      </button>
    </article>
  );
}
