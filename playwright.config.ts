import { defineConfig } from "@playwright/test";

const port = Number(process.env.E2E_PORT ?? 3100);
const data = `data/e2e-${port}`;
// scripts/e2e.sh builds once, then starts several of these with E2E_BUILT=1.
const build = process.env.E2E_BUILT ? "" : "npx next build && ";
export default defineConfig({
  testDir: "tests/e2e", timeout: 120_000, workers: 1, reporter: "list", outputDir: `test-results/run-${port}`,
  use: { baseURL: `http://127.0.0.1:${port}`, trace: process.env.E2E_ROBOT === "1" ? "off" : "retain-on-failure", actionTimeout: 20_000 },
  webServer: [{
    // A separate throwaway database, so tests never touch real progress.
    command: `rm -rf ${data} && ${build}npx next start -H 127.0.0.1 -p ${port}`,
    env: { PORT: String(port), LOOPWISE_DATA: data, LOOPWISE_ACCOUNTS: "1", LOOPWISE_GEMINI_URL: `http://127.0.0.1:${port + 99}` }, url: `http://127.0.0.1:${port}/login`, timeout: 240_000,
  }, ...(process.env.E2E_ROBOT ? [] : [{
    // The normal local setup, without accounts. It starts after the build above.
    command: `npx next start -H 127.0.0.1 -p ${port + 1}`,
    env: { PORT: String(port + 1), LOOPWISE_DATA: `${data}/local` }, url: `http://127.0.0.1:${port + 1}/login`, timeout: 60_000,
  }])],
});
