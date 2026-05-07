const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'a245pt',
  e2e: {
    video: false,
    baseUrl: "https://www.saucedemo.com",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
