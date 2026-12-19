import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3142";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  use: {
    baseURL,
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  projects: [390, 820, 1440].map((width) => ({
    name: String(width),
    use: { viewport: { width, height: 900 } },
  })),
  webServer: { command: "npm run start -- -H 127.0.0.1 -p 3142", url: baseURL },
});
