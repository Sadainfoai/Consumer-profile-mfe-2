# Implementation Plan: Profile Page (Profile MFE)

**Branch**: `001-profile-mfe` | **Date**: 2026-02-09 | **Spec**: [Feature Specification: Profile Page](./spec.md)

**Input**: Feature specification from `/specs/001-profile-mfe/spec.md`

## Summary

Build a standalone Profile micro-frontend (MFE) using Module Federation that displays read-only mock user profile information. The MFE must run independently and integrate at runtime into a host shell without rebuilding either party. The Profile page masks sensitive fields (mobile, PAN/ID), provides error handling with retry, and renders responsively across desktop and mobile breakpoints. The architecture must support route isolation (local `/profile` or host-prefixed paths), a mount/unmount API, and environment-based configuration for seamless integration.

## Technical Context

**Language/Version**: TypeScript 5.x, React 18.x
**Primary Dependencies**: React Router v6, @module-federation/enhanced (Vite), jotai (state), react-i18next (i18n), styled-components (CSS-in-JS)
**Storage**: N/A (mock profile data, in-memory state only)
**Testing**: Vitest (unit), Cypress (E2E), React Testing Library (component)
**Target Platform**: Web browser (desktop ≥1280px, mobile ≤768px)
**Project Type**: Web application (single Vite project, Module Federation remote)
**Performance Goals**: Initial load <2s, profile render <500ms, Lighthouse score ≥90 (performance)
**Constraints**: <100KB gzipped (MFE bundle), zero external backend calls, full accessibility compliance (WCAG AA)
**Scale/Scope**: Single micro-frontend exposing one page (Profile), ~5–10 UI components, ~3–5 utility modules, ~500–800 LOC implementation

## Constitution Check

**GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.**

| Principle | Status | Notes |
|-----------|--------|-------|
| Micro Frontend Architecture (MFE) | ✅ PASS | Module Federation with standalone & integrated modes |
| View-Only Privacy-First Design | ✅ PASS | No edit flows; mock data; masking rules applied |
| Tech Stack & Constraints | ✅ PASS | React + TypeScript; Vite + Module Federation; jotai, react-i18next, styled-components; routing supports prefix |
| Separation of Concerns | ✅ PASS | Routing layer, data service layer, UI components clearly separated |
| Quality & Delivery Bar | ✅ PASS | Demo-ready; error handling; responsive; tests included |
| Accessibility (Inclusive Design) | ✅ PASS | WCAG AA targets; keyboard nav; semantic HTML; screen reader support |

**All gates passed.** Proceed to Phase 0 research.

## Project Structure

### Documentation (this feature)

```text
specs/001-profile-mfe/
├── spec.md                          # Feature specification
├── plan.md                          # This file
├── research.md                      # Phase 0 output (if needed)
├── data-model.md                    # Phase 1 output (entity definitions)
├── quickstart.md                    # Phase 1 output (developer onboarding)
├── contracts/                       # Phase 1 output (API contracts)
│   ├── profile-service.contract.md
│   └── mount-api.contract.md
├── checklists/
│   └── requirements.md              # Spec quality checklist
└── tasks.md                         # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
consumer-fin-profile-mfe/
├── public/
│   └── index.html                   # Entry point for standalone dev server
├── src/
│   ├── bootstrap.tsx                # Module Federation bootstrap & mount API
│   ├── entry.tsx                    # App root (renders Router + shell)
│   ├── index.tsx                    # Vite entry point
│   ├── env.ts                       # Environment & feature flags
│   ├── types/
│   │   ├── profile.ts               # Profile entity types
│   │   └── errors.ts                # Error types
│   ├── services/
│   │   ├── mock-profile.service.ts  # Mock profile API
│   │   └── profile.hooks.ts         # useProfile() hook
│   ├── utils/
│   │   ├── masking.ts               # Masking logic (mobile, PAN/ID)
│   │   ├── routing.ts               # Route prefix resolution
│   │   └── accessibility.ts         # a11y helpers (aria labels, etc.)
│   ├── store/
│   │   └── profile.store.ts         # jotai atoms for profile state
│   ├── components/
│   │   ├── ProfilePage.tsx          # Main profile page container
│   │   ├── ProfileDisplay.tsx       # Profile field renderer (read-only)
│   │   ├── ErrorBoundary.tsx        # Error fallback UI
│   │   ├── LoadingState.tsx         # Spinner/skeleton
│   │   └── ErrorState.tsx           # Error message + retry
│   ├── pages/
│   │   └── ProfilePageRoute.tsx     # Route-level component
│   └── App.tsx                      # Router setup (local + prefix support)
├── tests/
│   ├── unit/
│   │   ├── masking.test.ts
│   │   ├── profile.service.test.ts
│   │   └── ProfileDisplay.test.tsx
│   ├── integration/
│   │   └── profile-page.integration.test.tsx
│   └── e2e/
│       └── profile.cy.ts            # Cypress E2E tests
├── vite.config.ts                   # Vite + Module Federation config
├── vitest.config.ts                 # Vitest unit test config
├── cypress.config.ts                # Cypress E2E config
├── package.json
├── tsconfig.json
├── .env.example                     # Environment variables
├── README.md
└── .gitignore
```

