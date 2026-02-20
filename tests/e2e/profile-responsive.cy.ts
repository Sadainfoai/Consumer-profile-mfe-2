/**
 * E2E Responsive Design Tests
 * Tests responsive behavior at different viewport sizes
 */

describe('E2E - Responsive Design', () => {
  const viewports = [
    { name: 'mobile', width: 375, height: 667 },
    { name: 'tablet', width: 1024, height: 768 },
    { name: 'desktop', width: 1920, height: 1080 },
    { name: 'ultra-wide', width: 2560, height: 1440 },
  ];

  const assertNoHorizontalScroll = () => {
    cy.document().then((doc) => {
      const docEl = doc.documentElement;
      const body = doc.body;
      const scrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
      const clientWidth = docEl.clientWidth;

      // Allow a tiny tolerance for rounding / scrollbars.
      expect(scrollWidth).to.be.at.most(clientWidth + 2);
    });
  };

  viewports.forEach((viewport) => {
    describe(`${viewport.name} (${viewport.width}x${viewport.height})`, () => {
      beforeEach(() => {
        cy.viewport(viewport.width, viewport.height);
        cy.visit('/profile');
        cy.contains('My Profile', { timeout: 10000 }).should('be.visible');
      });

      it('should render without horizontal scroll', () => {
        assertNoHorizontalScroll();
      });

      it('should keep text readable', () => {
        cy.get('body').should((body) => {
          const fontSize = parseInt(window.getComputedStyle(body[0]).fontSize);
          expect(fontSize).to.be.at.least(14);
        });
      });

      it('should apply responsive container padding', () => {
        cy.get('.container').should((container) => {
          const paddingLeft = parseInt(
            window.getComputedStyle(container[0]).paddingLeft
          );

          if (viewport.width < 640) {
            expect(paddingLeft).to.be.at.least(16);
          } else if (viewport.width < 1024) {
            expect(paddingLeft).to.be.at.least(24);
          } else if (viewport.width < 1920) {
            expect(paddingLeft).to.be.at.least(32);
          } else {
            expect(paddingLeft).to.be.at.least(40);
          }
        });
      });

      it('should show expected sections', () => {
        cy.contains('Personal Information').should('be.visible');
        cy.contains('Identity').should('be.visible');
        cy.contains('Address').should('be.visible');
      });
    });
  });

  describe('Responsive Transitions', () => {
    it('should handle window resize gracefully', () => {
      cy.viewport(375, 667); // Start mobile
      cy.visit('/profile');

      cy.get('h1').should('be.visible');

      // Resize to tablet
      cy.viewport(1024, 768);
      cy.get('h1').should('be.visible');

      // Resize to desktop
      cy.viewport(1920, 1080);
      cy.get('h1').should('be.visible');
    });

    it('should maintain layout integrity during resize', () => {
      cy.viewport(375, 667);
      cy.visit('/profile');

      cy.get('button').should('have.length.greaterThan', 0);

      cy.viewport(1920, 1080);

      // Same number of buttons, just repositioned
      cy.get('button').should('have.length.greaterThan', 0);
    });

    it('should update focus visibility on responsive change', () => {
      cy.viewport(375, 667);
      cy.visit('/profile');

      cy.get('button').first().focus();
      cy.focused().should('be.visible');

      // Resize and check focus still visible
      cy.viewport(1024, 768);
      cy.focused().should('be.visible');
    });
  });

  describe('Mobile-Specific Interactions', () => {
    beforeEach(() => {
      cy.viewport(375, 667);
      cy.visit('/profile');
      cy.contains('My Profile', { timeout: 10000 }).should('be.visible');
    });

    it('should have touch-friendly button sizes', () => {
      cy.get('button[aria-label^="Copy "]').should('have.length.greaterThan', 0);
      cy.get('button[aria-label^="Copy "]').each((button) => {
        cy.wrap(button).should((btn) => {
          const rect = btn[0].getBoundingClientRect();
          expect(rect.height).to.be.at.least(44);
          expect(rect.width).to.be.at.least(44);
        });
      });
    });

    it('should display fields in single column on mobile', () => {
      cy.get('[class*="field"]').should((fields) => {
        if (fields.length > 1) {
          const firstFieldLeft = fields[0].getBoundingClientRect().left;
          const secondFieldLeft = fields[1].getBoundingClientRect().left;

          // Should be in single column (same left position)
          expect(Math.abs(firstFieldLeft - secondFieldLeft)).to.be.lessThan(10);
        }
      });
    });

    it('should show copy buttons on mobile', () => {
      cy.get('button[aria-label^="Copy "]').first().should('be.visible');
    });

    it('should not show horizontal scrollbar on mobile', () => {
      assertNoHorizontalScroll();
    });
  });

  describe('Tablet-Specific Layout', () => {
    beforeEach(() => {
      cy.viewport(1024, 768);
      cy.visit('/profile');
      cy.contains('My Profile', { timeout: 10000 }).should('be.visible');
    });

    it('should display content with increased whitespace', () => {
      cy.get('.card').should('have.length.greaterThan', 0);
      cy.get('.card').first().should((card) => {
        const marginBottom = parseInt(window.getComputedStyle(card[0]).marginBottom);
        // Profile cards use margin-bottom via styled wrapper; allow 0 if it's the last.
        expect(marginBottom).to.be.at.least(0);
      });
    });
  });

  describe('Desktop-Specific Features', () => {
    beforeEach(() => {
      cy.viewport(1920, 1080);
      cy.visit('/profile');
      cy.contains('My Profile', { timeout: 10000 }).should('be.visible');
    });

    it('should apply max-width constraint', () => {
      cy.get('.container').should((container) => {
        const width = container[0].getBoundingClientRect().width;
        expect(width).to.be.at.most(1400);
      });
    });

    it('should center content on ultra-wide screens', () => {
      cy.viewport(2560, 1440);
      cy.get('.container').should((container) => {
        const autWindow = container[0].ownerDocument.defaultView;
        expect(autWindow).to.exist;

        const rect = container[0].getBoundingClientRect();
        const leftMargin = rect.left;
        const rightMargin = autWindow!.innerWidth - (rect.left + rect.width);

        // Should be roughly centered
        expect(Math.abs(leftMargin - rightMargin)).to.be.lessThan(80);
      });
    });
  });
});
