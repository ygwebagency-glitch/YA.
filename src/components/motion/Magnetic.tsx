"use client";

import type { ReactNode } from "react";

import useMagnetic from "@/hooks/useMagnetic";

import styles from "./magnetic.module.css";

interface MagneticProps {
  children: ReactNode;
  className?: string;
}

export default function Magnetic({
  children,
  className,
}: MagneticProps) {
  const rootRef =
    useMagnetic<HTMLDivElement>();

  return (
    <div
      ref={rootRef}
      className={[
        styles.root,
        className,
      ].filter(Boolean).join(" ")}
    >
      <div
        className={styles.target}
        data-magnetic-target
      >
        {children}
      </div>
    </div>
  );
}
