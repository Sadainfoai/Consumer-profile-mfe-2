# Contract: Module Federation Mount API

**Feature**: `001-profile-mfe` | **Date**: 2026-02-09 | **Version**: 1.0.0

## Overview

This contract defines the Module Federation mount/unmount API that allows a host shell to dynamically load and integrate the Profile MFE at runtime without requiring a rebuild of either the host or the MFE.

## Exported Modules (from `vite.config.ts`)

The MFE exposes the following modules via Module Federation:

| Module | Export | Purpose |
|--------|--------|---------|
| `./bootstrap` | `mfeApi`, `MFEApi`, `MountProps` | Mount/unmount API for host integration |
| `./entry` | Default export (App component) | App root for standalone or host-embedded execution |

## Bootstrap Module API

### Interface: `MFEApi`

```typescript
// src/bootstrap.tsx

export interface MountProps {
  /**
   * Base path for routing (e.g., "/mfe/profile").
   * Router will prefix all routes with this path.
   * Optional; defaults to "/" for standalone mode.
   */
  basePath?: string;

  /**
   * Callback fired when MFE navigates to a new internal route.
   * Host can use this to sync URL without page reload.
   * Optional.
   */
  onNavigate?: (pathname: string) => void;

  /**
   * Locale override (e.g., "en-US", "hi-IN").
   * If not provided, MFE will use browser locale.
   * Optional.
   */
  locale?: string;

  /**
   * Additional application context (e.g., theme, user ID).
   * If not provided, MFE uses defaults.
   * Optional.
   */
  context?: Record<string, unknown>;
}

export interface MFEApi {
  /**
   * Mount the MFE into a container element.
   * @param container - Target DOM element to render into.
   * @param props - Optional configuration for the MFE.
   */
  mount(container: HTMLElement, props?: MountProps): void;

  /**
   * Unmount the MFE from a container element.
   * Cleans up React state, event listeners, and DOM.
   * @param container - Target DOM element where MFE was mounted.
   */
  unmount(container: HTMLElement): void;

  /**
   * Get current MFE version (optional utility).
   */
  version?: string;
}

export const mfeApi: MFEApi = {
  mount(container, props) {
    // Implementation: see below
  },
  unmount(container) {
    // Implementation: see below
  },
  version: '1.0.0',
};
```

## Mount Implementation

### Overview

When `mount()` is called, the MFE:
1. Resolves the `basePath` from props or environment.
2. Creates a React root in the target container.
3. Renders `App` component with route configuration.
4. Sets up event listeners for route changes (if `onNavigate` provided).

### Detailed Flow

```typescript
import { createRoot } from 'react-dom/client';
import App from './App';

let root: ReturnType<typeof createRoot> | null = null;
let currentContainer: HTMLElement | null = null;

export function mount(container: HTMLElement, props?: MountProps): void {
  if (!container) {
    throw new Error('Mount container is required');
  }

  currentContainer = container;

  // Resolve base path
  const basePath = props?.basePath || process.env.VITE_BASE_PATH || '/';

  // Create React root
  root = createRoot(container);

  // Render app with context
  root.render(
    <MFEProvider
      basePath={basePath}
      onNavigate={props?.onNavigate}
      locale={props?.locale}
      context={props?.context}
    >
      <App />
    </MFEProvider>
  );
}
```

## Unmount Implementation

### Overview

When `unmount()` is called, the MFE:
1. Unmounts React from the container.
2. Cleans up all event listeners.
3. Clears the container DOM.

### Detailed Flow

```typescript
export function unmount(container: HTMLElement): void {
  if (!root || currentContainer !== container) {
    console.warn('MFE not mounted in this container or already unmounted');
    return;
  }

  root.unmount();
  root = null;
  currentContainer = null;

  // Clear container
  container.innerHTML = '';
}
```

## Shared Dependencies Configuration

The MFE declares shared dependencies to avoid duplication:

```javascript
// vite.config.ts
shared: {
  react: {
    singleton: true,
    requiredVersion: '^18.0.0',
    strictVersion: false,
  },
  'react-dom': {
    singleton: true,
    requiredVersion: '^18.0.0',
    strictVersion: false,
  },
  'react-router-dom': {
    singleton: true,
    requiredVersion: '^6.0.0',
    strictVersion: false,
  },
  jotai: {
    singleton: true,
    requiredVersion: '^2.0.0',
    strictVersion: false,
  },
}
```

**Strategy**: 
- `singleton: true` ensures only one instance of each lib is loaded.
- `strictVersion: false` allows minor version mismatches (backward compat).
- Host's version takes precedence; MFE uses host's version if available.

## Host Integration Example

### Basic Mount (Vanilla JS)

```javascript
// In host application
import('@mfe/profile/bootstrap').then(({ mfeApi }) => {
  const container = document.getElementById('profile-mount-point');
  mfeApi.mount(container, {
    basePath: '/mfe/profile',
    locale: 'en-US',
  });
});
```

