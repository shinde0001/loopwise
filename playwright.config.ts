import { defineConfig } from "@playwright/test";

const port = "3100";
export default defineConfig({
  testDir: "tests/e2e", timeout: 120_000, workers: 1, reporter: "list",
  use: { baseURL: `http://127.0.0.1:${port}`, trace: "retain-on-failure", actionTimeout: 20_000 },
  webServer: [{
    // A separate throwaway database, so tests never touch real progress.
    command: `rm -rf data/e2e && npx next build && npx next start -H 127.0.0.1 -p ${port}`,
    env: { PORT: port, LOOPWISE_DATA: "data/e2e", LOOPWISE_ACCOUNTS: "1", LOOPWISE_GEMINI_URL: "http://127.0.0.1:3199" }, url: `http://127.0.0.1:${port}/login`, timeout: 240_000,
  }, {
    // The normal local setup, without accounts. It starts after the build above.
    command: "npx next start -H 127.0.0.1 -p 3101",
    env: { PORT: "3101", LOOPWISE_DATA: "data/e2e/local" }, url: "http://127.0.0.1:3101/login", timeout: 60_000,
  }],
});
