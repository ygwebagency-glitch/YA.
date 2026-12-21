export type InboxErrorCode =
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "SERVICE_UNAVAILABLE";

export class InboxError extends Error {
  constructor(
    public readonly code: InboxErrorCode,
    message: string
  ) {
    super(message);
    this.name = "InboxError";
  }
}