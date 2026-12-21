"use client";

import { Mouse } from "lucide-react";
import type { ServiceItem } from "@/types/services";

import ServicesProgress from "./ServicesProgress";
import ServiceNavigationItem from "./ServiceNavigationItem";

import styles from "./services-navigation.module.css";

interface ServicesNavigationProps {
  services: ServiceItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export default function ServicesNavigation({
  services,
  activeIndex,
  onSelect,
}: ServicesNavigationProps) {
  if (services.length === 0) {
    return null;
  }

  return (
    <nav
      className={styles.navigation}
      aria-label="Explore services"
      data-services-navigation
    >
      <ServicesProgress
        activeIndex={activeIndex}
        total={services.length}
      />

      <div className={styles.introduction}>
        <h3 className={styles.heading}>
          What I can do
          <span> for you.</span>
        </h3>

        <p className={styles.description}>
          Explore my services and find the right
          solution for your digital project.
        </p>
      </div>

      <ul className={styles.navigationList}>
        {services.map((service, index) => (
          <li
            key={service.id}
            className={styles.listItem}
          >
            <ServiceNavigationItem
              service={service}
              active={activeIndex === index}
              onSelect={() => onSelect(index)}
            />
          </li>
        ))}
      </ul>

      <div className={styles.scrollHint}>
        <span className={styles.scrollIcon}>
          <Mouse
            size={19}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </span>

        <span>Scroll to explore services</span>
      </div>
    </nav>
  );
}