**Structure Decision**: Single Vite project with Module Federation remotes. The MFE exposes:
- A `bootstrap` export for mount/unmount.
- A `ProfilePage` route for routing-based mounting.
- Shared scope contracts for host integration.

This structure supports both standalone execution (via `npm run dev` on a local dev server) and runtime integration (host loads the remote MFE bundle at runtime and mounts it).

---

## Architecture Overview

### Module Federation Setup

**Host & Remote Roles**:
- **Standalone Mode**: The MFE acts as its own host; local dev server serves the app.
- **Integrated Mode**: An external host shell loads the MFE as a remote and mounts the Profile page at a host-controlled route.

**Shared Dependencies**:
```json
{
  "react": { "singleton": true, "requiredVersion": "^18.0.0" },
  "react-dom": { "singleton": true, "requiredVersion": "^18.0.0" },
  "react-router-dom": { "singleton": true, "requiredVersion": "^6.0.0" },
  "jotai": { "singleton": true, "requiredVersion": "^2.0.0" }
}
```

**Exposed Modules** (from `vite.config.ts`):
- `./bootstrap`: Mount/unmount API for host integration.
- `./entry`: App entry point (router + shell).

### Mount/Unmount API

The MFE exports a `bootstrap` module that provides:

```typescript
// src/bootstrap.tsx
export interface MFEApi {
  mount(container: HTMLElement, props?: MountProps): void;
  unmount(container: HTMLElement): void;
}

export interface MountProps {
  basePath?: string;      // Route prefix (e.g., "/mfe/profile")
  onNavigate?: (path: string) => void;
  locale?: string;        // Locale override
}

export const mfeApi: MFEApi = {
  mount(container, props) {
    // Render App at container with route prefix
  },
  unmount(container) {
    // Unmount React from container
  }
};
```

### Route Isolation

**Standalone Mode**:
- Exposes routes under local root: `/profile`, `/`, etc.
- No prefix required.

**Integrated Mode**:
- Accepts `basePath` prop from host.
- All routes prefixed with `basePath` (e.g., `/mfe/profile` → internal route `/profile`).
- Router configured with `<BrowserRouter basename={basePath}>`.

**Implementation**:
- `src/routing.ts` resolves `basePath` from environment or props.
- `src/App.tsx` wraps routes in `<BrowserRouter basename={resolvedBasePath}>`.

### Bootstrap Flow

**Standalone (Development)**:
1. User runs `npm run dev`.
2. Vite dev server starts (port 5173 or configured).
3. `src/index.tsx` loads and calls `ReactDOM.createRoot()` on `#app`.
4. `App.tsx` renders with no `basePath`.
5. Navigation to `/profile` works locally.

**Standalone (Production Bundle)**:
1. MFE bundle serves as a remote module.
2. Host shell loads the bundle dynamically via Module Federation.
3. Host calls `mfeApi.mount(container, { basePath: "/mfe/profile" })`.
4. MFE renders Profile at host-controlled location.

### Environment-Based Configuration

**File: `src/env.ts`**:
```typescript
export const config = {
  mode: process.env.MODE as 'standalone' | 'remote',
  profileServiceUrl: process.env.VITE_PROFILE_API_URL || 'mock',
  basePath: process.env.VITE_BASE_PATH || '/',
  logLevel: process.env.VITE_LOG_LEVEL || 'warn',
};
```

**Environment Variables** (`.env`, `.env.development`, `.env.production`):
- `VITE_PROFILE_API_URL`: Mock service endpoint (defaults to in-memory mock).
- `VITE_BASE_PATH`: Route prefix for standalone dev (e.g., `/`).
- `VITE_LOG_LEVEL`: Debug logging level.

### State Management

**Jotai Atoms** (`src/store/profile.store.ts`):
- `profileAtom`: Current profile object.
- `loadingAtom`: Loading state.
- `errorAtom`: Error message (if any).

**Hooks** (`src/services/profile.hooks.ts`):
- `useProfile()`: Fetch and manage profile lifecycle.
- `useProfileMasking()`: Apply masking rules.

### Error Handling

