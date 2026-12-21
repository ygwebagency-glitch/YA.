import {
  contactCTAContent,
} from "@/content/contact-cta";

import type {
  ContactIdentity,
  ContactErrors,
} from "@/types/contact-page";

export function validateIdentity(
  data: ContactIdentity
): ContactErrors {
  const errors: ContactErrors = {};

  if (data.name.trim().length < 2) {
    errors.name =
      "Please enter your full name.";
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      data.email.trim()
    )
  ) {
    errors.email =
      "Please enter a valid email address.";
  }

  return errors;
}

export function validateWebsite(
  value: string
): boolean {
  if (!value.trim()) return true;

  try {
    const url = new URL(value.trim());

    return (
      ["http:", "https:"].includes(
        url.protocol
      ) &&
      Boolean(url.hostname) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

export function createContactEmail(
  subject: string,
  lines: string[]
): string {
  return (
    `mailto:${contactCTAContent.email}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(
      lines.join("\r\n")
    )}`
  );
}

export function identityLines(
  data: ContactIdentity
): string[] {
  return [
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Company: ${
      data.company.trim() || "Not specified"
    }`,
  ];
}

export function getLocalDate(
  date: Date
): string {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}