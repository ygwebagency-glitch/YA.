"use client";

import {
  useCallback,
  useState,
} from "react";

import {
  workConfig,
} from "../work.config";

export function useImageComparison(
  initialPosition: number =
    workConfig.comparison.initialPosition
) {
  const clamp = useCallback(
    (value: number) =>
      Math.min(
        workConfig.comparison.maximum,
        Math.max(
          workConfig.comparison.minimum,
          value
        )
      ),
    []
  );

  const [position, setPosition] = useState(
    () => clamp(initialPosition)
  );

  const updatePosition = useCallback(
    (value: number) => {
      if (Number.isFinite(value)) {
        setPosition(clamp(value));
      }
    },
    [clamp]
  );

  const resetPosition = useCallback(() => {
    setPosition(clamp(initialPosition));
  }, [clamp, initialPosition]);

  return {
    position,
    updatePosition,
    resetPosition,
  };
}
