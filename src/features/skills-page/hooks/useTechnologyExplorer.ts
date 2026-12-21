"use client";

import {
  useMemo,
  useState,
} from "react";

import type {
  SkillItem,
  SkillFilterId,
} from "@/types/skills";

export function useTechnologyExplorer(
  skills: readonly SkillItem[]
) {
  const [query, setQuery] = useState("");

  const [category, setCategory] =
    useState<SkillFilterId>("all");

  const counts = useMemo(() => ({
    all: skills.length,

    ecommerce: skills.filter(
      skill => skill.category === "ecommerce"
    ).length,

    frontend: skills.filter(
      skill => skill.category === "frontend"
    ).length,

    animation: skills.filter(
      skill => skill.category === "animation"
    ).length,

    tools: skills.filter(
      skill => skill.category === "tools"
    ).length,
  }), [skills]);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return skills.filter(skill => {
      const matchesCategory =
        category === "all" ||
        skill.category === category;

      const searchable = [
        skill.name,
        skill.categoryLabel,
        skill.description,
        ...skill.applications,
      ].join(" ").toLowerCase();

      return (
        matchesCategory &&
        searchable.includes(search)
      );
    });
  }, [skills, query, category]);

  function reset() {
    setQuery("");
    setCategory("all");
  }

  return {
    query,
    category,
    counts,
    filtered,
    setQuery,
    setCategory,
    reset,
  };
}