import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Download,
  FileText,
} from "lucide-react";

import type {
  AboutContentData,
  AboutImage,
} from "@/types/about";

import baseStyles from "../about.module.css";
import styles from "./about-resume.module.css";

interface AboutResumeProps {
  resume: AboutContentData["resume"];
  image: AboutImage;
}

export default function AboutResume({
  resume,
  image,
}: AboutResumeProps) {
  const canDownload = Boolean(
    resume.enabled && resume.file
  );

  return (
    <article
      className={`${baseStyles.card} ${styles.resumeCard}`}
      data-about-reveal
    >
      <div className={styles.imageArea}>
        <div data-about-image-reveal>
<Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 767px) 90vw, 480px"
          className={styles.developmentImage}
          loading="lazy"
        />
</div>

        <div
          className={styles.imageOverlay}
          aria-hidden="true"
        />

        <div className={styles.imageHeader}>
          <span>03 / DEVELOPMENT</span>
          <span aria-hidden="true">YA.</span>
        </div>

        <div className={styles.imageCaption}>
          <span className={styles.captionLine} />

          <span>
            Ideas into experiences.
          </span>
        </div>
      </div>

      <div className={styles.content}>
        <div
          className={styles.contentGlow}
          aria-hidden="true"
        />

        <div className={styles.cardHeader}>
          <span className={styles.documentIcon}>
            <FileText
              size={24}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </span>

          <span className={styles.cardIndex}>
            PROFESSIONAL PROFILE
          </span>
        </div>

        <span className={styles.eyebrow}>
          Professional background
        </span>

        <h3 className={styles.title}>
          {resume.title}
        </h3>

        <p className={styles.description}>
          {resume.description}
        </p>

        <div className={styles.divider} />

        <div className={styles.actions}>
          <Link
            href="/contact?mode=brief"
            className={styles.primaryButton}
            data-cursor="hover"
          >
            <span>Let&apos;s Talk</span>

            <ArrowUpRight
              size={18}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </Link>

          {canDownload && resume.file ? (
            <a
              href={resume.file}
              download
              className={styles.secondaryButton}
              data-cursor="hover"
            >
              <Download
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              <span>Download CV</span>
            </a>
          ) : (
            <span className={styles.unavailableButton}>
              <FileText
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              <span>Resume coming soon</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

