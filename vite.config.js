import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { env } from "node:process";

// https://vite.dev/config/
export default defineConfig({
  base: env.GITHUB_PAGES === "true" ? "/Gabriella-CoronadoProfo/" : "/",
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
