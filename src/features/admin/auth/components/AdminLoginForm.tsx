"use client";

import {
  useState,
  useId,
  type FormEvent,
} from "react";

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CircleAlert,
} from "lucide-react";

import {
  validateLogin,
  type LoginErrors,
} from "../login.validation";

import styles from "../auth.module.css";

export function AdminLoginForm() {
  const id = useId();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [visible, setVisible] = useState(false);

  const [errors, setErrors] =
    useState<LoginErrors>({});

  const [notice, setNotice] = useState("");

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const validation = validateLogin({
      email,
      password,
      rememberDevice: remember,
    });

    setErrors(validation);
    setNotice("");

    if (Object.keys(validation).length > 0) {
      return;
    }

    // No credentials are transmitted or persisted.
    // Authentication remains disabled until integration.

    setPassword("");
    setVisible(false);

    setNotice(
      "Secure sign-in is not enabled yet. " +
      "Database and authentication integration " +
      "must be completed first."
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      autoComplete="off"
    >
      <div className={styles.field}>
        <label htmlFor={`${id}-email`}>
          Email address
        </label>

        <div
          className={styles.inputWrap}
          data-invalid={Boolean(errors.email)}
        >
          <Mail size={18} aria-hidden="true" />

          <input
            id={`${id}-email`}
            type="email"
            value={email}
            maxLength={254}
            placeholder="Enter your email address"
            autoComplete="off"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email
                ? `${id}-email-error`
                : undefined
            }
            onChange={event => {
              setEmail(event.target.value);
              setErrors(previous => ({
                ...previous,
                email: undefined,
              }));
              setNotice("");
            }}
          />
        </div>

        {errors.email && (
          <p
            id={`${id}-email-error`}
            className={styles.fieldError}
            role="alert"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={`${id}-password`}>
          Password
        </label>

        <div
          className={styles.inputWrap}
          data-invalid={Boolean(errors.password)}
        >
          <LockKeyhole
            size={18}
            aria-hidden="true"
          />

          <input
            id={`${id}-password`}
            type={visible ? "text" : "password"}
            value={password}
            maxLength={128}
            placeholder="Enter your password"
            autoComplete="off"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password
                ? `${id}-password-error`
                : undefined
            }
            onChange={event => {
              setPassword(event.target.value);
              setErrors(previous => ({
                ...previous,
                password: undefined,
              }));
              setNotice("");
            }}
          />

          <button
            type="button"
            className={styles.visibility}
            aria-label={
              visible
                ? "Hide password"
                : "Show password"
            }
            aria-pressed={visible}
            onClick={() =>
              setVisible(previous => !previous)
            }
          >
            {visible
              ? <EyeOff size={18} />
              : <Eye size={18} />}
          </button>
        </div>

        {errors.password && (
          <p
            id={`${id}-password-error`}
            className={styles.fieldError}
            role="alert"
          >
            {errors.password}
          </p>
        )}
      </div>

      <div className={styles.options}>
        <label className={styles.remember}>
          <input
            type="checkbox"
            checked={remember}
            onChange={event =>
              setRemember(event.target.checked)
            }
          />

          <span>Remember this device</span>
        </label>

        <button
          type="button"
          className={styles.recovery}
          onClick={() =>
            setNotice(
              "Password recovery will be available " +
              "after verified email integration."
            )
          }
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        className={styles.submit}
      >
        <span>Check sign-in form</span>
        <ArrowRight size={19} />
      </button>

      {notice && (
        <div
          className={styles.notice}
          role="status"
        >
          <CircleAlert size={19} />
          <p>{notice}</p>
        </div>
      )}
    </form>
  );
}