"use client";

import type { CSSProperties } from "react";
import type { ServiceItem } from "@/types/services";

import ServiceCard from "./ServiceCard";
import styles from "./services-stack.module.css";

interface ServiceStackItemProps {
  service: ServiceItem;
  index: number;
  total: number;
  activeIndex: number;
  registerItem: (
    index: number,
    element: HTMLDivElement | null
  ) => void;
}

export default function ServiceStackItem({
  service,
  index,
  total,
  activeIndex,
  registerItem,
}: ServiceStackItemProps) {
  const active = index === activeIndex;

  const position =
    index < activeIndex
      ? "previous"
      : active
        ? "active"
        : "upcoming";

  const stackVariables = {
    "--stack-index": index,
    "--stack-total": total,
  } as CSSProperties;

  return (
    <div
      ref={(element) => {
        registerItem(index, element);
      }}
      className={styles.stackItem}
      style={stackVariables}
      data-service-stack-item
      data-stack-position={position}
      data-stack-index={index}
    >
      <div
        className={styles.cardLayer}
        data-service-card-layer
      >
        <ServiceCard
          service={service}
          index={index}
          total={total}
          active={active}
        />
      </div>
    </div>
  );
}
