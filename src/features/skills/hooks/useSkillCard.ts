"use client";

import {
  useState,
  type PointerEvent,
  type KeyboardEvent,
} from "react";

export function useSkillCard() {
  const [hovered, setHovered] =
    useState(false);

  const [pinned, setPinned] =
    useState(false);

  const [dismissed, setDismissed] =
    useState(false);

  const flipped =
    pinned || (hovered && !dismissed);

  function handlePointerEnter(
    event: PointerEvent<HTMLElement>
  ) {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches
    ) {
      return;
    }

    setHovered(true);
    setDismissed(false);
  }

  function handlePointerLeave() {
    setHovered(false);
    setDismissed(false);
  }

  function closeCard() {
    setPinned(false);
    setDismissed(true);
  }

  function toggleCard() {
    if (flipped) {
      closeCard();
      return;
    }

    setPinned(true);
    setDismissed(false);
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLElement>
  ) {
    if (
      event.key === "Escape" &&
      flipped
    ) {
      event.preventDefault();
      event.stopPropagation();

      closeCard();
    }
  }

  return {
    flipped,
    toggleCard,
    closeCard,
    handlePointerEnter,
    handlePointerLeave,
    handleKeyDown,
  };
}
