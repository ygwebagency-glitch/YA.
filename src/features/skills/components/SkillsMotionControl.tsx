"use client";

import { Pause, Play } from "lucide-react";

import styles from "./skills-marquee.module.css";

interface SkillsMotionControlProps {
  paused: boolean;
  onToggle: () => void;
}

export default function SkillsMotionControl({
  paused,
  onToggle,
}: SkillsMotionControlProps) {
  return (
    <button
      type="button"
      className={styles.motionControl}
      aria-pressed={paused}
      aria-label="Pause technology motion"
      onClick={onToggle}
    >
      {paused ? (
        <Play size={14} aria-hidden="true" />
      ) : (
        <Pause size={14} aria-hidden="true" />
      )}

      <span>
        {paused ? "Resume motion" : "Pause motion"}
      </span>
    </button>
  );
}

