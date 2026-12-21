"use client";

import {
  useCallback,
  useState,
} from "react";

export function useProjectList() {
  const [expandedId, setExpandedId] =
    useState<string | null>(null);

  const [hoveredId, setHoveredId] =
    useState<string | null>(null);

  const toggleProject = useCallback(
    (id: string) => {
      setExpandedId((previous) =>
        previous === id ? null : id
      );
    },
    []
  );

  const closeProject = useCallback(() => {
    setExpandedId(null);
  }, []);

  const hoverProject = useCallback(
    (id: string | null) => {
      setHoveredId(id);
    },
    []
  );

  return {
    expandedId,
    hoveredId,
    toggleProject,
    closeProject,
    hoverProject,
  };
}
