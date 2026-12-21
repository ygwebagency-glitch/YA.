import "server-only";

import { getDatabase } from "./client";

export interface DatabaseHealth {
  connected: boolean;
  checkedAt: string;
  latencyMs: number | null;
}

export async function checkDatabaseHealth():
  Promise<DatabaseHealth> {
  const startedAt = performance.now();

  try {
    await getDatabase().$queryRaw`SELECT 1`;

    return {
      connected: true,
      checkedAt: new Date().toISOString(),
      latencyMs: Math.round(
        performance.now() - startedAt
      ),
    };
  } catch {
    return {
      connected: false,
      checkedAt: new Date().toISOString(),
      latencyMs: null,
    };
  }
}