# Quickstart: Profile MFE Development

**Feature**: `001-profile-mfe` | **Date**: 2026-02-09 | **Status**: Development Ready

## Overview

This guide walks you through setting up, running, and deploying the Profile Micro-Frontend (MFE).

---

## Prerequisites

- **Node.js**: v18.0.0 or later
- **npm**: v9.0.0 or later
- **Git**: for version control

Verify:
```bash
node --version    # v18.x.x
npm --version     # v9.x.x
git --version     # git version x.x.x
```

---

## Setup

### 1. Clone and Install

```bash
# Clone the repository (if not already done)
git clone <repo-url> consumer-fin-profile-mfe
cd consumer-fin-profile-mfe

# Checkout the feature branch
git checkout 001-profile-mfe

# Install dependencies
npm install
```

### 2. Environment Configuration

Create a `.env.local` file for development:

```bash
# .env.local

# Profile service configuration
VITE_PROFILE_API_URL=mock

# Route base path (standalone development)
VITE_BASE_PATH=/

# Logging level: debug, info, warn, error
VITE_LOG_LEVEL=info

# Module Federation mode: standalone or remote
VITE_MFE_MODE=standalone
```

For host integration, the host will pass `basePath` and other props via the `mount()` API; no env config needed.

---

## Development

### Start Local Dev Server

```bash
npm run dev
```

**Output**:
```
  VITE v4.x.x  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  Profile: http://localhost:5173/profile
  ➜  press h to show help
```

Visit `http://localhost:5173/profile` to see the Profile page.

### Project Structure (Quick Reference)

```
src/
├── bootstrap.tsx           # Mount/unmount API exported to host
├── entry.tsx              # App root with Router
├── index.tsx              # Vite entry point
├── env.ts                 # Environment config
├── types/
│   ├── profile.ts         # Profile entity types
│   └── errors.ts          # Error types
├── services/
│   ├── mock-profile.service.ts
│   └── profile.hooks.ts   # useProfile() hook
├── utils/
│   ├── masking.ts         # Masking utilities
│   ├── routing.ts         # Route prefix resolution
│   └── accessibility.ts   # a11y helpers
├── store/
│   └── profile.store.ts   # Jotai atoms
├── components/
│   ├── ProfilePage.tsx    # Main container
│   ├── ProfileDisplay.tsx # Read-only fields
│   ├── ErrorState.tsx     # Error UI
│   ├── LoadingState.tsx   # Loading indicator
│   └── ErrorBoundary.tsx  # Error fallback
└── App.tsx                # Router setup
```

### Making Changes

**Example**: Update mock profile data:

```typescript
// src/services/mock-profile.service.ts
const MOCK_PROFILE: Profile = {
  id: 'demo-001',
  fullName: 'Rajesh Kumar',           // ← Change here
  email: 'rajesh.kumar@example.com',
  mobile: '+919876543210',
  dateOfBirth: '1990-05-15',
  panOrId: 'ABCDE1234F',
  address: {
    city: 'Bangalore',
    state: 'Karnataka',
    pinCode: '560001',
  },
};
```

Save and the dev server will hot-reload automatically.

---

## Testing

### Run Unit & Integration Tests

```bash
npm run test:unit
```

Watches for changes; press `q` to exit.

**Coverage Report**:
```bash
npm run test:unit:coverage
```

### Run E2E Tests (Cypress)

```bash
# Interactive mode (recommended for development)
npm run test:e2e

# Headless mode (CI)
npm run test:e2e:headless
```

### Lint & Format

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

---

## Build & Deployment

### Build for Production

```bash
npm run build
```

**Output**: `dist/` folder with:
- `mfe-profile.js` — Module Federation remote bundle
- `mfe-profile.mjs` — ES module variant
- Static assets (CSS, images, etc.)

### Build Size

Check bundle size:
```bash
npm run build
# Review .vite-plugin-visualizer.html for breakdown
```

**Target**: < 100KB gzipped

### Deploy to CDN or Static Host

```bash
# Example: deploy to S3
aws s3 sync dist/ s3://my-bucket/mfe-profile/

# Update host's Module Federation config with CDN URL:
# remotes: {
#   '@mfe/profile': 'https://cdn.example.com/mfe-profile/mfe-profile.js'
# }
```

---

## Standalone Mode (Local Demo)

### Run MFE Independently

```bash
npm run dev
```

Navigate to `http://localhost:5173/profile` to see the Profile page.

### Test Locally

1. **Load profile**: Page should display mock data with masked fields.
2. **Check masking**: Mobile shows last 4 digits (e.g., `**********3210`).
3. **Verify responsive**: Resize to mobile (≤768px) and desktop (≥1280px).
4. **Test error**: Open browser DevTools and mock a network error (see Error Simulation below).

---

## Host Integration Mode

### From Host Application

**Host vite.config.js**:
```javascript
import federation from '@module-federation/enhanced';

export default {
  plugins: [
    federation({
      name: 'host',
      remotes: {
        '@mfe/profile': 'http://localhost:5173/mfe-profile.js',
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
    }),
  ],
};
```

