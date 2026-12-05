import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // An inline (empty) PostCSS config stops Vite from discovering
  // postcss.config.mjs, whose Next-specific plugin string form Vite rejects.
  css: { postcss: {} },
  // Same "@/…" imports as tsconfig.json.
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    include: ["tests/**/*.test.ts", "tests/**/*.test.tsx"],
    environment: "node",
    // Unit tests read the bundled content, never a live API: CI sets
    // NEXT_PUBLIC_API_URL for the build, and a slow production response must
    // not decide whether a test passes.
    env: { NEXT_PUBLIC_API_URL: "" },
  },
});
