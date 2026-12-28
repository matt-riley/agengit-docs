import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "agengit-docs",
    compatibilityDate: "2026-02-26",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      logs: {
        enabled: true,
        invocationLogs: true,
        persist: false,
      },
    },
  },
});
