import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  test: {
    environment: "jsdom",
    // component tests run against the mock adapters regardless of the developer's .env
    env: { NEXT_PUBLIC_USE_MOCKS: "true" },
    globals: true,
    // jsdom + user-event UI flows can exceed the 5s default on slower machines/CI runners
    testTimeout: 10_000,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    css: false,
  },
});
