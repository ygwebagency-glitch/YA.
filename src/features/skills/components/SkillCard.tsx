"use client";

import { useId, useState } from "react";

import {
  ArrowUpRight,
  X,
} from "lucide-react";

import type { SkillItem } from "@/types/skills";

import SkillLogo from "./SkillLogo";

import styles from "./compact-skill-card.module.css";

interface SkillCardProps {
  skill: SkillItem;
  decorative?: boolean;
}

export default function SkillCard({
  skill,
  decorative = false,
}: SkillCardProps) {
  const [open, setOpen] = useState(false);

  const detailsId = useId();

  const content = (
    <>
      <span className={styles.logo}>
        <SkillLogo skill={skill} />
      </span>

      <span className={styles.name}>
        {skill.name}
      </span>

      <ArrowUpRight
        className={styles.arrow}
        size={14}
        aria-hidden="true"
      />
    </>
  );

  if (decorative) {
    return (
      <div
        className={styles.card}
        aria-hidden="true"
        data-skill-clone
      >
        {content}
      </div>
    );
  }

  return (
    <article
      className={styles.wrapper}
      data-skill-card
      data-skill-id={skill.id}
    >
      <button
        type="button"
        className={styles.card}
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
          }
        }}
      >
        {content}
      </button>

      <div
        id={detailsId}
        className={styles.details}
        hidden={!open}
      >
        <div className={styles.detailsHeader}>
          <strong>{skill.name}</strong>

          <button
            type="button"
            className={styles.close}
            aria-label="Close technology details"
            onClick={() => setOpen(false)}
          >
            <X size={14} />
          </button>
        </div>

        <p>{skill.description}</p>

        <ul>
          {skill.applications.map((application) => (
            <li key={application}>
              {application}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}