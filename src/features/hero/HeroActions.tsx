import Link from "next/link";

import Magnetic from
  "@/components/motion/Magnetic";

import ArrowUpRightIcon from
  "@/icons/ArrowUpRightIcon";

import type { HeroAction } from
  "@/types/hero";

import styles from "./hero.module.css";

interface HeroActionsProps {
  primary: HeroAction;
  secondary: HeroAction;
}

export default function HeroActions({
  primary,
  secondary,
}: HeroActionsProps) {
  return (
    <div
      className={styles.actions}
      data-hero-reveal data-hero-actions
    >
      <Magnetic>
        <Link
          href={primary.href}
          className={styles.primaryButton}
          data-cursor="hover"
        >
          <span className={styles.buttonInner}>
            <span>{primary.label}</span>

            <ArrowUpRightIcon
              className={styles.buttonIcon}
            />
          </span>
        </Link>
      </Magnetic>

      <Magnetic>
        <Link
          href={secondary.href}
          className={styles.secondaryButton}
          data-cursor="hover"
        >
          <span className={styles.buttonInner}>
            <span>{secondary.label}</span>

            <ArrowUpRightIcon
              className={styles.buttonIcon}
            />
          </span>
        </Link>
      </Magnetic>
    </div>
  );
}

