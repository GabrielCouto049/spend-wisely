import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("src", import.meta.url)),
    },
  },
  test: {
    coverage: {
      exclude: [
        "src/tests/**",
        "src/main.tsx",
        "src/types/**",
        "src/components/shared/Loading.tsx",
      ],
      include: ["src/**/*.{ts,tsx}"],
      provider: "v8",
      reporter: ["text-summary", "html", "lcov"],
      reportsDirectory: "coverage",
    },
    environment: "jsdom",
    globals: true,
    maxWorkers: 2,
    testTimeout: 30_000,
  },
});
