"use client";

import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/types/services";
import styles from "./services-navigation.module.css";

interface ServiceNavigationItemProps {
  service: ServiceItem;
  active: boolean;
  onSelect: () => void;
}

export default function ServiceNavigationItem({
  service,
  active,
  onSelect,
}: ServiceNavigationItemProps) {
  return (
    <button
      type="button"
      className={styles.navigationItem}
      data-active={active}
      data-service-navigation-item
      data-service-id={service.id}
      aria-pressed={active}
      onClick={onSelect}
      data-cursor="hover"
    >
      <span className={styles.itemNumber}>
        {service.number}
      </span>

      <span className={styles.itemContent}>
        <span className={styles.itemTitle}>
          {service.title}
        </span>

        <span className={styles.itemCategory}>
          {service.category}
        </span>
      </span>

      <span
        className={styles.itemArrow}
        aria-hidden="true"
      >
        <ArrowUpRight size={17} strokeWidth={1.7} />
      </span>
    </button>
  );
}
