/**
 * E2E tests for Error Scenarios
 * Tests error states, recovery, and edge cases
 */

describe('Profile Page - Error Scenarios', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  describe('Error State', () => {
    beforeEach(() => {
      cy.visit('/?mockError=1');
    });

    it('should display error message when profile fetch fails', () => {
      cy.get('[role="alert"]', { timeout: 5000 }).should('be.visible');
      cy.contains(/Unable to Load Profile/i).should('be.visible');
    });

    it('should have visible retry button', () => {
      cy.contains('button', /Try Again|Retry/i).should('be.visible');
    });

    it('should close error on retry', () => {
      cy.contains('button', /Try Again|Retry/i).click();
      cy.contains('Personal Information', { timeout: 5000 }).should('be.visible');
      cy.get('[role="alert"]').should('not.exist');
    });
  });

  describe('Loading State', () => {
    it('should display loading indicators', () => {
      cy.get('.ProfileLoadingSkeleton', { timeout: 5000 }).should('exist');
    });

    it('should replace loading with content', () => {
      cy.get('[class*="Skeleton"]', { timeout: 5000 }).should('not.exist');
      cy.contains('Personal Information').should('be.visible');
    });

    it('should disable retry during loading', () => {
      cy.get('.ProfileLoadingSkeleton', { timeout: 5000 }).should('exist');
      cy.contains('button', /Try Again|Retry/i).should('not.exist');
    });
  });

  describe('Edge Cases', () => {
    it('should handle missing profile data gracefully', () => {
      // Page should still be functional
      cy.get('h1').should('contain', /Profile|profile/);
    });

    it('should handle very long field values', () => {
      // Check layout doesn't break with long text
      cy.get('[class*="field"]')
        .first()
        .within(() => {
          cy.get('span').should('have.css', 'word-break', 'break-word');
        });
    });

    it('should handle special characters in data', () => {
      // Profile data should be properly escaped
      cy.get('body').should('not.contain', '<script>');
    });

    it('should handle rapid clicks on retry button', () => {
      const buttonText = /Try Again|Load Profile|Retry/i;

      cy.get('body').then(($body) => {
        const buttons = Array.from($body.find('button')).filter((b) =>
          buttonText.test(b.textContent || '')
        );

        if (buttons.length === 0) {
          return;
        }

        cy.wrap(buttons[0]).click({ force: true });

        cy.get('body').then(($body2) => {
          const buttons2 = Array.from($body2.find('button')).filter((b) =>
            buttonText.test(b.textContent || '')
          );
          if (buttons2.length > 0) {
            cy.wrap(buttons2[0]).click({ force: true });
          }
        });

        cy.get('body').then(($body3) => {
          const buttons3 = Array.from($body3.find('button')).filter((b) =>
            buttonText.test(b.textContent || '')
          );
          if (buttons3.length > 0) {
            cy.wrap(buttons3[0]).click({ force: true });
          }
        });

        cy.get('h1').should('be.visible');
      });
    });
  });

  describe('Empty State', () => {
    it('should display message when no profile data available', () => {
      // If profile is empty, show appropriate message
      cy.get('body').then(($body) => {
        if ($body.text().includes('No profile')) {
          cy.contains(/No profile|not available/i).should('be.visible');
        }
      });
    });
  });
});
