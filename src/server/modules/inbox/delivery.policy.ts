import "server-only";

type DeliveryStatus =
  | "PENDING"
  | "SENT"
  | "DELIVERED"
  | "FAILED";

type MessageDirection =
  | "INBOUND"
  | "OUTBOUND"
  | "INTERNAL";

const transitions: Record<
  DeliveryStatus,
  readonly DeliveryStatus[]
> = {
  PENDING: ["SENT", "FAILED"],
  SENT: ["DELIVERED", "FAILED"],
  DELIVERED: [],
  FAILED: ["PENDING"],
};

export function canTransitionDelivery(
  direction: MessageDirection,
  current: DeliveryStatus,
  next: DeliveryStatus
): boolean {
  if (direction !== "OUTBOUND") {
    return false;
  }

  return transitions[current].includes(next);
}

export function requiresDeliveryEvidence(
  status: DeliveryStatus
): boolean {
  return (
    status === "SENT" ||
    status === "DELIVERED" ||
    status === "FAILED"
  );
}