# Testing Guide

This document describes the test suite for the Consumer Finance Profile Micro-Frontend.

## Overview

The project includes comprehensive test coverage across three levels:

1. **Unit Tests** (Vitest) - Test individual functions, hooks, and components
2. **Integration Tests** (Vitest) - Test how multiple units work together
3. **E2E Tests** (Cypress) - Test complete user workflows

## Test Structure

```
tests/
├── unit/                          # Unit tests with Vitest
│   ├── hooks/
│   │   └── useProfile.test.ts    # useProfile hook tests
│   ├── services/
│   │   └── mock-profile.service.test.ts  # Profile service tests
│   ├── store/
│   │   └── profile.store.test.ts # Jotai atom tests
│   └── utils/
│       └── masking.test.ts       # Masking utility tests
├── e2e/                           # E2E tests with Cypress
│   ├── profile.cy.ts             # Main profile page tests
│   └── profile-errors.cy.ts      # Error scenario tests
└── setup.ts                       # Vitest global setup
```

## Unit Tests

### Running Unit Tests

```bash
# Run all unit tests
npm run test:unit

# Run in watch mode (auto-rerun on file changes)
npm run test:unit:watch

# Run with coverage report
npm run test:unit:coverage
```

### Unit Test Files

#### `useProfile.test.ts`
Tests the custom `useProfile` hook for:
- Initial data fetching on mount
- Conditional fetching (shouldFetch prop)
- Error handling and recovery
- Manual refetch functionality
- State reset

**Key test cases:**
```typescript
✓ should fetch profile on mount when shouldFetch is true
✓ should not fetch on mount when shouldFetch is false
✓ should handle fetch errors gracefully
✓ should refetch profile on demand
✓ should reset profile state
```

#### `mock-profile.service.test.ts`
Tests the mock profile service for:
- Profile data fetching
- Profile updates
- Error injection and handling
- Data structure validation

**Key test cases:**
```typescript
✓ should return mock profile successfully
✓ should return error when service error is set
✓ should include all required profile fields
✓ should include timestamps
✓ should update profile with partial data
✓ should update lastUpdated timestamp
✓ should handle update errors
✓ should preserve original data when updating partial fields
✓ should set and get service errors
✓ should clear service errors
✓ should apply errors to both fetch and update operations
```

#### `profile.store.test.ts`
Tests the Jotai state management for:
- Primary atoms (profile, loading, error)
- Derived atoms (hasError, isIdle, profileName, profileEmail)
- Action atoms (reset, setError, setLoading)
- State consistency

**Key test cases:**
```typescript
✓ should initialize atoms with correct defaults
✓ should set and update profile data
✓ should manage loading state
✓ should manage error state
✓ should derive hasErrorAtom from errorAtom
✓ should derive isIdleAtom correctly
✓ should derive profileNameAtom from profile
✓ should derive profileEmailAtom from profile
✓ should reset all state
✓ should maintain state consistency across updates
```

#### `masking.test.ts`
Tests sensitive field masking for:
- Mobile number masking
- PAN/ID masking
- Custom mask characters and visible digits
- Accessible labels for screen readers

**Key test cases:**
```typescript
✓ should mask mobile number showing last 4 digits
✓ should mask PAN/ID showing last 4 characters
✓ should handle shorter values gracefully
✓ should use custom mask character
✓ should use custom visible digits count
✓ should return accessible label for masked mobile
✓ should return accessible label for masked PAN/ID
✓ should be screen-reader friendly
✓ should always show last 4 visible digits
```

## E2E Tests

### Running E2E Tests

```bash
# Open Cypress Test Runner (interactive)
npm run test:e2e

# Run Cypress in headless mode (CI/CD)
npm run test:e2e:headless

# Run specific test file
npm run test:e2e -- --spec "tests/e2e/profile.cy.ts"

# Run with specific browser
npm run test:e2e -- --browser chrome
npm run test:e2e -- --browser firefox
```

### E2E Test Files

#### `profile.cy.ts`
Main profile page tests covering:
- Page load and initialization
- Profile data display
- All sections and fields visibility
- Data masking in UI
- Responsive design (desktop, tablet, mobile)
- Accessibility features
- Keyboard navigation
- Screen reader support
- Performance metrics

**Key test scenarios:**
```typescript
✓ Page Load
  - should load profile page successfully
  - should display loading state initially
  - should display profile information after loading

✓ Profile Display
  - should display all profile sections
  - should display personal information fields
  - should display identity fields
  - should display address fields
  - should display account info section

✓ Data Masking
  - should mask mobile number
  - should mask PAN/ID
  - should have accessible labels for masked fields

✓ Responsive Design
  - should display correctly on desktop viewport
  - should display correctly on tablet viewport
  - should display correctly on mobile viewport

✓ Accessibility
  - should have proper heading hierarchy
  - should have focus visible styles
  - should have semantic HTML
  - should support keyboard navigation
  - should announce loading states to screen readers

✓ Performance
  - should load profile data within reasonable time
  - should not show layout shifts after load
```

