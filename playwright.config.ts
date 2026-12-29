import { defineConfig, devices } from "@playwright/test";

const port = 3100;

/** Les tests tournent sur la version construite, à lancer après `pnpm build`. */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  use: { baseURL: `http://localhost:${port}` },
  projects: [
    { name: "ordinateur", use: { ...devices["Desktop Chrome"] } },
    { name: "téléphone", use: { ...devices["Pixel 7"], viewport: { width: 360, height: 740 } } },
  ],
  webServer: {
    command: `pnpm start --port ${port}`,
    port,
    reuseExistingServer: true,
    env: { RESEND_API_KEY: "", CONTACT_TO: "" },
  },
});
