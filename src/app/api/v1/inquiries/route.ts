import {
  apiFailure,
} from "@/server/http/api-response";

export async function POST() {
  /*
   * Disabled until persistent database,
   * rate limiting, abuse protection and
   * runtime integration tests are complete.
   */

  return apiFailure(
    "SERVICE_UNAVAILABLE",
    "Online inquiry submission is not available yet."
  );
}