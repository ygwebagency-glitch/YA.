import type {
  ProcessCardSide,
  ProcessStep,
} from "@/types/process";

export interface ProcessPoint {
  x: number;
  y: number;
}

export function getProcessCardSide(
  index: number
): ProcessCardSide {
  return index % 2 === 0
    ? "left"
    : "right";
}

export function normalizeProcessProgress(
  progress: number
): number {
  if (!Number.isFinite(progress)) {
    return 0;
  }

  return Math.min(
    1,
    Math.max(0, progress)
  );
}

export function getProcessStepNumber(
  index: number
): string {
  return String(index + 1).padStart(2, "0");
}

export function prepareProcessSteps(
  steps: ProcessStep[]
): ProcessStep[] {
  return steps
    .filter((step) => step.enabled)
    .sort((first, second) => first.order - second.order);
}

export function createProcessCurve(
  points: ProcessPoint[]
): string {
  if (points.length === 0) {
    return "";
  }

  const first = points[0];

  let path = `M ${first.x} ${first.y}`;

  for (
    let index = 1;
    index < points.length;
    index += 1
  ) {
    const previous = points[index - 1];
    const current = points[index];

    const middleY =
      (previous.y + current.y) / 2;

    path +=
      ` C ${previous.x} ${middleY}` +
      ` ${current.x} ${middleY}` +
      ` ${current.x} ${current.y}`;
  }

  return path;
}