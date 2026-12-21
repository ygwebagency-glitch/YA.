import type { ReactNode } from "react";

import type {
  BreadcrumbItem,
  InternalPageHeroData,
} from "@/types/internal-page";

import PageAction from "./PageAction";
import PageReveal from "./PageReveal";

import styles from "./internal-page.module.css";

interface PageHeroProps {
  content: InternalPageHeroData;
  breadcrumbs: readonly BreadcrumbItem[];
  artwork?: ReactNode;
  align?: "left" | "center";
  typography?: "default" | "balanced";
  heroClassName?: string;
  contentClassName?: string;
  eyebrowClassName?: string;
  descriptionClassName?: string;
  actionsClassName?: string;
  titleClassName?: string;
  accentClassName?: string;
  breakAfterTitle?: boolean;
}

export default function PageHero({
  content,
  artwork,
  align = "left",
  typography = "default",
  heroClassName,
  contentClassName,
  eyebrowClassName,
  descriptionClassName,
  actionsClassName,
  titleClassName,
  accentClassName,
  breakAfterTitle = false,
}: PageHeroProps) {
  const balancedTypography =
    typography === "balanced";

  return (
    <header
      className={[
        styles.hero,
        heroClassName,
      ].filter(Boolean).join(" ")}
      aria-labelledby="internal-page-title"
    >
      <div
        className={styles.heroGlow}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <PageReveal
          className={[
            styles.heroLayout,
            artwork ? styles.heroSplit : "",
            align === "center"
              ? styles.heroCentered
              : "",
          ].filter(Boolean).join(" ")}
        >
          <div
            className={[
              styles.heroContent,
              contentClassName,
            ].filter(Boolean).join(" ")}
          >
            <p
              className={[
                styles.eyebrow,
                eyebrowClassName,
              ].filter(Boolean).join(" ")}
              data-internal-reveal
            >
              {content.eyebrow}
            </p>

            <h1
              id="internal-page-title"
              className={[
                styles.heroTitle,
                balancedTypography
                  ? styles.heroTitleBalanced
                  : "",
                titleClassName,
              ]
                .filter(Boolean)
                .join(" ")}
              data-internal-reveal
            >
              {content.title}

              {breakAfterTitle && (
                <br className={styles.heroTitleBreak} />
              )}

              {content.accent && (
                <span
                  className={[
                    styles.gradientText,
                    balancedTypography
                      ? styles.heroAccentBalanced
                      : "",
                    accentClassName,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {breakAfterTitle ? "" : " "}{content.accent}
                </span>
              )}
            </h1>

            <p
              className={[
                styles.heroDescription,
                descriptionClassName,
              ].filter(Boolean).join(" ")}
              data-internal-reveal
            >
              {content.description}
            </p>

            {Boolean(content.actions?.length) && (
              <div
                className={[
                  styles.actions,
                  actionsClassName,
                ].filter(Boolean).join(" ")}
                data-internal-reveal
              >
                {content.actions?.map(action => (
                  <PageAction
                    key={`${action.href}-${action.label}`}
                    {...action}
                  />
                ))}
              </div>
            )}
          </div>

          {artwork && (
            <div
              className={styles.heroArtwork}
              data-internal-reveal
            >
              {artwork}
            </div>
          )}
        </PageReveal>
      </div>
    </header>
  );
}
