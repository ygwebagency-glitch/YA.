"use client";

import type { ServiceItem } from "@/types/services";

import ServicesLayout from "./ServicesLayout";
import ServicesNavigation from "./ServicesNavigation";
import ServicesStack from "./ServicesStack";

import {
  useServicesNavigation,
} from "../hooks/useServicesNavigation";

import {
  useServicesStack,
} from "../hooks/useServicesStack";

import styles from "./services-stack.module.css";

interface ServicesExplorerProps {
  services: ServiceItem[];
}

export default function ServicesExplorer({
  services,
}: ServicesExplorerProps) {
  const {
    activeIndex,
    selectService,
  } = useServicesNavigation(services);

  const {
    stackRef,
    registerItem,
    selectCard,
  } = useServicesStack({
    total: services.length,
    activeIndex,
    onActiveChange: selectService,
  });

  if (services.length === 0) {
    return null;
  }

  return (
    <div
      className={styles.explorer}
      data-services-explorer
    >
      <ServicesLayout
        navigation={
          <ServicesNavigation
            services={services}
            activeIndex={activeIndex}
            onSelect={selectCard}
          />
        }
      >
        <ServicesStack
          services={services}
          activeIndex={activeIndex}
          stackRef={stackRef}
          registerItem={registerItem}
          onSelect={selectCard}
        />
      </ServicesLayout>
    </div>
  );
}