### React Host Integration

```jsx
import { useEffect, useRef } from 'react';

export function ProfilePage() {
  const containerRef = useRef(null);
  const mfeApiRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const { mfeApi } = await import('@mfe/profile/bootstrap');
      mfeApiRef.current = mfeApi;

      if (mounted && containerRef.current) {
        mfeApi.mount(containerRef.current, {
          basePath: '/mfe/profile',
          onNavigate: (pathname) => {
            // Sync host router if needed
            console.log('MFE navigated to:', pathname);
          },
          locale: 'en-US',
        });
      }
    })();

    return () => {
      mounted = false;
      if (mfeApiRef.current && containerRef.current) {
        mfeApiRef.current.unmount(containerRef.current);
      }
    };
  }, []);

  return <div ref={containerRef} />;
}
```

## Module Federation Config (Host Side)

Host must configure the MFE as a remote:

### Webpack

```javascript
// Host webpack config
const deps = require('./package.json').dependencies;

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'host',
      remotes: {
        '@mfe/profile': 'profileMfe@http://localhost:5173/profile-mfe.js',
      },
      shared: {
        react: { singleton: true, requiredVersion: deps.react },
        'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
      },
    }),
  ],
};
```

### Vite

```javascript
// Host vite config
import federation from '@module-federation/enhanced/dist/index.js';

export default defineConfig({
  plugins: [
    federation({
      name: 'host',
      remotes: {
        '@mfe/profile': {
          external: 'http://localhost:5173/profile-mfe.js',
          shareScope: 'default',
        },
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
    }),
  ],
});
```

## Testing the Mount API

### Unit Test

```typescript
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mfeApi } from './bootstrap';

describe('MFE Mount API', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    mfeApi.unmount(container);
    document.body.removeChild(container);
  });

  it('mounts successfully', () => {
    expect(() => {
      mfeApi.mount(container, { basePath: '/mfe' });
    }).not.toThrow();
    expect(container.innerHTML).not.toBe('');
  });

  it('unmounts successfully', () => {
    mfeApi.mount(container, { basePath: '/mfe' });
    expect(container.innerHTML).not.toBe('');
    mfeApi.unmount(container);
    expect(container.innerHTML).toBe('');
  });

  it('respects basePath prop', () => {
    mfeApi.mount(container, { basePath: '/custom/path' });
    // Verify router is configured with correct basePath
    // (Implementation-specific test)
  });

  it('supports onNavigate callback', async () => {
    const onNavigate = vi.fn();
    mfeApi.mount(container, { basePath: '/mfe', onNavigate });
    // Simulate navigation and verify callback is called
    // (Implementation-specific test)
  });
});
```

### E2E Test

```typescript
import { defineConfig } from 'cypress';

describe('MFE Mount API (E2E)', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/host-test-page');
  });

  it('mounts Profile MFE on host page', () => {
    // Host page has a button to mount MFE
    cy.get('[data-cy="mount-mfe"]').click();
    // Verify Profile page renders
    cy.get('[data-cy="profile-page"]').should('exist');
    cy.get('[data-cy="profile-full-name"]').should('contain', 'Rajesh Kumar');
  });

  it('respects host-controlled base path', () => {
    // Mount at custom basePath
    cy.get('[data-cy="mount-mfe"]').click();
    // Verify routes work relative to basePath
    cy.visit('http://localhost:3000/mfe/profile');
    cy.get('[data-cy="profile-page"]').should('exist');
  });

  it('unmounts cleanly', () => {
    cy.get('[data-cy="mount-mfe"]').click();
    cy.get('[data-cy="profile-page"]').should('exist');
    cy.get('[data-cy="unmount-mfe"]').click();
    cy.get('[data-cy="profile-page"]').should('not.exist');
  });
});
```

## Error Handling

### Container Validation

```typescript
export function mount(container: HTMLElement, props?: MountProps): void {
  if (!container) {
    throw new Error(
      'Mount container is required and must be a valid DOM element'
    );
  }

  if (!(container instanceof HTMLElement)) {
    throw new TypeError('Container must be an HTMLElement');
  }

  // ... proceed with mount
}
```

### Unmount Safety

```typescript
export function unmount(container: HTMLElement): void {
  if (!container) {
    console.warn('Unmount container not provided');
    return;
  }

  if (root !== null) {
    root.unmount();
    root = null;
  }

  currentContainer = null;
  // Safe to call even if not mounted
}
```

## Versioning & Compatibility

- **API Version**: 1.0.0 (semver).
- **Backward Compatibility**: Minor version updates maintain backward compatibility; breaking changes increment major version.
- **Deprecation**: Deprecated methods will be marked with `@deprecated` JSDoc and removed in next major version.

---

**Contract Version**: 1.0.0 | **Status**: Stable | **Last Updated**: 2026-02-09
