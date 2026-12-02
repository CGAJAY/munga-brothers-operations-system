import { defineConfig } from "vitest/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  test: {
    environment: "node",
    setupFiles: ["./tests/setup.ts"],
    hookTimeout: 30000,
    testTimeout: 15000,
    // Each test file spins up its own mongodb-memory-server instance in
    // tests/setup.ts; running multiple of those concurrently intermittently
    // races on startup. One file at a time trades some speed for a suite
    // that doesn't flake.
    fileParallelism: false,
    // Satisfies env.schema.ts validation at import time - connecting to
    // this URI never actually happens in tests, since tests/setup.ts
    // connects mongoose directly to an in-memory mongodb-memory-server
    // instance instead of calling connectDB().
    env: {
      NODE_ENV: "test",
      MONGODB_URI: "mongodb://127.0.0.1:27017/unused-placeholder",
      JWT_SECRET: "test-only-secret-key-not-for-production-use",
      JWT_EXPIRES_IN: "1d",
      COOKIE_NAME: "mb_token_test",
      CLIENT_ORIGIN: "http://localhost:3000",
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
