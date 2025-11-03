import path from "node:path";
import alchemy from "alchemy";
import { ReactRouter } from "alchemy/cloudflare";
import { config } from "dotenv";
import { server } from "server/alchemy";

config({ path: path.join(import.meta.dirname, ".env") });

const app = await alchemy("web");

export const web = await ReactRouter("web", {
  cwd: import.meta.dirname,
  bindings: {
    SERVER: server,
    VITE_SERVER_URL: process.env.VITE_SERVER_URL || "",
  },
  dev: {
    command: "react-router dev",
  },
});

console.log(`Web -> ${web.url}`);

await app.finalize();
