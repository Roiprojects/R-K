import { execSync } from "node:child_process";

const dbUrl = process.env.DATABASE_URL || "";

console.log("[vercel-db-setup] Running prisma generate...");
execSync("npx prisma generate", { stdio: "inherit" });

if (dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://")) {
  console.log("[vercel-db-setup] PostgreSQL DATABASE_URL detected. Pushing schema...");
  execSync("npx prisma db push --skip-generate", { stdio: "inherit" });

  console.log("[vercel-db-setup] Running idempotent seed script...");
  execSync("npx tsx prisma/seed.ts", { stdio: "inherit" });
} else {
  console.log(
    "[vercel-db-setup] Skipping db push & seed (no PostgreSQL DATABASE_URL set in environment)."
  );
}