**Layers**:
1. **Service**: Mock profile service rejects on simulated error.
2. **Hook**: `useProfile()` catches errors, stores in `errorAtom`.
3. **UI**: `<ErrorState>` displays message + retry button.

**Error Boundary** (`ErrorBoundary.tsx`):
- Catches unexpected React errors.
- Displays fallback UI.
- Logs to console/tracking (if available).

### Accessibility

**Built-in**:
- Semantic HTML5 elements (`<fieldset>`, `<legend>`, `<label>`).
- ARIA labels for masked fields (e.g., `aria-label="Mobile ending in 1234"`).
- Focus management and visible focus indicators (CSS `:focus-visible`).
- Color contrast ≥4.5:1 for text.

**Testing**:
- Automated checks via `cypress-axe` in E2E tests.
- Manual verification with screen reader (NVDA/VoiceOver).

---

## Development Workflow

### Setup & Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start dev server**:
   ```bash
   npm run dev
   ```
   Opens `http://localhost:5173`, navigates to `http://localhost:5173/profile`.

3. **Build for production**:
   ```bash
   npm run build
   ```
   Outputs Module Federation remote bundle in `dist/`.

### Testing

- **Unit tests**: `npm run test:unit` (Vitest).
- **Integration tests**: Included in `npm run test:unit`.
- **E2E tests**: `npm run test:e2e` (Cypress).

### Linting & Formatting

- **Lint**: `npm run lint` (ESLint).
- **Format**: `npm run format` (Prettier).

### Host Integration

1. **In host shell**: Configure Module Federation to load this MFE as a remote:
   ```javascript
   // Host vite.config.ts
   remotes: {
     '@mfe/profile': 'http://localhost:5173/mfe-profile.js',
   }
   ```

2. **At runtime**: Host dynamically imports and mounts:
   ```typescript
   const { mfeApi } = await import('@mfe/profile/bootstrap');
   mfeApi.mount(document.getElementById('profile-container'), {
     basePath: '/mfe/profile'
   });
   ```

---

## Data Model

### Profile Entity

```typescript
interface Profile {
  id: string;
  fullName: string;
  email: string;
  mobile: string;           // Raw (unmasked)
  dateOfBirth: string;      // ISO date or readable format
  panOrId: string;          // Raw (unmasked)
  address: {
    city: string;
    state: string;
    pinCode: string;
  };
}
```

### Mock Profile Data

A single hardcoded profile for MVP demo:
```typescript
{
  id: 'demo-001',
  fullName: 'Rajesh Kumar',
  email: 'rajesh.kumar@example.com',
  mobile: '+919876543210',
  dateOfBirth: '1990-05-15',
  panOrId: 'ABCDE1234F',
  address: {
    city: 'Bangalore',
    state: 'Karnataka',
    pinCode: '560001'
  }
}
```

### API Contract

**Mock Service Endpoint** (in-memory):
- No real HTTP call; returns Promise after 500ms delay (simulates latency).
- Optional error path: rejects with `Error('Failed to fetch profile')`.

---

## Phase Checkpoints

### Phase 0: Research (if needed)
- Validate Module Federation setup with Vite.
- Confirm React Router v6 route prefix behavior.
- Document jotai atom initialization in SSR-like context (for host embedding).

### Phase 1: Design & Contracts (this document)
- **Deliverables**: plan.md ✅, data-model.md (see above), quickstart.md, contracts/.
- **Status**: In progress.

### Phase 2: Implementation Tasks
- Generate `tasks.md` via `/speckit.tasks` command.
- Tasks will be organized by user story (US1, US2, US3) as per spec.

---

## Dependencies & Constraints

### Dependencies
- **Runtime**: react, react-dom, react-router-dom, jotai, react-i18next, styled-components.
- **Build**: vite, @module-federation/enhanced.
- **Test**: vitest, @testing-library/react, cypress, cypress-axe.
- **Dev**: typescript, eslint, prettier.

### Known Constraints
- **Bundle Size**: Target <100KB gzipped; exclude large deps or tree-shake aggressively.
- **Backward Compatibility**: Shared React/React-DOM version MUST match host (v18.x).
- **Accessibility**: WCAG AA compliance required; no exceptions for MVP.

---

## Next Steps

1. **Phase 0 (Research)**: If any clarifications needed, document in `research.md`.
2. **Phase 1 (Design)**: Complete `data-model.md`, `quickstart.md`, and `contracts/`.
3. **Phase 2 (Tasks)**: Run `/speckit.tasks` to generate granular task list.
4. **Implementation**: Follow tasks to build and test the MFE.

---

**Version**: 0.1.0 | **Created**: 2026-02-09 | **Status**: Draft → Ready for Phase 1 Design Review
