import { PrismaClient } from "@prisma/client";

/**
 * Prisma Client singleton for Neon serverless PostgreSQL.
 *
 * Key considerations for serverless (Vercel + Neon):
 * - Uses globalThis to persist client across hot reloads in development
 * - Connection pooling configured via DATABASE_URL params:
 *   ?sslmode=require&connect_timeout=10&pool_timeout=10&connection_limit=5
 * - Neon auto-suspends after 5 min inactivity (free tier) — connection_limit=5
 *   prevents exhausting Neon's default pool
 * - In production, each serverless function instance gets its own client —
 *   keep connection_limit low to avoid exceeding Neon's compute limits
 */

const globalForPrisma = globalThis as unknown as {
  __prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  return new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
    datasourceUrl: process.env.DATABASE_URL,
  });
}

export const prisma = globalForPrisma.__prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.__prisma = prisma;
}
