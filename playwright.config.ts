import { defineConfig } from "@playwright/test";

const port = "3100";
export default defineConfig({
  testDir: "tests/e2e", timeout: 120_000, workers: 1, reporter: "list",
  use: { baseURL: `http://127.0.0.1:${port}`, trace: "retain-on-failure" },
  webServer: {
    // A separate throwaway database, so tests never touch real progress.
    command: `rm -rf data/e2e && npx next build && npx next start -H 127.0.0.1 -p ${port}`,
    env: { PORT: port, LOOPWISE_DATA: "data/e2e" }, url: `http://127.0.0.1:${port}/login`, timeout: 240_000,
  },
});
