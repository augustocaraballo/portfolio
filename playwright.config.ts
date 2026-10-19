import { defineConfig, devices } from "@playwright/test";

// Tests in a real browser (docs/ARCHITECTURE.md, section 9). They run
// against the dev server: started here, or the one already running.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  use: {
    ...devices["Desktop Chrome"],
    baseURL: "http://localhost:3000",
    viewport: { width: 1280, height: 800 },
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000/es",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