#### `profile-errors.cy.ts`
Error scenario tests covering:
- Error state display
- Error recovery and retry
- Loading states
- Edge cases and boundary conditions
- Empty states

**Key test scenarios:**
```typescript
✓ Error State
  - should display error message on fetch failure
  - should have visible retry button
  - should close error on retry

✓ Loading State
  - should display loading indicators
  - should replace loading with content
  - should disable retry during loading

✓ Edge Cases
  - should handle missing profile data gracefully
  - should handle very long field values
  - should handle special characters in data
  - should handle rapid clicks on retry button

✓ Empty State
  - should display message when no profile data available
```

## Test Configuration

### Vitest Config (`vitest.config.ts`)

```typescript
{
  globals: true,              // No need to import describe, it, expect
  environment: 'jsdom',       // Browser-like environment
  setupFiles: ['./tests/setup.ts'],  // Global setup
  coverage: {
    provider: 'v8',           // V8 code coverage provider
    reporter: ['text', 'json', 'html'],
    exclude: [...]            // Exclude from coverage
  }
}
```

### Test Setup (`tests/setup.ts`)

Global utilities and mocks:
- `@testing-library/jest-dom` matchers
- `window.matchMedia` mock for responsive tests
- `IntersectionObserver` mock
- Custom test matchers
- Cleanup after each test

### Cypress Config (`cypress.config.ts`)

```typescript
{
  baseUrl: 'http://localhost:5173',
  e2e: {
    viewportWidth: 1366,
    viewportHeight: 768,
    specPattern: 'tests/e2e/**/*.cy.ts'
  }
}
```

## Writing New Tests

### Unit Test Template

```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('Feature Name', () => {
  beforeEach(() => {
    // Setup before each test
  });

  it('should do something', () => {
    // Arrange
    const input = 'value';

    // Act
    const result = functionUnderTest(input);

    // Assert
    expect(result).toBe('expected');
  });
});
```

### E2E Test Template

```typescript
describe('Feature Name', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/');
  });

  it('should do something', () => {
    cy.contains('text').should('be.visible');
    cy.get('button').click();
    cy.contains('result').should('exist');
  });
});
```

## Testing Best Practices

### Unit Tests
- ✅ Test behavior, not implementation
- ✅ Use descriptive test names
- ✅ Follow AAA pattern (Arrange, Act, Assert)
- ✅ Mock external dependencies
- ✅ Keep tests focused and isolated
- ✅ Use beforeEach for common setup
- ✅ Test error cases, not just happy paths

### E2E Tests
- ✅ Test user-visible behavior
- ✅ Use semantic selectors (role, label text)
- ✅ Avoid hard-coded timeouts
- ✅ Test across viewports
- ✅ Keep tests independent
- ✅ Use data-testid sparingly
- ✅ Test accessibility features

## Coverage Goals

Target coverage metrics:
- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

Check coverage with:
```bash
npm run test:unit:coverage
# Reports in: coverage/index.html
```

## Debugging Tests

### Vitest Debugging

```bash
# Run tests in watch mode
npm run test:unit:watch

# Run specific test file
npm run test:unit tests/unit/hooks/useProfile.test.ts

# Run specific test by name
npm run test:unit -t "should fetch profile"
```

### Cypress Debugging

```bash
# Open Cypress Test Runner
npm run test:e2e

# Run specific test in CLI
npm run test:e2e -- --spec "tests/e2e/profile.cy.ts"

# Enable debug mode
DEBUG=cypress:* npm run test:e2e:headless
```

### Console Logging

```typescript
// In unit tests
console.log('Debug:', variable);

// In E2E tests
cy.log('Debug:', 'message');
cy.pause();  // Pause test execution
```

## CI/CD Integration

Run all tests in CI/CD pipeline:

```bash
# Full validation suite
npm run validate

# Or individual commands
npm run lint              # Linting
npm run type-check        # Type checking
npm run test:unit         # Unit tests
npm run test:e2e:headless # E2E tests (requires running app)
```

## Troubleshooting

### Tests Failing Locally

```bash
# Clear cache and reinstall
rm -rf node_modules .vitest coverage
npm install

# Run tests with verbose output
npm run test:unit -- --reporter=verbose
```

### Cypress Issues

```bash
# Clear Cypress cache
npx cypress cache clear

# Run with specific browser
npm run test:e2e -- --browser chrome
```

### Timeout Issues

- Increase timeout for slow operations:
  ```typescript
  cy.visit('/', { timeout: 10000 });
  cy.contains('text', { timeout: 5000 });
  ```

## Resources

- [Vitest Docs](https://vitest.dev/)
- [Testing Library Docs](https://testing-library.com/)
- [Cypress Docs](https://docs.cypress.io/)
- [Jotai Testing](https://jotai.org/docs/guides/testing)
- [React Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

## Test Statistics

- **Total Test Files**: 6
- **Total Test Cases**: 100+
- **Code Coverage Target**: 80%+
- **E2E Test Scenarios**: 30+

---

**Last Updated**: February 2026
**Test Suite Version**: 1.0.0
