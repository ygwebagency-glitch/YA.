"use client";

import {
  useRef,
  type ReactNode,
} from "react";

import {
  useWorkAnimations,
} from "../hooks/useWorkAnimations";

import "../work-motion.css";

interface WorkMotionProps {
  children: ReactNode;
  className?: string;
  animationKey?: string;
}

export default function WorkMotion({
  children,
  className,
  animationKey = "all",
}: WorkMotionProps) {
  const sectionRef =
    useRef<HTMLElement>(null);

  useWorkAnimations(
    sectionRef,
    animationKey
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      className={className}
      aria-labelledby="work-heading"
      data-work-section
    >
      {children}
    </section>
  );
}
