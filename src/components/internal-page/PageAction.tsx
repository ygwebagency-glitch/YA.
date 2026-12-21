import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type {
  InternalPageAction,
} from "@/types/internal-page";

import styles from "./internal-page.module.css";

export default function PageAction({
  label,
  href,
  variant = "primary",
}: InternalPageAction) {
  const className = [
    styles.action,
    variant === "primary"
      ? styles.primaryAction
      : styles.secondaryAction,
  ].join(" ");

  const content = (
    <>
      <span>{label}</span>
      <ArrowUpRight
        size={17}
        aria-hidden="true"
      />
    </>
  );

  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link
        href={href}
        className={className}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={className}
    >
      {content}
    </a>
  );
}