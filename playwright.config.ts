import { defineConfig } from "@playwright/test";

// Electron can take well over 10s to show its first window on a busy machine.
const TEST_TIMEOUT_MS = 60_000;

export default defineConfig({ testDir: "e2e", timeout: TEST_TIMEOUT_MS });
