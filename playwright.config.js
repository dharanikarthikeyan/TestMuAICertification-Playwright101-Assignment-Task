
import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';



dotenv.config();




dotenv.config({ path: path.resolve(__dirname, '.env') });
console.log('Loaded User:', process.env.LT_USERNAME);
console.log('Loaded Key Length:', process.env.LT_ACCESS_KEY?.length);


// Helper function to generate the TestMu AI WebSocket endpoint
const getTestMuEndpoint = (browserName, platform, testName) => {
  const capabilities = {
    browserName, // Allowed: 'Chrome', 'MicrosoftEdge', 'pw-chromium', 'pw-firefox', 'pw-webkit'
    browserVersion: 'latest',
    'LT:Options': {
      platform,
      build: 'Playwright TestMu AI Build',
      name: testName,
      user: process.env.LT_USERNAME,
      accessKey: process.env.LT_ACCESS_KEY,
      network: true,
      video: true,
      console: true,
    },
  };
  return `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
    JSON.stringify(capabilities)
  )}`;
};

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  timeout: 60000,

  use: {
    trace: 'on-first-retry',
  },

  /* Configure projects for TestMu AI Cloud Grid */
  projects: [
    {
      name: 'Windows 10 - Chromium',
      use: {
        browserName: 'chromium',
        connectOptions: {
          wsEndpoint: getTestMuEndpoint(
            'pw-chromium',
            'Windows 10',
            'Windows 10 - Chromium Test'
          ),
        },
      },
    },
    {
      name: 'macOS Sonoma - Firefox',
      use: {
        browserName: 'firefox',
        connectOptions: {
          wsEndpoint: getTestMuEndpoint(
            'pw-firefox',
            'macOS Sonoma',
            'macOS Sonoma - Firefox Test'
          ),
        },
      },
    },
  ],
});