// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'


// ================================
// GLOBAL SCREENSHOT (PASS + FAIL)
// Applies to ALL test files
// ================================
// Prevent Cypress from failing the test due to app-side JS errors
// import 'cypress-mochawesome-reporter/register';

// Cypress.on("uncaught:exception", () => {
//   return false;
// });

// // 📸 GLOBAL screenshot + Additional Test Context
// afterEach(function () {
//   if (!this.currentTest || !this.currentTest.state) return;

//   const testTitle = this.currentTest.title.replace(/[^a-zA-Z0-9]/g, "_");
//   const status = this.currentTest.state; // passed | failed

//   const folder = status === "passed" ? "valid" : "invalid";
//   const fileName = `${folder}/${testTitle}`;
//   const screenshotPath = `screenshots/${folder}/${testTitle}.png`;

//   // Take screenshot
//   cy.screenshot(fileName, { capture: "runner" });

//   // ⭐ Add "Additional Test Context" like old Mochawesome
//   cy.addTestContext({
//     title: `Screenshot (${folder.toUpperCase()}-${testTitle})`,
//     value: screenshotPath
//   });
// });

Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignore cross-origin script errors
  return false;
});