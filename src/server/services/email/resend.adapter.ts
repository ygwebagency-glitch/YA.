import "server-only";

import { z } from "zod";

import {
  getEmailConfiguration,
} from "./email.config";

import type {
  EmailDeliveryInput,
  EmailDeliveryResult,
} from "./email.types";

const emailSchema = z.object({
  to: z.string().email().max(254),
  subject: z.string().trim().min(1).max(200)
    .refine(value => !/[\r\n]/.test(value)),
  text: z.string().trim().min(1).max(20000),
  idempotencyKey: z.string()
    .min(1)
    .max(256)
    .regex(/^[a-zA-Z0-9:_-]+$/),
}).strict();

const responseSchema = z.object({
  id: z.string().min(1),
});

export async function deliverEmail(
  rawInput: EmailDeliveryInput
): Promise<EmailDeliveryResult> {
  const input = emailSchema.parse(rawInput);
  const config = getEmailConfiguration();

  if (!config) {
    return {
      status: "UNAVAILABLE",
    };
  }

  try {
    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": input.idempotencyKey,
        },
        body: JSON.stringify({
          from: config.from,
          to: [input.to],
          subject: input.subject,
          text: input.text,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!response.ok) {
      if (
        response.status >= 500 ||
        response.status === 408
      ) {
        return {
          status: "UNKNOWN",
        };
      }

      return {
        status: "REJECTED",
        retryable: response.status === 429,
      };
    }

    const result = responseSchema.safeParse(
      await response.json()
    );

    if (!result.success) {
      return {
        status: "UNKNOWN",
      };
    }

    return {
      status: "ACCEPTED",
      providerMessageId: result.data.id,
    };
  } catch {
    return {
      status: "UNKNOWN",
    };
  }
}