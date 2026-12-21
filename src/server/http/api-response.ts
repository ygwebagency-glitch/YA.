import { randomUUID } from "node:crypto";

import type {
  ApiSuccess,
  ApiFailure,
  ApiErrorCode,
} from "@/types/backend/api";

const responseHeaders = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export function apiSuccess<T>(
  data: T,
  status = 200,
  requestId = randomUUID()
): Response {
  const body: ApiSuccess<T> = {
    success: true,
    data,
    requestId,
    timestamp: new Date().toISOString(),
  };

  return Response.json(body, {
    status,
    headers: responseHeaders,
  });
}

const errorStatuses: Record<ApiErrorCode, number> = {
  VALIDATION_ERROR: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  RATE_LIMITED: 429,
  SERVICE_UNAVAILABLE: 503,
  INTERNAL_ERROR: 500,
};

export function apiFailure(
  code: ApiErrorCode,
  message: string,
  requestId = randomUUID()
): Response {
  const body: ApiFailure = {
    success: false,
    error: { code, message },
    requestId,
    timestamp: new Date().toISOString(),
  };

  return Response.json(body, {
    status: errorStatuses[code],
    headers: responseHeaders,
  });
}