import { PrismaClient } from "@prisma/client";

// A single PrismaClient shared across requests. In development, Next.js
// clears the module cache on every reload, so the client is cached on
// globalThis to avoid exhausting database connections.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
