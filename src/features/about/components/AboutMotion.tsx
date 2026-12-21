"use client";

import type { ReactNode } from "react";

import {
  useAboutAnimations,
} from "@/hooks/useAboutAnimations";

interface AboutMotionProps {
  children: ReactNode;
  className?: string;
}

export default function AboutMotion({
  children,
  className,
}: AboutMotionProps) {
  const sectionRef = useAboutAnimations();

  return (
    <section
      ref={sectionRef}
      id="about"
      className={className}
      aria-labelledby="about-heading"
      data-about-section
    >
      {children}
    </section>
  );
}
