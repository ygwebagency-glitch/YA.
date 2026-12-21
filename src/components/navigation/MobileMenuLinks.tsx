"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems, secondaryNavigation } from "@/config/navigation";

import { useActiveNavigation } from "@/hooks/useActiveNavigation";

import ArrowUpRightIcon from "@/icons/ArrowUpRightIcon";

import styles from "./mobile-navigation.module.css";

const mobileNavigationItems = [
  ...navigationItems,
  ...secondaryNavigation.map((item, index) => ({
    ...item,
    number: String(
      navigationItems.length + index + 1
    ).padStart(2, "0"),
  })),
];

interface MobileMenuLinksProps {
  onNavigate: () => void;
}

export default function MobileMenuLinks({
  onNavigate,
}: MobileMenuLinksProps) {
  const pathname = usePathname();

  const activeHref = useActiveNavigation();

  return (
    <nav
      className={styles.navigation}
      aria-label="Mobile navigation"
    >
      <ul className={styles.navigationList}>
        {mobileNavigationItems.map((item) => {
          const active =
            activeHref === item.href;

          const currentPage =
            pathname === item.href.split("?")[0];

          return (
            <li
              key={item.id}
              className={styles.navigationItem}
              data-mobile-menu-item
            >
              <Link
                href={item.href}
                onClick={onNavigate}
                className={[
                  styles.navigationLink,
                  active
                    ? styles.activeLink
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={
                  active
                    ? currentPage
                      ? "page"
                      : "location"
                    : undefined
                }
              >
                <span
                  className={styles.linkNumber}
                >
                  {item.number}
                </span>

                <span
                  className={styles.linkLabel}
                >
                  {item.label}
                </span>

                <span
                  className={styles.linkIndicator}
                  aria-hidden="true"
                >
                  {active ? (
                    <span
                      className={styles.activeDot}
                    />
                  ) : (
                    <ArrowUpRightIcon
                      className={styles.linkArrow}
                    />
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}