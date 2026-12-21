"use client";

import {
  useCallback,
  useMemo,
  useState,
} from "react";

import type {
  SkillFilterId,
  SkillItem,
  SkillRow,
} from "@/types/skills";

export function useSkillsFilters(
  skills: SkillItem[]
) {
  const [activeFilter, setActiveFilter] =
    useState<SkillFilterId>("all");

  const activeSkills = useMemo(
    () =>
      skills
        .filter((skill) => skill.enabled)
        .sort((a, b) => a.order - b.order),
    [skills]
  );

  const counts = useMemo<
    Record<SkillFilterId, number>
  >(() => {
    const result: Record<SkillFilterId, number> = {
      all: activeSkills.length,
      ecommerce: 0,
      frontend: 0,
      animation: 0,
      tools: 0,
    };

    for (const skill of activeSkills) {
      result[skill.category] += 1;
    }

    return result;
  }, [activeSkills]);

  const filteredSkills = useMemo(
    () =>
      activeFilter === "all"
        ? activeSkills
        : activeSkills.filter(
            (skill) =>
              skill.category === activeFilter
          ),
    [activeSkills, activeFilter]
  );

  const groupedSkills = useMemo<
    Record<SkillRow, SkillItem[]>
  >(() => {
    const rows: Record<SkillRow, SkillItem[]> = {
      1: [],
      2: [],
      3: [],
    };

    for (const skill of filteredSkills) {
      rows[skill.row].push(skill);
    }

    return rows;
  }, [filteredSkills]);

  const selectFilter = useCallback(
    (filter: SkillFilterId) => {
      setActiveFilter(filter);
    },
    []
  );

  const resetFilter = useCallback(() => {
    setActiveFilter("all");
  }, []);

  return {
    activeFilter,
    activeSkills,
    filteredSkills,
    groupedSkills,
    counts,
    total: filteredSkills.length,
    totalAvailable: activeSkills.length,
    selectFilter,
    resetFilter,
  };
}
