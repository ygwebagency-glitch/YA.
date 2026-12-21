
import type { Ref } from "react";

import styles from "./mobile-navigation.module.css";

interface MobileMenuButtonProps {
  open: boolean;
  onClick: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
}

export default function MobileMenuButton({
  open,
  onClick,
  buttonRef,
}: MobileMenuButtonProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className={[
        styles.menuButton,
        open ? styles.menuButtonOpen : "",
      ].join(" ")}
      aria-label={
        open
          ? "Close navigation menu"
          : "Open navigation menu"
      }
      aria-expanded={open}
      aria-controls="ya-mobile-menu"
      onClick={onClick}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          className={styles.menuLineTop}
          d="M5 8H19"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        <path
          className={styles.menuLineBottom}
          d="M5 16H19"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
