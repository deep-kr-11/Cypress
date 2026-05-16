const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    specPattern: "cypress/e2e/{auth,dashboard}/**/*.cy.js",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  env: {
    username: "testuser",
    password: "password123",
  },
  retries: {
    runMode: 2,
    openMode: 0,
  },
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: true,
    json: true,
    charts: true,
  },
});
