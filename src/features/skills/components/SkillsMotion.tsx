"use client";

import {
  useRef,
  type ReactNode,
} from "react";

import {
  useSkillsAnimations,
} from "../hooks/useSkillsAnimations";

import "../skills-motion.css";

interface SkillsMotionProps {
  children: ReactNode;
  className?: string;
  animationKey?: string;
}

export default function SkillsMotion({
  children,
  className,
  animationKey = "all",
}: SkillsMotionProps) {
  const sectionRef =
    useRef<HTMLElement>(null);

  useSkillsAnimations(
    sectionRef,
    animationKey
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={className}
      aria-labelledby="skills-heading"
      data-skills-section
    >
      {children}
    </section>
  );
}
