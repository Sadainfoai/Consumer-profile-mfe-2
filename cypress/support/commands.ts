/**
 * Cypress Custom Commands
 * Define reusable Cypress commands for tests
 */

/**
 * Custom command: Login user (if needed in future)
 * Usage: cy.login(email, password)
 */
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/login');
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  cy.get('button[type="submit"]').click();
  cy.url().should('include', '/profile');
});

/**
 * Custom command: Check accessibility
 * Usage: cy.checkA11y()
 */
Cypress.Commands.add('checkA11y', () => {
  // Check for common accessibility issues
  cy.get('img').each(($img) => {
    cy.wrap($img).should('have.attr', 'alt');
  });

  cy.get('button').each(($btn) => {
    cy.wrap($btn).should('have.attr', 'aria-label');
  });

  cy.get('input').each(($input) => {
    const inputId = cy.wrap($input).invoke('attr', 'id');
    if (inputId) {
      cy.get(`label[for="${inputId}"]`).should('exist');
    }
  });
});

/**
 * Custom command: Check for console errors
 * Usage: cy.shouldHaveNoConsoleErrors()
 */
Cypress.Commands.add('shouldHaveNoConsoleErrors', () => {
  cy.window().then((win) => {
    const consoleErrors: string[] = [];
    const originalError = win.console.error;

    win.console.error = (...args: any[]) => {
      consoleErrors.push(args.join(' '));
      originalError.apply(win.console, args);
    };

    cy.on('window:before:unload', () => {
      expect(consoleErrors).to.have.length(0);
    });
  });
});

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to login user
       * @example cy.login('user@example.com', 'password')
       */
      login(email: string, password: string): Chainable<void>;

      /**
       * Custom command to check accessibility
       * @example cy.checkA11y()
       */
      checkA11y(): Chainable<void>;

      /**
       * Custom command to verify no console errors
       * @example cy.shouldHaveNoConsoleErrors()
       */
      shouldHaveNoConsoleErrors(): Chainable<void>;
    }
  }
}

export {};