**Host React Component**:
```jsx
import { useEffect, useRef } from 'react';

export function ProfilePage() {
  const containerRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const { mfeApi } = await import('@mfe/profile/bootstrap');
      if (mounted && containerRef.current) {
        mfeApi.mount(containerRef.current, {
          basePath: '/mfe/profile',
        });
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return <div ref={containerRef} style={{ width: '100%' }} />;
}
```

**Run Host & MFE Together**:
```bash
# Terminal 1: Start MFE dev server
npm run dev

# Terminal 2: Start host dev server
cd ../host-app
npm run dev
# Visit http://localhost:3000/profile (or configured host URL)
```

---

## Accessibility Testing

### Manual Testing with Screen Reader

1. **Windows**: Use [NVDA](https://www.nvaccess.org/) (free).
2. **macOS**: Use built-in [VoiceOver](https://www.apple.com/accessibility/voiceover/).

**Test Steps**:
- Open Profile page.
- Activate screen reader and navigate through page.
- Verify masked fields are announced clearly (e.g., "Mobile ending in 3210").
- Check that all fields have labels.

### Automated Accessibility Checks

Tests include `cypress-axe` for automated violations:

```bash
npm run test:e2e
# Check test output for a11y violations
```

---

## Error Simulation (Testing)

### Mock Service Error

**Toggle error in code**:
```typescript
// In ProfilePage.tsx or test
import { setProfileServiceError } from '@/services/mock-profile.service';

// Simulate error
setProfileServiceError(true);
// Error UI should display

// Reset
setProfileServiceError(false);
```

**Or via DevTools**:
```javascript
// In browser console
import('@mfe/profile/services/mock-profile.service').then(mod => {
  mod.setProfileServiceError(true);
});
```

---

## Debugging

### Enable Debug Logging

```bash
# In .env.local
VITE_LOG_LEVEL=debug
```

Or in code:
```typescript
import { config } from '@/env';
console.log(config.logLevel); // "debug"
```

### React DevTools

1. Install [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools/) extension.
2. Open DevTools → Components tab.
3. Inspect component hierarchy and state.

### Jotai DevTools

Jotai state atoms are visible in React DevTools under Jotai.

---

## Common Tasks

### Add a New Field to Profile

1. **Update type** in `src/types/profile.ts`:
   ```typescript
   interface Profile {
     // ... existing fields
     newField: string;
   }
   ```

2. **Update mock data** in `src/services/mock-profile.service.ts`:
   ```typescript
   const MOCK_PROFILE: Profile = {
     // ... existing fields
     newField: 'value',
   };
   ```

3. **Render in UI** in `src/components/ProfileDisplay.tsx`:
   ```jsx
   <ProfileFieldRow label="New Field" value={profile.newField} />
   ```

4. **Test**:
   ```bash
   npm run test:unit
   npm run dev  # Verify in browser
   ```

### Update Masking Rules

Edit `src/utils/masking.ts`:
```typescript
export const DEFAULT_MASKING_RULES: Record<string, MaskingRule> = {
  mobile: {
    fieldName: 'mobile',
    maskChar: '*',
    visibleDigits: 4,  // ← Change here
  },
  // ...
};
```

Run tests:
```bash
npm run test:unit -- masking.test.ts
```

### Adjust Responsive Breakpoints

Edit `src/App.tsx` or styled-components:
```typescript
const BREAKPOINTS = {
  mobile: '768px',    // ← Change here
  desktop: '1280px',  // ← Change here
};
```

Verify in browser at both widths.

---

## Troubleshooting

### Dev Server Not Starting

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Module Federation Remote Not Loading

- Verify MFE dev server is running: `http://localhost:5173/mfe-profile.js`
- Check host's remote URL in `vite.config.js` matches.
- Check browser console for CORS/load errors.

### Tests Failing

```bash
# Update snapshots if intentional
npm run test:unit -- -u

# Check for console errors/warnings
npm run test:unit
```

### Profile Data Not Displaying

- Check `useProfile()` hook is called in `ProfilePage`.
- Verify `profileAtom` in Jotai store has data.
- Open DevTools → Network tab and confirm no errors.

---

## CI/CD & Deployment

### GitHub Actions (Example)

```yaml
# .github/workflows/deploy.yml
name: Deploy MFE

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run lint
      - run: npm run test:unit
      - run: npm run test:e2e:headless
      - run: npm run build
      - name: Deploy to CDN
        run: npm run deploy  # (custom script)
```

---

## Resources

- **Module Federation**: https://webpack.js.org/concepts/module-federation/
- **React Router**: https://reactrouter.com/
- **Jotai**: https://jotai.org/
- **Vite**: https://vitejs.dev/
- **Cypress**: https://www.cypress.io/

---

## Support & Questions

- **Issues**: File a GitHub issue in the repo.
- **Architecture**: See `plan.md` and `data-model.md` in `specs/001-profile-mfe/`.
- **API Contracts**: See `contracts/` in `specs/001-profile-mfe/`.

---

**Version**: 1.0.0 | **Last Updated**: 2026-02-09
