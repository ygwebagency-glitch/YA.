"use client";

import {
  useState,
  useRef,
  useEffect,
  type FormEvent,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Mail,
} from "lucide-react";

import {
  budgetOptions,
  timelineOptions,
  briefSteps,
} from "@/content/contact-page";

import type {
  ContactServiceOption,
  ProjectBriefData,
  ContactErrors,
} from "@/types/contact-page";

import {
  validateIdentity,
  validateWebsite,
  createContactEmail,
  identityLines,
} from "../contact.utils";

import ContactFields from "./ContactFields";

import BriefSummary from "./BriefSummary";

import styles from "../contact-page.module.css";

const initialData: ProjectBriefData = {
  service: "",
  budget: "To be discussed",
  timeline: "Flexible",
  requirements: "",
  website: "",
  name: "",
  email: "",
  company: "",
};

export default function ProjectBrief({
  services,
  requestedCategory,
  requestedService,
}: {
  services: readonly ContactServiceOption[];
  requestedCategory?: string;
  requestedService?: string;
}) {
  const [step, setStep] = useState(0);

  const [data, setData] =
    useState<ProjectBriefData>(initialData);

  useEffect(() => {
    const requested = requestedService
      ? services.find(item => item.id === requestedService)
      : undefined;
    const category = requestedCategory === "shopify" || requestedCategory === "ebay"
      ? requestedCategory
      : undefined;
    const fallback = category
      ? services.find(item => item.id === `${category}-request`)
      : undefined;
    const selected = requested ?? fallback;

    if (selected) {
      setData(current => ({ ...current, service: selected.label }));
    }
  }, [requestedCategory, requestedService, services]);

  const [errors, setErrors] =
    useState<ContactErrors>({});

  const [prepared, setPrepared] =
    useState(false);

  const headingRef =
    useRef<HTMLHeadingElement>(null);

  function update(
    key: keyof ProjectBriefData,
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

  function goToStep(next: number) {
    setStep(next);
    setErrors({});
    setPrepared(false);

    requestAnimationFrame(() => {
      headingRef.current?.focus();
    });
  }

  function validateStep(): ContactErrors {
    const nextErrors: ContactErrors = {};

    if (step === 0 && !data.service) {
      nextErrors.service =
        "Please select a project type.";
    }

    if (step === 2) {
      if (data.requirements.trim().length < 10) {
        nextErrors.requirements =
          "Please describe your project in at least 10 characters.";
      }

      if (!validateWebsite(data.website)) {
        nextErrors.website =
          "Enter a valid website URL including https://.";
      }
    }

    if (step === 3) {
      return validateIdentity(data);
    }

    return nextErrors;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateStep();

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      return;
    }

    if (step < briefSteps.length - 1) {
      goToStep(step + 1);
      return;
    }

    setPrepared(true);
  }

  const emailHref = createContactEmail(
    "New Shopify or eBay project inquiry",
    [
      "Hello Yousaf,",
      "",
      "I would like to discuss a project.",
      "",
      `Service: ${data.service}`,
      `Estimated budget (USD): ${data.budget}`,
      `Preferred timeline: ${data.timeline}`,
      `Shopify store or eBay listing URL: ${
        data.website || "Not specified"
      }`,
      "",
      "Project requirements:",
      data.requirements,
      "",
      ...identityLines(data),
    ]
  );

  return (
    <div className={styles.briefLayout}>
      <form
        className={styles.formPanel}
        onSubmit={submit}
        noValidate
      >
        <div className={styles.progressHeader}>
          <span>
            STEP 0{step + 1} / 04
          </span>

          <span>{briefSteps[step]}</span>
        </div>

        <progress
          className={styles.progress}
          value={step + 1}
          max={briefSteps.length}
          aria-label="Project brief progress"
        />

        <div
          key={step}
          className={styles.stepContent}
        >
          <h2
            ref={headingRef}
            tabIndex={-1}
            className={styles.formHeading}
          >
            {[
              "What are we building?",
              "Let's define your scope.",
              "Tell me about your project.",
              "Let's stay connected.",
            ][step]}
          </h2>

          {step === 0 && (
            <fieldset className={styles.fieldset}>
              <legend>
                Select your project type
              </legend>

              <div className={styles.options}>
                {services.map(item => (
                  <label
                    key={item.id}
                    className={styles.option}
                    data-selected={
                      data.service === item.label
                    }
                  >
                    <input
                      type="radio"
                      name="project-service"
                      value={item.label}
                      checked={
                        data.service === item.label
                      }
                      onChange={() =>
                        update("service", item.label)
                      }
                    />

                    {data.service === item.label ? (
                      <CheckCircle2
                        size={20}
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        size={20}
                        aria-hidden="true"
                      />
                    )}

                    <span>{item.label}</span>
                  </label>
                ))}
              </div>

              {errors.service && (
                <p
                  className={styles.error}
                  role="alert"
                >
                  {errors.service}
                </p>
              )}
            </fieldset>
          )}

          {step === 1 && (
            <div className={styles.fieldGrid}>
              <label
                className={`${styles.field} ${styles.fullWidth}`}
              >
                <span>Estimated budget (USD)</span>

                <select
                  value={data.budget}
                  onChange={event =>
                    update("budget", event.target.value)
                  }
                >
                  {budgetOptions.map(option => (
                    <option key={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label
                className={`${styles.field} ${styles.fullWidth}`}
              >
                <span>Preferred timeline</span>

                <select
                  value={data.timeline}
                  onChange={event =>
                    update("timeline", event.target.value)
                  }
                >
                  {timelineOptions.map(option => (
                    <option key={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <p className={styles.note}>
                These are preferences,
                not fixed service prices
                or guaranteed delivery times.
              </p>
            </div>
          )}

          {step === 2 && (
            <div className={styles.fieldGrid}>
              <label
                className={`${styles.field} ${styles.fullWidth}`}
              >
                <span>Project requirements *</span>

                <textarea
                  rows={6}
                  maxLength={1500}
                  value={data.requirements}
                  placeholder="Business goals, required features, design preferences and other details..."
                  aria-invalid={
                    Boolean(errors.requirements)
                  }
                  onChange={event =>
                    update(
                      "requirements",
                      event.target.value
                    )
                  }
                />

                <small className={styles.note}>
                  {data.requirements.length}/1500
                  characters
                </small>

                {errors.requirements && (
                  <small
                    className={styles.error}
                    role="alert"
                  >
                    {errors.requirements}
                  </small>
                )}
              </label>

              <label
                className={`${styles.field} ${styles.fullWidth}`}
              >
                <span>Shopify store or eBay listing URL (optional)</span>

                <input
                  type="url"
                  maxLength={500}
                  value={data.website}
                  placeholder="https://store-or-listing.example"
                  aria-invalid={
                    Boolean(errors.website)
                  }
                  onChange={event =>
                    update("website", event.target.value)
                  }
                />

                {errors.website && (
                  <small
                    className={styles.error}
                    role="alert"
                  >
                    {errors.website}
                  </small>
                )}
              </label>
            </div>
          )}

          {step === 3 && (
            <ContactFields
              data={data}
              errors={errors}
              onChange={update}
            />
          )}
        </div>

        <div className={styles.formActions}>
          {step > 0 && (
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => goToStep(step - 1)}
            >
              <ArrowLeft size={17} />
              Back
            </button>
          )}

          <button
            type="submit"
            className={styles.primaryButton}
          >
            {step === 3
              ? "Prepare Inquiry"
              : "Continue"}

            <ArrowRight size={17} />
          </button>
        </div>

        {prepared && (
          <div
            className={styles.prepared}
            role="status"
          >
            <strong>Your inquiry is ready.</strong>

            <p>
              Open your email application,
              review the prepared message
              and send it when ready.
              Nothing has been sent yet.
            </p>

            <a
              href={emailHref}
              className={styles.primaryButton}
            >
              <Mail size={17} />
              Open Email Draft
            </a>
          </div>
        )}

        <p className={styles.note}>
          Your details remain in this form
          until you choose to share them.
          Do not include passwords or
          sensitive account information.
        </p>
      </form>

      <BriefSummary data={data} />
    </div>
  );
}
