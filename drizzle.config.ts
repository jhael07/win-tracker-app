import * as dotenv from "dotenv"; // [!code highlight]
import { defineConfig } from "drizzle-kit";

// Manually load the Expo dev env file
dotenv.config({ path: ".env.development.local" }); // [!code highlight]

console.log("Database URL found:", process.env.DATABASE_URL ? "Yes" : "No");

export default defineConfig({
  out: "./drizzle",
  schema: "./lib/db/schemas",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
    ssl: {
      rejectUnauthorized: false,
    },
  },
});
