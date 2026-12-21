import { z } from "zod";

const optionalSecret = z.preprocess(
  value => value === "" ? undefined : value,
  z.string().min(1).optional()
);

const serverEnvironmentSchema = z.object({
  NODE_ENV: z.enum([
    "development",
    "test",
    "production",
  ]).default("development"),

  DATABASE_URL: optionalSecret,
  DIRECT_URL: optionalSecret,

  AUTH_SECRET: optionalSecret,
  AUTH_URL: optionalSecret,

  RESEND_API_KEY: optionalSecret,

  GOOGLE_ANALYTICS_PROPERTY_ID: optionalSecret,
  GOOGLE_SEARCH_CONSOLE_SITE_URL: optionalSecret,

  ANALYTICS_ENABLED: z.enum([
    "true",
    "false",
  ]).default("false"),

  BUSINESS_MODE: z.enum([
    "personal",
    "agency",
  ]).default("personal"),
});

export function getServerEnvironment() {
  if (typeof window !== "undefined") {
    throw new Error(
      "Server environment cannot be accessed from the browser."
    );
  }

  const result =
    serverEnvironmentSchema.safeParse(process.env);

  if (!result.success) {
    const invalidFields = result.error.issues
      .map(issue => issue.path.join("."))
      .join(", ");

    throw new Error(
      `Invalid server configuration: ${invalidFields}`
    );
  }

  return result.data;
}

export function requireDatabaseUrl(): string {
  const { DATABASE_URL } = getServerEnvironment();

  if (!DATABASE_URL) {
    throw new Error(
      "Database connection has not been configured."
    );
  }

  return DATABASE_URL;
}