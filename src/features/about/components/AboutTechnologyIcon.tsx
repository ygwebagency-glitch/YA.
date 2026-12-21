"use client";

import { useState } from "react";
import Image from "next/image";
import { CodeXml } from "lucide-react";

import styles from "./about-capabilities.module.css";

interface AboutTechnologyIconProps {
  id: string;
  name: string;
}

const supportedIcons = new Set([
  "shopify",
  "react",
  "nextjs",
  "typescript",
  "gsap",
]);

export default function AboutTechnologyIcon({
  id,
  name,
}: AboutTechnologyIconProps) {
  const [failed, setFailed] = useState(false);

  if (id === "liquid") {
    return (
      <CodeXml
        className={styles.liquidIcon}
        size={30}
        strokeWidth={1.7}
        aria-hidden="true"
      />
    );
  }

  if (failed || !supportedIcons.has(id)) {
    return (
      <span
        className={styles.technologyFallback}
        aria-hidden="true"
      >
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <Image
      src={`/images/about/technologies/${id}.svg`}
      alt=""
      width={30}
      height={30}
      className={styles.technologyLogo}
      unoptimized
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
