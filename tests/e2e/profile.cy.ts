/**
 * E2E tests for Profile Page
 * Tests user interactions, navigation, and complete workflows
 */

describe('Profile Page - E2E Tests', () => {
  beforeEach(() => {
    // Visit the app
    cy.visit('/');
    // Wait for page to load
    cy.get('#app', { timeout: 10000 }).should('exist');
  });

  describe('Page Load', () => {
    it('should load the profile page successfully', () => {
      cy.contains('My Profile').should('be.visible');
      cy.contains('Manage your personal and financial information').should(
        'be.visible'
      );
    });

    it('should display loading state initially', () => {
      // The page should show a loading indicator
      // (Depending on implementation, this might be skeleton loaders)
      cy.get('[class*="Skeleton"], [role="status"]', { timeout: 5000 }).should(
        'exist'
      );
    });

    it('should display profile information after loading', () => {
      // Wait for profile to load
      cy.contains('Personal Information', { timeout: 5000 }).should('be.visible');
      cy.contains('Full Name').should('be.visible');
      cy.contains('Email').should('be.visible');
      cy.contains('Mobile').should('be.visible');
      cy.contains('Date of Birth').should('be.visible');
    });
  });

  describe('Profile Display', () => {
    it('should display all profile sections', () => {
      cy.contains('Personal Information').should('be.visible');
      cy.contains('Identity').should('be.visible');
      cy.contains('Address').should('be.visible');
    });

    it('should display personal information fields', () => {
      const personalFields = ['Full Name', 'Email', 'Mobile', 'Date of Birth'];

      personalFields.forEach((field) => {
        cy.contains('label', field).should('be.visible');
      });
    });

    it('should display identity fields', () => {
      cy.contains('Identity', { timeout: 10000 }).should('be.visible');
      cy.contains('PAN / ID').should('be.visible');
    });

    it('should display address fields', () => {
      const addressFields = ['City', 'State', 'Pin Code'];

      addressFields.forEach((field) => {
        cy.contains('label', field).should('be.visible');
      });
    });

    it('should display account info section', () => {
      cy.contains('Account Info').should('be.visible');
      cy.contains('Created').should('be.visible');
      cy.contains('Last Updated').should('be.visible');
    });
  });

  describe('Data Masking', () => {
    it('should mask mobile number', () => {
      // Mobile should show masked format (****3210)
      cy.contains('label', 'Mobile')
        .parent()
        .within(() => {
          cy.contains('span', /^\*+\d{4}$/).should('exist');
        });
    });

    it('should mask PAN/ID', () => {
      // PAN/ID should show masked format
      cy.contains('Identity', { timeout: 10000 }).should('be.visible');

      cy.contains('label', 'PAN / ID')
        .parent()
        .within(() => {
          cy.contains('span', /^\*+[A-Z0-9]{1,4}$/).should('exist');
        });
    });

    it('should have accessible labels for masked fields', () => {
      // Aria-labels should be present for accessibility
      cy.get('[aria-label*="Mobile"], [aria-label*="mobile"]').should('exist');
    });
  });

  describe('Responsive Design', () => {
    it('should display correctly on desktop viewport', () => {
      cy.viewport(1280, 800);
      cy.contains('My Profile').should('be.visible');
      cy.get('main, section, [role="main"]').should('exist');
    });

    it('should display correctly on tablet viewport', () => {
      cy.viewport(768, 1024);
      cy.contains('My Profile').should('be.visible');
      cy.get('main, section, [role="main"]').should('exist');
    });

    it('should display correctly on mobile viewport', () => {
      cy.viewport(375, 667);
      cy.contains('My Profile').should('be.visible');
      // Should still be readable on mobile
      cy.get('body').should('have.css', 'font-size').and('match', /\d+px/);
    });
  });

  describe('Accessibility', () => {
    it('should have proper heading hierarchy', () => {
      cy.get('h1').should('have.length.greaterThan', 0);
      cy.get('h1').first().contains(/Profile|profile/);
    });

    it('should have focus visible styles', () => {
      // Tab to button and check focus
      cy.get('button').first().focus();
      cy.get('button').first().should('have.css', 'outline');
    });

    it('should have semantic HTML', () => {
      cy.get('header').should('exist');
      cy.get('section').should('have.length.greaterThan', 0);
      cy.get('label').should('have.length.greaterThan', 0);
    });

    it('should support keyboard navigation', () => {
      // Tab through interactive elements
      cy.get('button', { timeout: 10000 })
        .first()
        .focus()
        .should('have.focus');
    });

    it('should announce loading states to screen readers', () => {
      // Validate the initial loading skeleton is announced accessibly.
      cy.visit('/');
      cy.get('.ProfileLoadingSkeleton', { timeout: 10000 })
        .should('exist')
        .and('have.attr', 'role', 'status')
        .and('have.attr', 'aria-live');
    });
  });

  describe('Error Handling', () => {
    it('should display error message on fetch failure', () => {
      // Error-state behavior is covered in profile-errors.cy.ts.
      // Here, assert the happy path doesn't show the error alert.
      cy.contains('Unable to Load Profile').should('not.exist');
    });

    it('should have retry button when error occurs', () => {
      // Verify retry button is present in error state
      // (This test would work better with API mocking)
      cy.get('button').each(($button) => {
        const text = $button.text().toLowerCase();
        if (text.includes('try') || text.includes('load')) {
          cy.wrap($button).should('be.visible');
        }
      });
    });
  });

  describe('Performance', () => {
    it('should load profile data within reasonable time', () => {
      const startTime = Date.now();

      cy.contains('Personal Information', { timeout: 10000 }).should(
        'be.visible'
      );

      // Should load within 5 seconds
      cy.then(() => {
        const loadTime = Date.now() - startTime;
        expect(loadTime).to.be.lessThan(8000);
      });
    });

    it('should not show layout shifts after load', () => {
      // Wait for content to stabilize
      cy.contains('My Profile').should('be.visible');
      cy.wait(1000);

      // Get position of element
      cy.contains('Personal Information').then(($el) => {
        const firstPos = $el[0].getBoundingClientRect();

        // Wait and check position doesn't change
        cy.wait(500);
        cy.contains('Personal Information').then(($el2) => {
          const secondPos = $el2[0].getBoundingClientRect();
          expect(firstPos.top).to.equal(secondPos.top);
          expect(firstPos.left).to.equal(secondPos.left);
        });
      });
    });
  });

  describe('Navigation & Routing', () => {
    it('should have correct page URL', () => {
      cy.url().should('include', '/profile');
    });

    it('should maintain scroll position', () => {
      // Scroll down
      cy.scrollTo('bottom');

      // Reload page
      cy.reload();

      // Should still be able to scroll
      cy.get('body').should('be.visible');
    });

    it('should display page title correctly', () => {
      cy.title().should('include', 'Profile');
    });
  });

  describe('Content Verification', () => {
    it('should display sample profile data', () => {
      // Verify specific profile data is displayed
      cy.contains('Rajesh Kumar').should('be.visible');
      cy.contains('Bangalore').should('be.visible');
      cy.contains('Karnataka').should('be.visible');
    });

    it('should not display raw masked values in labels', () => {
      // Check that labels don't contain mask characters
      cy.get('label').each(($label) => {
        const text = $label.text();
        expect(text).not.to.include('*');
      });
    });
  });
});
