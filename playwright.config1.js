// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  retries:2,//no of retries
  use:{
    headless:false,
    screenshot:'only-on-failure',
    video:'retain-on-failure',
    trace:'retain-on-failure',
    ignoreHTTPSErrors:true,
    fullyParallel:true,
    permissions:['geolocation','camera','microphone','notifications','clipboard-read','clipboard-write'],
    baseURL:'https://www.saucedemo.com/',
    //geolocation:{latitude:12.9716,longitude:77.5946},
  },
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  
  projects:[
    {
    name: 'chromium',
    use: {
    headless:false,
    browsername:'chromium',
    ...devices['Galaxy S24 Ultra'],

    }  
  },
  {
    name:'firefox_project',
    use:{
      headless:false,
      browsername:'firefox',
      viewport:{height:500,width:500},
  }
},
{
    name:'webkit_project',
    use:{
      headless:false,
      browsername:'webkit',
  }
}

  ]

  /* Configure projects for major browsers */
 

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

