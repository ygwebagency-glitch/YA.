"use client";

import {
  useRef,
  type ReactNode,
} from "react";

import {
  useServicesAnimations,
} from "../hooks/useServicesAnimations";

interface ServicesMotionProps {
  children: ReactNode;
  className?: string;
}

export default function ServicesMotion({
  children,
  className,
}: ServicesMotionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useServicesAnimations(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="services"
      className={className}
      aria-labelledby="services-heading"
      data-services-section
    >
      {children}
    </section>
  );
}
