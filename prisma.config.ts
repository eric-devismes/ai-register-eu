/**
 * Prisma Configuration
 *
 * In Prisma 7, the database connection URL moved from schema.prisma
 * to this config file. This keeps secrets out of the schema file.
 *
 * We load .env.local (Next.js convention) for the DATABASE_URL.
 */

import dotenv from "dotenv";
import { defineConfig } from "prisma/config";

// Load .env.local first, then .env as fallback
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

// Fall back to a placeholder so `prisma generate` (which never connects)
// works in CI and fresh checkouts. Commands that actually connect
// (migrate, db push) fail loudly on the placeholder host.
const databaseUrl =
  process.env.DATABASE_URL ??
  "postgresql://placeholder:placeholder@localhost:5432/placeholder";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: databaseUrl,
  },
});
