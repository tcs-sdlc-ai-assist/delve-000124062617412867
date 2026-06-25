import { PrismaClient } from "@prisma/client";
import config from "./index";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const prisma: PrismaClient =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: {
      db: {
        url: config.databaseUrl,
      },
    },
    log: config.nodeEnv === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (config.nodeEnv !== "production") {
  globalForPrisma.prisma = prisma;
}

async function disconnectPrisma(): Promise<void> {
  await prisma.$disconnect();
}

process.on("beforeExit", () => {
  disconnectPrisma().catch((err) => {
    console.error("Error disconnecting Prisma:", err);
  });
});

process.on("SIGINT", () => {
  disconnectPrisma()
    .catch((err) => {
      console.error("Error disconnecting Prisma on SIGINT:", err);
    })
    .finally(() => {
      process.exit(0);
    });
});

process.on("SIGTERM", () => {
  disconnectPrisma()
    .catch((err) => {
      console.error("Error disconnecting Prisma on SIGTERM:", err);
    })
    .finally(() => {
      process.exit(0);
    });
});

export default prisma;
