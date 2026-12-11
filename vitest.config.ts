import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // The documentation checks load TypeScript and inspect the public API.
    testTimeout: 25_000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.test.{ts,tsx}", "src/**/*.fixture.ts", "src/**/*.data.ts"],
      thresholds: { lines: 84, branches: 77, functions: 74, statements: 82 },
    },
  },
});
