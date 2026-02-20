# Running Tests - Quick Start

## Prerequisites

- Node.js 18+ installed
- Project dependencies: `npm install`
- Dev server running (for E2E tests): `npm run dev`

## Quick Commands

### Run Unit Tests
```bash
npm run test:unit
```
Runs all unit tests in watch mode. Press `q` to quit.

### Run E2E Tests (Interactive)
```bash
# First, start the dev server in another terminal
npm run dev

# Then in another terminal, open Cypress UI
npm run test:e2e
```

### Run E2E Tests (Headless)
```bash
npm run test:e2e:headless
```
Requires dev server running in background.

### Run All Tests with Coverage
```bash
npm run test:unit:coverage
```
Generates HTML coverage report in `coverage/index.html`

### Quick Validation
```bash
npm run validate
```
Runs: linting + type-check + unit tests

---

## Test File Locations

| Type | Location | Pattern |
|------|----------|---------|
| Unit | `tests/unit/**/*.test.ts` | hooks, services, store, utils |
| E2E | `tests/e2e/**/*.cy.ts` | profile.cy.ts, profile-errors.cy.ts |

---

## What Gets Tested

### Unit Tests (657 lines)
- ✅ `useProfile` hook - data fetching, error handling
- ✅ Mock profile service - API calls, error injection  
- ✅ Jotai store - state atoms, derived values
- ✅ Masking utils - field masking, accessibility labels

### E2E Tests (319 lines)
- ✅ Profile page load and display
- ✅ Data masking in UI
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Accessibility (keyboard, screen readers, focus)
- ✅ Error handling and retry
- ✅ Performance and loading states

---

## Test Results Format

### Vitest Output
```
✓ useProfile Hook (6 tests)
  ✓ should fetch profile on mount
  ✓ should handle errors
  ✓ should refetch on demand

✓ Profile Store (20 tests)
  ✓ should initialize atoms
  ✓ should set profile data
  ✓ should manage state
```

### Cypress Output
```
✓ Profile Page (30+ tests)
  ✓ Page Load
  ✓ Profile Display
  ✓ Data Masking
  ✓ Responsive Design
  ✓ Accessibility
  ✓ Error Scenarios
```

---

## Debugging Tests

### Debug Unit Test
```bash
# Run specific test file
npm run test:unit tests/unit/hooks/useProfile.test.ts

# Run tests matching name
npm run test:unit -t "should fetch"

# Verbose output
npm run test:unit -- --reporter=verbose
```

### Debug E2E Test
```bash
# Open Cypress with specific spec
npm run test:e2e -- --spec "tests/e2e/profile.cy.ts"

# Pause test execution
# In your test, call: cy.pause()

# Debug mode
DEBUG=cypress:* npm run test:e2e:headless
```

---

## Common Issues

### "Cannot find module" errors
```bash
# Ensure all dependencies installed
npm install

# Clear cache
npm cache clean --force
rm -rf node_modules
npm install
```

### E2E tests timeout
```bash
# Make sure dev server is running on port 5173
npm run dev

# Check in another terminal
curl http://localhost:5173
```

### Tests pass locally but fail in CI
- Clear cache: `npm cache clean --force`
- Use same Node version: `node -v` should be 18+
- Install with same npm: `npm -v` should be 9+

---

## Coverage Report

After running tests with coverage:
```bash
npm run test:unit:coverage
```

Open the HTML report:
- Windows: `start coverage/index.html`
- macOS: `open coverage/index.html`
- Linux: `xdg-open coverage/index.html`

Target: **80%+ code coverage**

---

## For More Details

See **TESTING.md** for:
- Comprehensive testing guide
- Writing new tests
- Testing best practices
- CI/CD integration
- Full troubleshooting guide

---

**Happy testing! 🧪**
