"use client";

import { useId } from "react";

import type {
  ContactIdentity,
  ContactErrors,
} from "@/types/contact-page";

import styles from "../contact-page.module.css";

export default function ContactFields({
  data,
  errors,
  onChange,
}: {
  data: ContactIdentity;
  errors: ContactErrors;
  onChange: (
    key: keyof ContactIdentity,
    value: string
  ) => void;
}) {
  const id = useId();

  return (
    <div className={styles.fieldGrid}>
      <label className={styles.field}>
        <span>Full name *</span>

        <input
          autoComplete="name"
          maxLength={100}
          required
          value={data.name}
          placeholder="Your full name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={
            errors.name
              ? `${id}-name-error`
              : undefined
          }
          onChange={event =>
            onChange("name", event.target.value)
          }
        />

        {errors.name && (
          <small
            id={`${id}-name-error`}
            className={styles.error}
          >
            {errors.name}
          </small>
        )}
      </label>

      <label className={styles.field}>
        <span>Email address *</span>

        <input
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          value={data.email}
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={
            errors.email
              ? `${id}-email-error`
              : undefined
          }
          onChange={event =>
            onChange("email", event.target.value)
          }
        />

        {errors.email && (
          <small
            id={`${id}-email-error`}
            className={styles.error}
          >
            {errors.email}
          </small>
        )}
      </label>

      <label
        className={`${styles.field} ${styles.fullWidth}`}
      >
        <span>Company / Business (optional)</span>

        <input
          autoComplete="organization"
          maxLength={150}
          value={data.company}
          placeholder="Your business name"
          onChange={event =>
            onChange("company", event.target.value)
          }
        />
      </label>
    </div>
  );
}