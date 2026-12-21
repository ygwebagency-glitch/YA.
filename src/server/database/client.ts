import "server-only";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalDatabase = globalThis as typeof globalThis & {
  yaPrisma?: PrismaClient;
};

let productionClient: PrismaClient | undefined;

function createDatabaseClient(): PrismaClient {
  const connectionString =
    process.env.DATABASE_URL?.trim();

  if (!connectionString) {
    throw new Error(
      "Database connection is not configured."
    );
  }

  const adapter = new PrismaPg({
    connectionString,
    max: 5,
    connectionTimeoutMillis: 10000,
    idleTimeoutMillis: 30000,
  });

  return new PrismaClient({
    adapter,
  });
}

export function getDatabase(): PrismaClient {
  if (process.env.NODE_ENV === "production") {
    productionClient ??= createDatabaseClient();

    return productionClient;
  }

  globalDatabase.yaPrisma ??=
    createDatabaseClient();

  return globalDatabase.yaPrisma;
}