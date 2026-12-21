import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { Code2 } from "lucide-react";

import {
  aboutPageContent,
} from "@/content/about-page";

import styles from "../about-page.module.css";

export default function AboutPortrait() {
  const { portrait, workspace } = aboutPageContent;

  const hasWorkspace = existsSync(
    join(
      process.cwd(),
      "public",
      workspace.src.replace(/^\//, "")
    )
  );

  return (
    <figure className={styles.portrait}>
      <div className={styles.portraitMedia}>
        {portrait.src ? (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            sizes="(max-width: 1023px) 90vw, 480px"
            preload
            quality={90}
            className={styles.portraitImage}
          />
        ) : hasWorkspace ? (
          <Image
            src={workspace.src}
            alt={workspace.alt}
            fill
            sizes="(max-width: 1023px) 90vw, 480px"
            preload
            quality={75}
            className={styles.workspaceImage}
          />
        ) : (
          <div
            className={styles.portraitFallback}
            aria-hidden="true"
          >
            <Code2 size={80} strokeWidth={1} />
          </div>
        )}

        <div
          className={styles.portraitOverlay}
          aria-hidden="true"
        />

        <span
          className={styles.portraitMark}
          aria-hidden="true"
        >
          YA.
        </span>

        <div className={styles.identityCard}>
          <span className={styles.identityLabel}>
            E-COMMERCE SPECIALIST
          </span>

          <strong>Yousaf Abbas</strong>

          <span>
            Shopify &amp; eBay E-commerce Specialist
          </span>
        </div>
      </div>

      {!portrait.src && hasWorkspace && (
        <figcaption className={styles.imageCaption}>
          Illustrative workspace image.
        </figcaption>
      )}
    </figure>
  );
}
