const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://restful-booker.herokuapp.com",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    defaultCommandTimeout: 8000,
    requestTimeout: 15000,
    retries: { runMode: 2, openMode: 2 },
    setupNodeEvents(on, config) {
      
    },
  },
});
