const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {

    // baseUrl: "https://demoqa.com",
   
    env: {
       host : 'https://opensource-demo.orangehrmlive.com',
      baseurl : '/web/index.php/auth/login',
    },

    video: true,
    videosFolder: "cypress/videos",
    videoCompression: false,

    chromeWebSecurity: false,

    pageLoadTimeout: 30000,
    defaultCommandTimeout: 20000,

    // Screenshots
    screenshotsFolder: "cypress/reports/html/screenshots",
    screenshotOnRunFailure: true,

    // Mochawesome Reporter
    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      reportDir: "cypress/reports/html",
      charts: true,
      embeddedScreenshots: true,
      inlineAssets: true,
      saveAllAttempts: false,
      code: false
    },

    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      return config;
    }

  }
});
