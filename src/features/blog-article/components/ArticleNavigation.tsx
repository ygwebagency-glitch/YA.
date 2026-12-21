"use client";

import type { BlogArticle } from "@/types/blog";

import {
  List,
  ChevronDown,
} from "lucide-react";

import {
  useArticleProgress,
} from "../hooks/useArticleProgress";

import {
  getArticleSectionId,
} from "../article.utils";

import ArticleShare from "./ArticleShare";

import styles from "../article.module.css";

export default function ArticleNavigation({
  article,
  preview,
}: {
  article: BlogArticle;
  preview: boolean;
}) {
  const { progress, active } =
    useArticleProgress(article.sections.length);

  return (
    <aside className={styles.navigation}>
      <div className={styles.progressPanel}>
        <div className={styles.progressLabel}>
          <span>Reading progress</span>
          <strong>{progress}%</strong>
        </div>

        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-label="Article reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <span
            style={{
              transform: `scaleX(${progress / 100})`,
            }}
          />
        </div>
      </div>

      <details
        className={styles.contents}
        open
      >
        <summary>
          <List size={18} />

          <span>On this page</span>

          <ChevronDown
            className={styles.chevron}
            size={16}
          />
        </summary>

        <nav aria-label="Article contents">
          {article.sections.map(
            (section, index) => (
              <a
                key={section.id}
                href={`#${getArticleSectionId(index)}`}
                aria-current={
                  active === index
                    ? "location"
                    : undefined
                }
              >
                <small>
                  {String(index + 1).padStart(2, "0")}
                </small>

                {section.heading}
              </a>
            )
          )}
        </nav>
      </details>

      {!preview && (
        <ArticleShare title={article.title} />
      )}
    </aside>
  );
}