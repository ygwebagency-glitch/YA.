import { apiSuccess } from "@/server/http/api-response";

export async function GET() {
  return apiSuccess({
    status: "ok",
    scope: "api-liveness",
  });
}