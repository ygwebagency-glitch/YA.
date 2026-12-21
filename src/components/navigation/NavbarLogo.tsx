import Link from "next/link";

import styles from "./navbar.module.css";

interface NavbarLogoProps {
  onNavigate?: () => void;
}

export default function NavbarLogo({
  onNavigate,
}: NavbarLogoProps) {
  return (
    <Link
      href="/"
      className={styles.logo}
      aria-label="YA. — Yousaf Abbas, Home"
      onClick={onNavigate}
    >
      <span className={styles.logoText}>
        YA
        <span className={styles.logoDot}>
          .
        </span>
      </span>
    </Link>
  );
}