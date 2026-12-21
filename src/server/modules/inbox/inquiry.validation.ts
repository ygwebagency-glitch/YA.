import "server-only";

import { z } from "zod";

const identity = {
  requestId: z.string().uuid(),
  name: z.string().trim().min(2).max(120),
  email: z.string()
    .trim()
    .max(254)
    .email()
    .transform(value => value.toLowerCase()),
  company: z.string().trim().max(160).optional(),
};

const websiteSchema = z.string()
  .trim()
  .max(500)
  .refine(value => {
    if (!value) return true;

    try {
      const url = new URL(value);

      return (
        ["http:", "https:"].includes(url.protocol) &&
        !url.username &&
        !url.password
      );
    } catch {
      return false;
    }
  }, "Enter a valid website URL.")
  .optional();

export const publicInquirySchema =
  z.discriminatedUnion("kind", [
    z.object({
      ...identity,
      kind: z.literal("message"),
      message: z.string().trim().min(10).max(5000),
    }).strict(),

    z.object({
      ...identity,
      kind: z.literal("project"),
      service: z.string().trim().min(1).max(120),
      budget: z.string().trim().min(1).max(100),
      timeline: z.string().trim().min(1).max(100),
      requirements: z.string().trim().min(10).max(3000),
      website: websiteSchema,
    }).strict(),
  ]);

export type ValidatedInquiry =
  z.infer<typeof publicInquirySchema>;

export function buildInquiryContent(
  input: ValidatedInquiry
) {
  if (input.kind === "message") {
    return {
      subject: "Website inquiry",
      body: input.message,
    };
  }

  return {
    subject: `Project inquiry: ${input.service}`,
    body: [
      `Service: ${input.service}`,
      `Budget: ${input.budget}`,
      `Timeline: ${input.timeline}`,
      `Website: ${input.website || "Not provided"}`,
      "",
      "Project requirements:",
      input.requirements,
    ].join("\n"),
  };
}