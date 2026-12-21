import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import styles from "./before-after.module.css";

interface ComparisonHandleProps {
  position: number;
}

export default function ComparisonHandle({
  position,
}: ComparisonHandleProps) {
  return (
    <div
      className={styles.handleTrack}
      style={{
        left: `${position}%`,
      }}
      aria-hidden="true"
    >
      <div className={styles.handle}>
        <ChevronLeft
          size={18}
          strokeWidth={1.8}
        />

        <ChevronRight
          size={18}
          strokeWidth={1.8}
        />
      </div>
    </div>
  );
}
