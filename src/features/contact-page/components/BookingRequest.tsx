"use client";

import {
  useState,
  type FormEvent,
} from "react";

import {
  CalendarDays,
  Mail,
} from "lucide-react";

import type {
  BookingRequestData,
  ContactErrors,
} from "@/types/contact-page";

import {
  validateIdentity,
  getLocalDate,
  createContactEmail,
  identityLines,
} from "../contact.utils";

import ContactFields from "./ContactFields";

import styles from "../contact-page.module.css";

export default function BookingRequest() {
  const [data, setData] =
    useState<BookingRequestData>({
      name: "",
      email: "",
      company: "",
      date: "",
      time: "",
      timezone: "",
      topic: "",
    });

  const [errors, setErrors] =
    useState<ContactErrors>({});

  const [prepared, setPrepared] =
    useState(false);

  function update(
    key: keyof BookingRequestData,
    value: string
  ) {
    setData(current => ({
      ...current,
      [key]: value,
    }));

    setErrors(current => ({
      ...current,
      [key]: "",
    }));

    setPrepared(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateIdentity(data);

    if (
      !data.date ||
      data.date < getLocalDate(new Date())
    ) {
      nextErrors.date =
        "Please choose today or a future date.";
    }

    if (!data.time) {
      nextErrors.time =
        "Please choose a preferred time.";
    }

    if (!data.timezone.trim()) {
      nextErrors.timezone =
        "Please enter your timezone.";
    }

    if (data.topic.trim().length < 5) {
      nextErrors.topic =
        "Please enter a consultation topic.";
    }

    setErrors(nextErrors);

    setPrepared(
      Object.keys(nextErrors).length === 0
    );
  }

  const href = createContactEmail(
    "Consultation request",
    [
      "Hello Yousaf,",
      "",
      "I would like to request a consultation.",
      "",
      `Preferred date: ${data.date}`,
      `Preferred time: ${data.time}`,
      `Timezone: ${data.timezone}`,
      `Discussion topic: ${data.topic}`,
      "",
      ...identityLines(data),
      "",
      "Please confirm availability.",
    ]
  );

  return (
    <form
      className={styles.formPanel}
      onSubmit={submit}
      noValidate
    >
      <div className={styles.modeIntro}>
        <CalendarDays
          size={34}
          strokeWidth={1.4}
          aria-hidden="true"
        />

        <h2 className={styles.formHeading}>
          Request a consultation.
        </h2>

        <p>
          Share your preferred date,
          time and discussion topic.
          Appointments require confirmation.
        </p>
      </div>

      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span>Preferred date *</span>

          <input
            type="date"
            required
            value={data.date}
            aria-invalid={Boolean(errors.date)}
            onChange={event =>
              update("date", event.target.value)
            }
          />

          {errors.date && (
            <small className={styles.error}>
              {errors.date}
            </small>
          )}
        </label>

        <label className={styles.field}>
          <span>Preferred time *</span>

          <input
            type="time"
            required
            value={data.time}
            aria-invalid={Boolean(errors.time)}
            onChange={event =>
              update("time", event.target.value)
            }
          />

          {errors.time && (
            <small className={styles.error}>
              {errors.time}
            </small>
          )}
        </label>

        <label
          className={`${styles.field} ${styles.fullWidth}`}
        >
          <span>Your timezone *</span>

          <input
            required
            maxLength={80}
            value={data.timezone}
            placeholder="e.g. Asia/Karachi (UTC+05:00)"
            aria-invalid={Boolean(errors.timezone)}
            onChange={event =>
              update("timezone", event.target.value)
            }
          />

          {errors.timezone && (
            <small className={styles.error}>
              {errors.timezone}
            </small>
          )}
        </label>

        <label
          className={`${styles.field} ${styles.fullWidth}`}
        >
          <span>Discussion topic *</span>

          <textarea
            rows={4}
            required
            maxLength={600}
            value={data.topic}
            placeholder="What would you like to discuss?"
            aria-invalid={Boolean(errors.topic)}
            onChange={event =>
              update("topic", event.target.value)
            }
          />

          {errors.topic && (
            <small className={styles.error}>
              {errors.topic}
            </small>
          )}
        </label>
      </div>

      <ContactFields
        data={data}
        errors={errors}
        onChange={update}
      />

      <button
        type="submit"
        className={styles.primaryButton}
      >
        Prepare Consultation Request
      </button>

      {prepared && (
        <div
          className={styles.prepared}
          role="status"
        >
          <strong>Request prepared.</strong>

          <p>
            Send the prepared email to
            request confirmation.
            No appointment has been booked.
          </p>

          <a
            href={href}
            className={styles.primaryButton}
          >
            <Mail size={17} />
            Open Email Draft
          </a>
        </div>
      )}
    </form>
  );
}