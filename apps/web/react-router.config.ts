import type { Config } from "@react-router/dev/config";

export default {
  ssr: true,
  appDirectory: "src",
  future: {
    unstable_viteEnvironmentApi: true, // IMPORTANT: This allows Cloudflare to be used in the Vite environment.
  },
} satisfies Config;
