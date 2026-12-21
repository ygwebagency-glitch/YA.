export interface EmailDeliveryInput {
  to: string;
  subject: string;
  text: string;
  idempotencyKey: string;
}

export type EmailDeliveryResult =
  | {
      status: "ACCEPTED";
      providerMessageId: string;
    }
  | {
      status: "UNAVAILABLE";
    }
  | {
      status: "REJECTED";
      retryable: boolean;
    }
  | {
      status: "UNKNOWN";
    };