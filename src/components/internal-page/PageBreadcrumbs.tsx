import Link from "next/link";
import { ChevronRight } from "lucide-react";

import type {
  BreadcrumbItem,
} from "@/types/internal-page";

import styles from "./internal-page.module.css";

interface PageBreadcrumbsProps {
  items: readonly BreadcrumbItem[];
}

export default function PageBreadcrumbs({
  items,
}: PageBreadcrumbsProps) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    ...items,
  ];

  return (
    <nav
      aria-label="Breadcrumb"
      className={styles.breadcrumbs}
    >
      <ol className={styles.breadcrumbList}>
        {breadcrumbs.map((item, index) => {
          const current =
            index === breadcrumbs.length - 1;

          return (
            <li
              key={`${item.label}-${index}`}
              className={styles.breadcrumbItem}
            >
              {index > 0 && (
                <ChevronRight
                  size={13}
                  aria-hidden="true"
                  className={styles.breadcrumbIcon}
                />
              )}

              {item.href && !current ? (
                <Link href={item.href}>
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={
                    current ? "page" : undefined
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}