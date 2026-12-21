"use client";

import type {
  SkillsContentData,
} from "@/types/skills";

import { useSkillsFilters } from "../hooks/useSkillsFilters";

import {
  homepageSkillRows,
} from "../homepage-skills.config";

import SkillsMotion from "./SkillsMotion";
import SkillsHeading from "./SkillsHeading";
import SkillsFilters from "./SkillsFilters";
import SkillsMarquee from "./SkillsMarquee";
import SkillCardGrid from "./SkillCardGrid";


import layout from "./skills-explorer.module.css";

interface SkillsExplorerProps {
  content: SkillsContentData;
}

export default function SkillsExplorer({
  content,
}: SkillsExplorerProps) {
  const {
    activeFilter,
    filteredSkills,
    counts,
    total,
    selectFilter,
  } = useSkillsFilters(content.skills);

  return (
    <SkillsMotion
      className={layout.section}
      animationKey={activeFilter}
    >
      <div
        className={layout.backgroundGlow}
        aria-hidden="true"
      />

      <div className={layout.container}>
        <SkillsHeading
          eyebrow={content.eyebrow}
          heading={content.heading}
          description={content.description}
          action={{ ...content.action, href: "#skills-results" }}
        />

        <SkillsFilters
          filters={content.filters}
          activeFilter={activeFilter}
          counts={counts}
          total={total}
          onSelect={selectFilter}
        />

        <div
          id="skills-results" className={layout.results}
          data-skills-results
        >
          {activeFilter === "all" ? (
            <SkillsMarquee
              skills={filteredSkills}
              rows={homepageSkillRows}
            />
          ) : (
            <SkillCardGrid
              skills={filteredSkills}
            />
          )}
        </div>

      </div>
    </SkillsMotion>
  );
}


