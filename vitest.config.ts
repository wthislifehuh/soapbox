import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  // Property-based suites run hundreds of cases per assertion, well past the 5 s default.
  test: {
    include: ["src/**/__tests__/**/*.test.{ts,tsx}"],
    testTimeout: 30_000,
    // Newer Node ships its own localStorage, empty unless given a file, which hides the one jsdom provides.
    execArgv: ["--no-experimental-webstorage"],
  },
});
