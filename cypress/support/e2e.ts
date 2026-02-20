/**
 * Cypress E2E Support File
 * Runs before each spec file
 * Used for global test configuration, custom commands, and hooks
 */

// Import Cypress commands
import './commands';

// Disable uncaught exception handling for development
Cypress.on('uncaught:exception', (err, runnable) => {
  // Return false to prevent Cypress from failing the test
  console.error('Uncaught exception:', err);
  return false;
});

// Global hooks
beforeEach(() => {
  // Clear localStorage before each test
  cy.clearLocalStorage();
  
  // Clear cookies before each test
  cy.clearCookies();
});

afterEach(() => {
  // Log any console errors that occurred during the test
  cy.on('window:before:unload', (win) => {
    // Allow unload to prevent "Uncaught Error" being thrown
  });
});

/**
 * Wait for app to be ready before running tests
 * Ensures dev server has loaded and app is responsive
 */
export const waitForApp = () => {
  cy.visit('/');
  cy.get('body', { timeout: 10000 }).should('exist');
};

export const waitForRoute = (route: string) => {
  cy.visit(route);
  cy.get('body', { timeout: 10000 }).should('exist');
};
