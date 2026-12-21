"use client";
import { useHeroScrollReplay } from "@/hooks/useHeroScrollReplay";


import type { ReactNode } from "react";

import useHeroEntrance from
  "@/hooks/useHeroEntrance";

interface HeroEntranceProps {
  children: ReactNode;
  className?: string;
}

export default function HeroEntrance({
  children,
  className,
}: HeroEntranceProps) {
  const rootRef = useHeroEntrance();

  useHeroScrollReplay();

  return (
    <section
      ref={rootRef}
      id="hero"
      className={className}
      aria-labelledby="hero-heading"
      data-hero-section
    >
      {children}
    </section>
  );
}

