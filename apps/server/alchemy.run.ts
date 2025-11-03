import path from "node:path";
import alchemy from "alchemy";
import { Worker } from "alchemy/cloudflare";
import { config } from "dotenv";

config({ path: path.join(import.meta.dirname, ".env") });

const app = await alchemy("server");

export const server = await Worker("server", {
  cwd: import.meta.dirname,
  entrypoint: path.join(import.meta.dirname, "src", "index.ts"),
  compatibility: "node",
  sourceMap: true,
  bundle: {
    sourcemap: "inline",
  },
  bindings: {
    DATABASE_URL: alchemy.secret(process.env.DATABASE_URL),
    CORS_ORIGIN: process.env.CORS_ORIGIN || "",
    BETTER_AUTH_SECRET: alchemy.secret(process.env.BETTER_AUTH_SECRET),
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL || "",
    GOOGLE_GENERATIVE_AI_API_KEY: alchemy.secret(
      process.env.GOOGLE_GENERATIVE_AI_API_KEY
    ),
    POLAR_ACCESS_TOKEN: alchemy.secret(process.env.POLAR_ACCESS_TOKEN),
    POLAR_SUCCESS_URL: process.env.POLAR_SUCCESS_URL || "",
  },
  dev: {
    port: 3000,
  },
});

console.log(`Server -> ${server.url}`);

await app.finalize();
