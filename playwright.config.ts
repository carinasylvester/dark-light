import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://127.0.0.1:4196/dark-light/",
    reducedMotion: "reduce",
  },
  webServer: {
    command:
      "npm run preview -- --host 127.0.0.1 --port 4196 --base /dark-light/ --strictPort",
    url: "http://127.0.0.1:4196/dark-light/",
  },
  workers: 2,
  timeout: 20000,
  expect: { timeout: 3000 },
});
