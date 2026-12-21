import {
  apiFailure,
} from "@/server/http/api-response";

export async function GET() {
  return apiFailure(
    "SERVICE_UNAVAILABLE",
    "Authentication is not configured."
  );
}