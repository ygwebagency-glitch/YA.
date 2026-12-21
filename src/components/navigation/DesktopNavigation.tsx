
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActiveNavigation } from "@/hooks/useActiveNavigation";

import {
  navigationItems,
} from "@/config/navigation";

import styles from "./navbar.module.css";

export default function DesktopNavigation() {
  const pathname = usePathname();

  const activeHref = useActiveNavigation();

  return (
    <nav
      className={styles.desktopNavigation}
      aria-label="Main navigation"
    >
      <ul className={styles.navigationList}>
        {navigationItems.map((item) => {
          const active = activeHref === item.href;
          const currentPage =
            pathname === item.href.split("?")[0];

          return (
            <li
              key={item.id}
              className={styles.navigationItem}
            >
              <Link
                href={item.href}
                className={[
                  styles.navigationLink,
                  active ? styles.activeLink : "",
                ].join(" ")}
                aria-current={
                  active
                    ? currentPage
                      ? "page"
                      : "location"
                    : undefined
                }
              >
                <span className={styles.linkLabel}>
                  {item.label}
                </span>

                <span
                  className={styles.activeDot}
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
