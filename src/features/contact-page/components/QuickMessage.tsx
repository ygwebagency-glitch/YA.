"use client";

import {
  useState,
  type FormEvent,
} from "react";

import {
  MessageCircle,
  Mail,
} from "lucide-react";

import type {
  QuickMessageData,
  ContactErrors,
} from "@/types/contact-page";

import {
  validateIdentity,
  createContactEmail,
  identityLines,
} from "../contact.utils";

import ContactFields from "./ContactFields";

import styles from "../contact-page.module.css";

export default function QuickMessage() {
  const [data, setData] =
    useState<QuickMessageData>({
      name: "",
      email: "",
      company: "",
      message: "",
    });

  const [errors, setErrors] =
    useState<ContactErrors>({});

  const [prepared, setPrepared] =
    useState(false);

  function update(
    key: keyof QuickMessageData,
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

    if (data.message.trim().length < 10) {
      nextErrors.message =
        "Please enter at least 10 characters.";
    }

    setErrors(nextErrors);

    setPrepared(
      Object.keys(nextErrors).length === 0
    );
  }

  const href = createContactEmail(
    "New portfolio inquiry",
    [
      "Hello Yousaf,",
      "",
      data.message,
      "",
      ...identityLines(data),
    ]
  );

  return (
    <form
      className={styles.formPanel}
      onSubmit={submit}
      noValidate
    >
      <div className={styles.modeIntro}>
        <MessageCircle
          size={34}
          strokeWidth={1.4}
          aria-hidden="true"
        />

        <h2 className={styles.formHeading}>
          Start a conversation.
        </h2>

        <p>
          Have a question or a smaller
          project in mind? Share a message.
        </p>
      </div>

      <ContactFields
        data={data}
        errors={errors}
        onChange={update}
      />

      <label className={styles.field}>
        <span>Your message *</span>

        <textarea
          rows={6}
          required
          maxLength={1500}
          value={data.message}
          placeholder="Tell me how I can help..."
          aria-invalid={Boolean(errors.message)}
          onChange={event =>
            update("message", event.target.value)
          }
        />

        {errors.message && (
          <small
            className={styles.error}
            role="alert"
          >
            {errors.message}
          </small>
        )}
      </label>

      <button
        type="submit"
        className={styles.primaryButton}
      >
        Prepare Message
      </button>

      {prepared && (
        <div
          className={styles.prepared}
          role="status"
        >
          <strong>Your message is ready.</strong>

          <p>
            Open your email application
            to review and send it.
            Nothing has been sent yet.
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