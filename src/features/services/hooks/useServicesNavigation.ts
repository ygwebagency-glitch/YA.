"use client";

import { useCallback, useState } from "react";
import type { ServiceItem } from "@/types/services";

export function useServicesNavigation(
  services: ServiceItem[]
) {
  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const selectedIndex = services.findIndex(
    (service) => service.id === selectedId
  );

  const activeIndex =
    services.length === 0
      ? -1
      : Math.max(0, selectedIndex);

  const activeService =
    activeIndex >= 0
      ? services[activeIndex]
      : undefined;

  const selectService = useCallback(
    (index: number) => {
      if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= services.length
      ) {
        return;
      }

      setSelectedId(services[index].id);
    },
    [services]
  );

  const progress =
    services.length > 0
      ? ((activeIndex + 1) / services.length) * 100
      : 0;

  return {
    activeIndex,
    activeService,
    selectService,
    progress,
  };
}
