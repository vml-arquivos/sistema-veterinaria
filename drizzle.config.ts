import { defineConfig } from "drizzle-kit";

const connectionString = process.env.DATABASE_URL || "postgresql://postgres.ownumasoaugzkcslshyo:Marcelle%40040410vm@aws-1-sa-east-1.pooler.supabase.com:5432/postgres?sslmode=require";

export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: connectionString,
  },
});
