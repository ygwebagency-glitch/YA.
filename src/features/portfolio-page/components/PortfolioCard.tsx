"use client";

import {
  useId,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronDown,
  PanelsTopLeft,
} from "lucide-react";

import type {
  ProjectItem,
} from "@/types/projects";

import {
  isProjectPublished,
} from "@/config/project-publication";

import styles from "../portfolio-page.module.css";

const statusLabels = {
  concept: "Concept Project",
  "in-progress": "In Progress",
  completed: "Completed Project",
};

export default function PortfolioCard({
  project,
  featured = false,
}: {
  project: ProjectItem;
  featured?: boolean;
}) {
  const [expanded, setExpanded] =
    useState(false);

  const [imageFailed, setImageFailed] =
    useState(false);

  const prefix = useId();

  const headingId = `${prefix}-heading`;
  const detailsId = `${prefix}-details`;

  const published =
    isProjectPublished(project.slug);

  return (
    <article
      aria-labelledby={headingId}
      data-featured={featured}
      className={styles.projectCard}
    >
      <div className={styles.projectMedia}>
        {!imageFailed && project.cover.src ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes={
              featured
                ? "(max-width: 767px) 92vw, 1200px"
                : "(max-width: 767px) 92vw, 600px"
            }
            quality={75}
            className={styles.projectImage}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            className={styles.imageFallback}
            aria-hidden="true"
          >
            <PanelsTopLeft
              size={64}
              strokeWidth={1}
            />
          </div>
        )}

        <div
          className={styles.mediaOverlay}
          aria-hidden="true"
        />

        <div className={styles.mediaTop}>
          <span className={styles.projectNumber}>
            / {project.number}
          </span>

          <span className={styles.status}>
            {statusLabels[project.status]}
          </span>
        </div>

        {featured && (
          <span className={styles.featuredLabel}>
            FEATURED PROJECT
          </span>
        )}
      </div>

      <div className={styles.cardContent}>
        <div className={styles.cardHeading}>
          <div>
            <p className={styles.eyebrow}>
              {project.categoryLabel}
            </p>

            <h3 id={headingId}>
              {project.title}
            </h3>
          </div>

          {published && (
            <Link
              href={`/work/${project.slug}`}
              aria-label={
                `View ${project.title} case study`
              }
              className={styles.cardArrow}
            >
              <ArrowUpRight
                size={24}
                aria-hidden="true"
              />
            </Link>
          )}
        </div>

        <p className={styles.subtitle}>
          {project.subtitle}
        </p>

        <p className={styles.description}>
          {project.description}
        </p>

        {project.cover.temporary && (
          <p className={styles.evidenceNote}>
            Illustrative reference imagery.
            Not a verified project screenshot.
          </p>
        )}

        <ul
          className={styles.technologies}
          aria-label="Project technologies"
        >
          {project.technologies
            .slice(0, 5)
            .map(item => (
              <li key={item}>{item}</li>
            ))}
        </ul>

        <div className={styles.cardActions}>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            className={styles.previewButton}
            onClick={() =>
              setExpanded(current => !current)
            }
          >
            {expanded
              ? "Close Preview"
              : "Quick Preview"}

            <ChevronDown
              size={17}
              aria-hidden="true"
              className={
                expanded
                  ? styles.rotated
                  : undefined
              }
            />
          </button>

          {published && (
            <Link
              href={`/work/${project.slug}`}
              className={styles.caseStudyLink}
            >
              View Case Study

              <ArrowUpRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          )}
        </div>

        <div
          id={detailsId}
          aria-hidden={!expanded}
          data-expanded={expanded}
          className={styles.previewPanel}
        >
          <div className={styles.previewInner}>
            <div className={styles.previewContent}>
              <h4>Project scope</h4>

              <ul>
                {project.services.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h4>Technologies</h4>

              <p>
                {project.technologies.join(" / ")}
              </p>

              {project.status === "concept" && (
                <p className={styles.evidenceNote}>
                  This project demonstrates a
                  proposed design or development
                  concept. No verified client
                  outcomes are claimed.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}