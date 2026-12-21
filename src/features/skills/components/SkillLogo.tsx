"use client";

import { useState } from "react";
import Image from "next/image";

import type { SkillItem } from "@/types/skills";
import EbayBagIcon from "@/icons/EbayBagIcon";

import styles from "./skill-card.module.css";

interface SkillLogoProps {
  skill: SkillItem;
}

export default function SkillLogo({
  skill,
}: SkillLogoProps) {
  const [failedSource, setFailedSource] =
    useState<string | null>(null);

  const showImage =
    Boolean(skill.icon) &&
    failedSource !== skill.icon;

  return (
    <span
      className={styles.logo}
      aria-hidden="true"
    >
      {skill.id === "ebay" ? (
        <EbayBagIcon size={24} />
      ) : showImage && skill.icon ? (
        <Image
          src={skill.icon}
          alt=""
          width={48}
          height={48}
          unoptimized
          draggable={false}
          className={styles.logoImage}
          onError={() =>
            setFailedSource(skill.icon)
          }
        />
      ) : (
        <span
          className={styles.logoFallback}
          style={{
            color: skill.brandColor,
          }}
        >
          {skill.fallbackLabel}
        </span>
      )}
    </span>
  );
}
