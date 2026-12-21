
import Link from "next/link";

import {
  navigationCTA,
} from "@/config/navigation";

import ArrowUpRightIcon from "@/icons/ArrowUpRightIcon";

import styles from "./navbar.module.css";

export default function NavbarCTA() {
  return (
    <Link
      href={navigationCTA.href}
      className={styles.cta}
    >
      <span>{navigationCTA.label}</span>

      <ArrowUpRightIcon
        className={styles.ctaIcon}
      />
    </Link>
  );
}
