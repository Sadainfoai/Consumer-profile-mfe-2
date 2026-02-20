# Complete Speckit Command Set for Consumer Finance Profile MFE

## Context

You want to recreate the **Consumer Finance Profile MFE** project using Speckit for a client demo. This project is a React 18 + TypeScript micro-frontend that displays read-only consumer financial profile information with masked sensitive fields, responsive layout, accessibility compliance, and Module Federation integration. The commands below are derived from analyzing the actual project structure, specs, constitution, plans, and tasks that Speckit generated.

---

## 1. `/constitution` — Project Foundation

```
/constitution
Define the overall vision and purpose of the project.

Project: Consumer Finance Profile Micro-Frontend (MFE)

Vision: Build a standalone, runtime-integrable micro-frontend that displays consumer financial profile information in a secure, accessible, and responsive manner.

Problem it solves: Consumers in financial services need a dedicated, embeddable UI to view and verify their personal profile details (name, email, mobile, PAN/ID, address) used for loan and account processing — without exposing raw sensitive data.

Target users:
- Primary: Consumer finance customers viewing their profile
- Secondary: Host application integrators embedding the MFE
- Tertiary: Developers maintaining and extending the MFE

Business goals:
- Provide a demo-ready, view-only profile page
- Enable runtime integration into any host application via Module Federation
- Ensure privacy compliance with field masking (mobile, PAN/ID)
- Meet accessibility standards (WCAG AA)

Success metrics:
- Profile page loads and renders within 2 seconds
- 100% masking coverage on sensitive fields
- Zero critical accessibility violations
- Responsive layout at desktop (>=1280px) and mobile (<=768px)
- Bundle size <100KB gzipped

Scope (included):
- View-only profile page with mocked data
- Sensitive field masking (mobile last 4, PAN/ID last 4)
- Error handling with user-friendly messages and retry
- Standalone and host-mounted dual-mode architecture
- Responsive layout across breakpoints
- Accessibility (keyboard navigation, screen reader, focus indicators, contrast)
- Unit tests (Vitest) and E2E tests (Cypress)

Scope (excluded):
- Edit/update profile flows (future phase)
- Real backend API integration (mock only for MVP)
- Authentication/authorization
- Dark mode (future consideration)

Core Principles:
1. Micro Frontend Architecture: Independently runnable standalone + runtime integrable via Module Federation mount/unmount API
2. View-Only Privacy-First Design: No edit flows in MVP; sensitive fields MUST be masked; mock data only
3. Tech Stack: React 18 + TypeScript, Vite, jotai (state), styled-components (styling), react-i18next (i18n ready), react-router-dom v6
4. Separation of Concerns: Clear separation between routing, data services, state, and UI components
5. Quality & Delivery Bar: Demo-ready, clean error handling, responsive, no dead code, comprehensive tests
6. Accessibility & Inclusive Design: WCAG AA target — keyboard operability, semantic HTML, visible focus, color contrast, screen reader support for masked values

Non-functional expectations:
- Performance: <2s load, <500ms render, Lighthouse >=90
- Security: No raw sensitive data exposure, masking enforced
- Scalability: Module Federation allows independent deployment
- Maintainability: Design tokens, typed interfaces, linted code
```

---

## 2. `/context` — Project Background

```
/context
Provide background and reference context for the project.

Industry/Domain: Consumer Finance / Banking / Lending
Application Type: Web-based Micro-Frontend (MFE), embeddable SPA component
Target Demo Audience: Client stakeholders, product managers, technical architects evaluating MFE architecture for financial services portals

Comparable Systems:
- Banking profile pages in apps like SBI YONO, HDFC NetBanking
- Micro-frontend architectures used by IKEA, Spotify, Zalando
- Module Federation patterns from webpack/Vite ecosystems

Fidelity Level: Functional prototype — fully working UI with mock data, no real backend, but production-grade code quality, testing, and accessibility

Key Context:
- This is a SINGLE micro-frontend (Profile page) that would be part of a larger consumer finance portal
- The MFE uses Module Federation to expose mount/unmount APIs for host integration
- Data is mocked locally (single demo profile: "Rajesh Kumar" with Indian financial context — PAN card, Indian mobile number, Bangalore address)
- The project follows a TDD approach (tests first)
- Styled-components with a comprehensive design token system for consistency
- Jotai for lightweight atom-based state management
- The project has two feature specs: 001-profile-mfe (core) and 002-enhanced-ui-design (visual polish)
```

---

## 3. `/specify` — Detailed Requirements

```
/specify
Break down the project into detailed functional and non-functional requirements.

Feature: Profile Page — Consumer Finance Profile MFE

User Stories (prioritized):

US1 (P1) - View Profile:
As a consumer finance customer, I want to view my basic profile information on a dedicated Profile page, so that I can verify my personal details used for loan and account processing.
- Display fields: Full Name, Email, Mobile (masked), Date of Birth, PAN/ID (masked), Address (city, state, pin code)
- Page is view-only — no edit/update controls
- Data served from mock profile service (800ms simulated latency)
- Masking: Mobile → all digits masked except last 4 (e.g., ******3210); PAN/ID → all chars masked except last 4 (e.g., ******234F)
- Error handling: When mock service fails, show user-friendly error message with retry button
- Screen reader support: Masked fields announced as "Mobile ending in 3210"

US2 (P2) - Responsive & Accessible View:
As a consumer using any device, I want the Profile page to be usable without horizontal scrolling and accessible via keyboard and screen readers.
- Desktop (>=1280px): Multi-column/card layout, generous spacing
- Tablet (768-1024px): 2-column adaptive layout
- Mobile (<=375px): Stacked vertical, touch-friendly (44px min targets)
- Keyboard navigation: All interactive elements tabbable
- Focus indicators: Visible 2px outline on focus
- Color contrast: >=4.5:1 (WCAG AA)
- Semantic HTML with ARIA labels

US3 (P3) - Runtime Integration & Standalone Mode:
As a host application integrator, I want the MFE to expose a mountable Profile route and run standalone.
- Standalone: npm run dev → http://localhost:5173/profile
- Mount API: mfeApi.mount(container, { basePath, onNavigate, locale })
- Unmount API: mfeApi.unmount(container)
- Route isolation: Supports host-controlled route prefix (e.g., /mfe/profile)
- Module Federation shared deps: react, react-dom, react-router-dom, jotai (singleton)

Functional Requirements:
- FR-001: Render Profile page with 7 read-only fields (fullName, email, mobile, dateOfBirth, panOrId, address.city, address.state, address.pinCode)
- FR-002: View-only MVP — no edit/update controls
- FR-003: Data from mock profile API with simulated network latency
- FR-004: Masking rules — mobile last 4 digits, PAN/ID last 4 characters
- FR-005: Error handling with user-friendly message and retry affordance
- FR-006: Responsive layout at desktop (>=1280px) and mobile (<=768px) without horizontal scroll
- FR-007: Standalone + Module Federation runtime integration
- FR-008: Accessibility — keyboard, focus indicators, semantic HTML, contrast, screen reader
- FR-009: Automated tests — unit tests for masking, E2E happy-path for load + error

Edge Cases:
- Missing fields: Show "Not provided" placeholder
- Long strings: Wrap gracefully, no horizontal overflow
- Short mobile/PAN: Mask available characters, show clear label
- Retry: No duplicate UI components on retry
- Double mount: Prevent with global flag

Data Model:
Profile { id, fullName, email, mobile, dateOfBirth, panOrId, address: { city, state, pinCode }, createdAt?, lastUpdated? }

Mock Data:
{ id: "demo-001", fullName: "Rajesh Kumar", email: "rajesh.kumar@example.com", mobile: "9876543210", dateOfBirth: "1990-05-15", panOrId: "ABCDE1234F", address: { city: "Bangalore", state: "Karnataka", pinCode: "560001" } }
```

---

## 4. `/architecture` — System Design

```
/architecture
Design the high-level system architecture.

Application Architecture:
- Type: Single-page Micro-Frontend (MFE) built with React 18 + TypeScript
- Build: Vite 5 with Module Federation plugin
- Output: ESM bundle (~dist/mfe-profile.mjs)

Architecture Layers:
1. Entry Layer: index.tsx (Vite entry) → bootstrap.tsx (MFE mount/unmount API)
2. Routing Layer: App.tsx with React Router v6, configurable basename
3. Page Layer: ProfilePageRoute.tsx — route-level component
4. Component Layer: ProfileField, Card, Section, Typography, Badge, Button, ErrorBoundary, LoadingState, Container, Grid, Spacer, FormInput
5. Hook Layer: useProfile (fetch + state), useProfileError (error management)
6. Service Layer: mock-profile.service.ts (simulated API with delay)
7. State Layer: Jotai atoms — profileAtom, isLoadingAtom, errorAtom + derived atoms
8. Utility Layer: masking.ts (sensitive field masking), routing.ts (path resolution), env.ts (config)
9. Style Layer: Design tokens (tokens.ts/tokens.css), globals.css, styled-components

Data Flow:
App mount → useProfile hook → mock-profile.service → Jotai atoms → ProfilePageRoute → ProfileField components (with masking applied)

Module Federation Config:
- Package: @consumer-fin/profile-mfe
- Exposes: ./bootstrap (mount/unmount API), ./entry (standalone entry)
- Shared: react (singleton), react-dom (singleton), react-router-dom (singleton), jotai (singleton)

Directory Structure:
src/
├── bootstrap.tsx          # MFE mount/unmount API
├── index.tsx              # Vite entry (standalone detection)
├── App.tsx                # Router + providers
├── env.ts                 # Environment config
├── types/profile.ts       # TypeScript interfaces
├── services/              # Mock profile service
├── hooks/                 # useProfile, useProfileError
├── store/                 # Jotai atoms
├── components/            # 13 reusable UI components
├── pages/                 # ProfilePageRoute
├── utils/                 # Masking, routing utilities
└── styles/                # Design tokens, CSS, globals

Deployment:
- Dev: Vite dev server at localhost:5173
- Build: ESM output with Terser minification, ES2020 target
- Integration: Host loads MFE bundle at runtime, calls mfeApi.mount()

Environment Variables:
- VITE_PROFILE_API_URL (default: mock)
- VITE_BASE_PATH (default: /)
- VITE_LOG_LEVEL (default: info)
- VITE_MFE_MODE (standalone | hosted)
```

---

## 5. `/plan` — Execution Strategy

```
/plan
Create a step-by-step implementation plan.

Implementation Phases:

Phase 1 — Project Setup:
- Initialize npm project with all scripts (dev, build, lint, format, test:unit, test:e2e, validate)
- Install core deps: react@18, react-dom@18, react-router-dom@6, jotai@2, react-i18next@13, styled-components@6
- Install build tools: vite@5, @vitejs/plugin-react, typescript@5
- Install test tools: vitest, @testing-library/react, cypress@13
- Install dev tools: eslint, prettier, @typescript-eslint
- Configure: tsconfig.json (strict, ES2020, path aliases), vite.config.ts (React plugin, Module Federation), vitest.config.ts (jsdom), cypress.config.ts, .eslintrc.json, .prettierrc, .env.example
- Create folder structure: src/ (components, pages, hooks, services, store, types, utils, styles), tests/ (unit, e2e), public/

Phase 2 — Foundation (Blocking):
- Types: Profile, Address, ProfileResponse interfaces
- Environment config: env.ts with mode detection
- Mock service: mock-profile.service.ts with 800ms delay, error injection
- State management: Jotai atoms (profile, loading, error + derived)
- Masking utilities: maskValue(), getMaskedLabel(), DEFAULT_MASKING_RULES
- Routing utilities: basePath resolution
- Bootstrap: mount/unmount MFE API
- Entry points: index.tsx (standalone), App.tsx (routing)
- Error boundary: React error catch + fallback UI
- Loading state component

Phase 3 — User Story 1: View Profile (P1 MVP):
- Write tests FIRST (TDD): unit tests for ProfileField, ProfilePage; E2E for happy path
- Implement ProfilePageRoute with useProfile hook
- Implement ProfileField component (label, value, masking, copy, loading skeleton)
- Implement error state with retry button
- Implement Card, Section, Typography, Container components
- Style with styled-components + design tokens
- Verify all tests pass

Phase 4 — User Story 2: Responsive & Accessible (P2):
- Write responsive tests (desktop, tablet, mobile viewports)
- Write accessibility tests (keyboard nav, screen reader, contrast)
- Implement responsive breakpoints (375px, 640px, 1024px, 1920px, 2560px)
- Implement design token system (colors, typography, spacing, shadows, transitions)
- Enhance accessibility: ARIA labels, focus indicators, semantic HTML, touch targets
- Verify all responsive + a11y tests pass

Phase 5 — User Story 3: Runtime Integration (P3):
- Write bootstrap mount/unmount tests
- Write standalone mode E2E tests
- Finalize Module Federation config in vite.config.ts
- Verify standalone dev server works
- Verify mount API with configurable basePath
- Verify shared deps strategy

Phase 6 — Polish:
- Design system documentation (tokens.ts with comprehensive exports)
- Code cleanup: lint, format, remove dead code
- Bundle optimization (<100KB gzipped)
- Performance audit (Lighthouse >=90)
- Final accessibility audit (cypress-axe)
- README, quickstart, project structure docs

Phase 7 — Validation:
- Run full validate script (lint + format + typecheck + tests)
- Verify all 9 functional requirements (FR-001 through FR-009)
- Verify all 4 success criteria (SC-001 through SC-004)
- Demo readiness checklist

Risk Areas:
- Module Federation compatibility with Vite (mitigate: use @module-federation/enhanced)
- Bundle size bloat from styled-components (mitigate: tree-shaking, code splitting)
- Accessibility edge cases with masked data (mitigate: comprehensive screen reader testing)

Dependencies Between Phases:
- Phase 1 → Phase 2 (setup before foundation)
- Phase 2 → Phases 3,4,5 (foundation blocks all stories)
- Phases 3,4,5 can run in parallel
- Phase 6 after all stories complete
- Phase 7 after polish
```

---

## 6. `/tasks` — Actionable Work Items

```
/tasks
Break the plan into granular, actionable tasks.

Tasks organized by phase and user story. Format: [ID] [Parallel?] [Story] Description

Phase 1 — Setup (15 tasks):
T001 [P] SETUP — Initialize npm project, add scripts to package.json
T002 [P] SETUP — Install core deps: react@18, react-dom@18, react-router-dom@6, jotai@2, react-i18next@13, styled-components@6
T003 [P] SETUP — Install build tooling: vite@5, @vitejs/plugin-react, typescript@5
T004 [P] SETUP — Install test tooling: vitest, @testing-library/react, cypress@13
T005 [P] SETUP — Install dev tools: eslint, prettier, @typescript-eslint
T006 SETUP — Create tsconfig.json (strict, ES2020, react-jsx, path aliases @/*)
T007 SETUP — Create vite.config.ts (React plugin, path alias, dev port 5173, ESM output)
T008 SETUP — Create vitest.config.ts (jsdom, setup file, v8 coverage)
T009 SETUP — Create cypress.config.ts (baseUrl, viewport 1366x768, spec pattern)
T010 SETUP — Create .env.example (VITE_PROFILE_API_URL, VITE_BASE_PATH, VITE_LOG_LEVEL, VITE_MFE_MODE)
T011 SETUP — Create .eslintrc.json (React + TypeScript rules)
T012 SETUP — Create .prettierrc.json (formatting rules)
T013 [P] SETUP — Create .gitignore
T014 [P] SETUP — Create public/index.html with <div id="app">
T015 SETUP — Create folder structure: src/, tests/, specs/

Phase 2 — Foundation (19 tasks):
T016 [P] FOUNDATION — Create src/env.ts (config, logger utility)
T017 [P] FOUNDATION — Create src/types/profile.ts (Profile, Address, ProfileResponse)
T018 [P] FOUNDATION — Create src/utils/masking.ts (maskValue, getMaskedLabel, DEFAULT_MASKING_RULES)
T019 FOUNDATION — Write unit tests for masking.ts (19 test cases: maskValue, getMaskedLabel, edge cases)
T020 FOUNDATION — Create src/services/mock-profile.service.ts (fetchProfile, updateProfile, error injection)
T021 FOUNDATION — Write unit tests for mock-profile.service.ts
T022 FOUNDATION — Create src/store/profile.store.ts (Jotai atoms: profile, loading, error + derived)
T023 FOUNDATION — Write unit tests for profile.store.ts
T024 FOUNDATION — Create src/hooks/useProfile.ts (useProfile, useProfileEdit, useProfileError hooks)
T025 FOUNDATION — Write unit tests for useProfile hook
T026 [P] FOUNDATION — Create src/utils/routing.ts (basePath resolution)
T027 FOUNDATION — Create src/bootstrap.tsx (MFE mount/unmount API, MFEContext provider)
T028 [P] FOUNDATION — Create src/index.tsx (Vite entry, standalone detection)
T029 FOUNDATION — Create src/App.tsx (BrowserRouter, routes, ErrorBoundary wrapper)
T030 FOUNDATION — Create src/components/ErrorBoundary.tsx (React error catch, fallback UI, retry)
T031 [P] FOUNDATION — Create src/components/LoadingState.tsx (loading skeleton)
T032 [P] FOUNDATION — Create src/styles/tokens.ts (comprehensive design token exports)
T033 [P] FOUNDATION — Create src/styles/tokens.css (CSS custom properties)
T034 [P] FOUNDATION — Create src/styles/globals.css (CSS reset, base styles)

Phase 3 — US1: View Profile (14 tasks):
T035 [P] US1 — Write unit test for ProfileField component
T036 [P] US1 — Write unit test for ProfilePageRoute
T037 [P] US1 — Write E2E test for profile happy path (tests/e2e/profile.cy.ts)
T038 US1 — Create src/components/ProfileField.tsx (label, value, masking, copy, icon, loading skeleton)
T039 US1 — Create src/components/Card.tsx (CardHeader, CardBody, CardFooter, elevation, interactive)
T040 US1 — Create src/components/Section.tsx (title, content, footer)
T041 US1 — Create src/components/Typography.tsx (H1-H5, Body, BodySecondary, Caption)
T042 US1 — Create src/components/Container.tsx (max-width wrapper)
T043 US1 — Create src/components/Badge.tsx
T044 US1 — Create src/components/Button.tsx (primary, secondary, danger variants; sm, md, lg sizes)
T045 US1 — Create src/pages/ProfilePageRoute.tsx (profile sections: Personal, Identity, Address, Account)
T046 US1 — Create src/components/Spacer.tsx (VStack, HStack, Stack)
T047 US1 — Create src/components/Grid.tsx
T048 US1 — Run all US1 tests, verify pass

Phase 4 — US2: Responsive & Accessible (8 tasks):
T049 [P] US2 — Write responsive layout tests (desktop, tablet, mobile viewports)
T050 [P] US2 — Write accessibility tests (keyboard nav, screen reader, contrast)
T051 US2 — Write E2E responsive test (tests/e2e/profile-responsive.cy.ts)
T052 US2 — Implement responsive breakpoints in all components using media queries
T053 US2 — Implement design token responsive helpers (mq.mobile, mq.tabletSm, etc.)
T054 US2 — Enhance accessibility: ARIA labels, focus styles, semantic HTML, touch targets
T055 US2 — Write visual regression tests (desktop, tablet, mobile)
T056 US2 — Run all responsive + a11y tests, verify pass

Phase 5 — US3: Integration (6 tasks):
T057 US3 — Write bootstrap mount/unmount tests
T058 US3 — Write E2E standalone mode test
T059 US3 — Finalize Module Federation config in vite.config.ts
T060 US3 — Verify standalone dev server (npm run dev → localhost:5173/profile)
T061 US3 — Verify mount API with configurable basePath
T062 US3 — Run all US3 tests, verify pass

Phase 6 — Polish (10 tasks):
T063 [P] POLISH — Write comprehensive README.md
T064 [P] POLISH — Run lint:fix and format across codebase
T065 POLISH — Bundle size audit (<100KB gzipped)
T066 POLISH — Performance audit (Lighthouse >=90)
T067 POLISH — Final accessibility audit (cypress-axe, zero critical violations)
T068 POLISH — Write E2E error scenarios test (tests/e2e/profile-errors.cy.ts)
T069 [P] POLISH — Browser compatibility tests
T070 [P] POLISH — Performance audit tests
T071 [P] POLISH — Create project structure documentation
T072 POLISH — Create quickstart and integration docs

Phase 7 — Validation (4 tasks):
T073 ACCEPTANCE — Run full validate script (npm run validate)
T074 ACCEPTANCE — Verify all 9 functional requirements
T075 ACCEPTANCE — Verify all 4 success criteria
T076 ACCEPTANCE — Demo readiness checklist
```

---

## 7. `/implementation` — Build Instructions

```
/implementation
Provide detailed implementation guidance.

Technology Stack:
- React 18.2.0 + TypeScript 5.3.0
- Vite 5.0.0 (build tool)
- React Router v6.20.0 (routing)
- Jotai 2.6.0 (state management — lightweight, atom-based)
- styled-components 6.1.0 (CSS-in-JS styling)
- react-i18next 13.5.0 / i18next 23.7.0 (i18n ready)
- Vitest 1.1.0 + @testing-library/react 14.1.0 (unit/component testing)
- Cypress 13.6.0 (E2E testing)
- ESLint 8.55.0 + Prettier 3.1.0 (code quality)

Coding Standards:
- TypeScript strict mode (strict: true, noUnusedLocals, noUnusedParameters)
- Path aliases: @/* maps to src/*
- No console.log (only console.warn/error allowed)
- Prefer const, no var
- No explicit any (warning level)
- 2-space indent, single quotes (Prettier)
- ESM module format (ES2020 target)

Data Model (src/types/profile.ts):
interface Address { city: string; state: string; pinCode: string }
interface Profile { id: string; fullName: string; email: string; mobile: string; dateOfBirth: string; panOrId: string; address: Address; createdAt?: string; lastUpdated?: string }
interface ProfileResponse { success: boolean; data?: Profile; error?: string }

State Management (Jotai atoms in src/store/profile.store.ts):
- Primary atoms: profileAtom, isLoadingAtom, errorAtom
- UI atoms: isEditingAtom, selectedFieldAtom
- Derived atoms: hasErrorAtom, isIdleAtom, profileNameAtom, profileEmailAtom
- Action atoms: resetProfileAtom, setErrorAtom, setLoadingAtom

Mock Service Pattern (src/services/mock-profile.service.ts):
- fetchProfile(): Returns mock data after 800ms simulated delay
- updateProfile(): Mock update (no persistence)
- Error injection: setProfileServiceError()/getProfileServiceError() for testing
- Demo data: Rajesh Kumar profile with Indian financial context

Custom Hook Pattern (src/hooks/useProfile.ts):
- useProfile(shouldFetch?): Returns { profile, isLoading, error, refetch, reset }
- useProfileError(): Returns { error, clearError }
- useProfileEdit(): Returns { isEditing, startEdit, cancelEdit, saveEdit } (future)

Masking Utilities (src/utils/masking.ts):
- maskValue(value, rule): Replaces characters with '*' except last N
- getMaskedLabel(fieldName, value): "Mobile ending in 3210" for screen readers
- DEFAULT_MASKING_RULES: { mobile: { visibleDigits: 4, maskChar: '*' }, panOrId: { visibleDigits: 4, maskChar: '*' } }

Design Token System (src/styles/tokens.ts):
- Colors: primary/success/error/warning/info palettes + text/background/border variants
- Typography: fontFamily (base: Inter/system, mono: monospace), fontSize scale (h1 to caption), fontWeight, lineHeight
- Spacing: 8-level scale (xs:4px to xxxxl:64px)
- Shadows: 5-level elevation (xs to xl)
- Border radius: 7 levels (none to full)
- Breakpoints: mobile(375), tabletSm(640), tabletLg(1024), laptop(1920), desktop(2560)
- Media query helpers: mq.mobile, mq.tabletSm, etc.
- Component tokens: button, card, input, label, link, section
- A11y tokens: touchTargetMin(44px), focusStyle, srOnlyStyle

Component Pattern (styled-components):
- Each component uses styled-components with design tokens
- Props-driven variants (e.g., Button: primary/secondary/danger, sm/md/lg)
- Responsive via media query helpers from tokens
- Accessibility built-in (ARIA labels, focus styles, semantic HTML)

MFE Bootstrap Pattern (src/bootstrap.tsx):
- MFEApi interface: mount(container, props), unmount(container), version
- MountProps: basePath, onNavigate, locale, context
- MFEContext provider wraps App with config
- Global flag __PROFILE_MFE_MOUNTED__ prevents double mounting
- React root management with createRoot/root.unmount()

Error Handling Pattern:
- ErrorBoundary (class component): Catches React errors, shows fallback + retry
- Service errors: Caught in useProfile hook, stored in errorAtom
- UI errors: Error alert with retry button in ProfilePageRoute
- Dev mode: Shows error stack trace details

Sample Critical Flow — Profile Load:
1. App mounts → BrowserRouter with basename
2. Route /profile → ProfilePageRoute component
3. useProfile() hook fires → sets isLoading=true
4. mock-profile.service.fetchProfile() → 800ms delay → returns Profile
5. Hook sets profileAtom, isLoading=false
6. ProfilePageRoute renders sections: Personal Info, Identity, Address, Account
7. ProfileField applies masking via maskValue() for mobile/panOrId
8. Screen readers get getMaskedLabel() announcements

NPM Scripts:
- dev: vite (port 5173)
- build: tsc && vite build
- lint / lint:fix: eslint
- format / format:check: prettier
- test:unit / test:unit:watch / test:unit:coverage: vitest
- test:e2e / test:e2e:headless: cypress
- validate: lint && format:check && tsc --noEmit && vitest run
```

---

## 8. `/testing` — Testing Strategy

```
/testing
Define the testing strategy.

Testing Framework:
- Unit/Component: Vitest 1.1.0 + @testing-library/react 14.1.0 (jsdom environment)
- E2E: Cypress 13.6.0 (Chrome, viewport 1366x768)
- Coverage: v8 reporter (text, json, html)

Unit Test Suites (tests/unit/):
1. utils/masking.test.ts — maskValue (9 cases), getMaskedLabel (8 cases), DEFAULT_MASKING_RULES (2 cases), edge cases
2. services/mock-profile.service.test.ts — fetchProfile success/error paths, latency simulation
3. store/profile.store.test.ts — Jotai atom initialization, derived atoms, action atoms
4. hooks/useProfile.test.ts — Hook lifecycle, loading states, error handling, retry
5. a11y/profile-accessibility.test.ts — Accessibility compliance checks
6. performance/performance-audit.test.ts — Load time, render performance
7. visual/profile-desktop.test.ts — Desktop layout validation
8. visual/profile-tablet.test.ts — Tablet layout validation
9. visual/profile-mobile.test.ts — Mobile layout validation
10. browser-compat/browser-compatibility.test.ts — Cross-browser checks

E2E Test Suites (tests/e2e/):
1. profile.cy.ts — Core happy path:
   - Page load with loading state transition
   - All profile fields displayed correctly
   - Sensitive field masking (mobile, PAN/ID)
   - Copy-to-clipboard functionality
   - Error handling with retry
2. profile-responsive.cy.ts — Responsive design:
   - Desktop viewport layout
   - Tablet viewport adaptation
   - Mobile viewport stacking
   - No horizontal scroll at any breakpoint
3. profile-errors.cy.ts — Error scenarios:
   - Service failure display
   - Retry functionality
   - Error boundary fallback

Key Test Scenarios:
- Happy path: Mock returns full profile → all fields display with masking
- Error path: Mock returns error → friendly message + retry button → retry works
- Masking: Mobile "9876543210" → "******3210"; PAN "ABCDE1234F" → "******234F"
- Responsive: No horizontal scroll at 375px and 1366px
- Accessibility: Keyboard-only navigation, screen reader announces masked fields
- Edge cases: Missing fields show "Not provided", short values mask correctly

Demo Validation Checklist:
- [ ] npm run dev starts without errors
- [ ] localhost:5173/profile displays profile
- [ ] Mobile number is masked (last 4 visible)
- [ ] PAN/ID is masked (last 4 visible)
- [ ] Error injection shows error + retry works
- [ ] Responsive at desktop and mobile viewports
- [ ] Keyboard Tab navigates all elements
- [ ] No console errors
- [ ] npm run validate passes (lint + format + typecheck + tests)
- [ ] npm run build succeeds

Known Limitations for Demo:
- No real backend — all data is mocked
- Single demo profile only (Rajesh Kumar)
- No authentication required
- No edit/update flows
- No dark mode
- No real copy-to-clipboard on some browsers (mock in tests)
```

---

## 9. `/demo` — Client Demo Optimization

```
/demo
Optimize the project for client demonstration.

Demo Flow & Narrative:

Opening (Architecture):
1. Show project structure — highlight MFE architecture, separation of concerns
2. Explain Module Federation — standalone + host integration dual-mode
3. Show constitution.md — governance and principles

Core Demo (Profile Page):
4. npm run dev → open localhost:5173/profile
5. Walk through profile display — all fields rendered with mock data
6. Highlight masking — mobile shows ******3210, PAN shows ******234F
7. Open DevTools → show no sensitive data in unmasked form in DOM
8. Demonstrate error handling — trigger error, show friendly message, click retry

Responsive Demo:
9. Resize browser to mobile (375px) — show stacked layout, no horizontal scroll
10. Resize to tablet (768px) — show adaptive layout
11. Resize to desktop (1920px) — show full-width professional layout

Accessibility Demo:
12. Use keyboard only (Tab key) — navigate all interactive elements
13. Show focus indicators on each element
14. Show ARIA labels in DevTools for masked fields
15. (Optional) Run screen reader — announce "Mobile ending in 3210"

Quality Demo:
16. npm run validate — show lint, format, typecheck, and tests all pass
17. npm run test:unit:coverage — show coverage report
18. npm run build — show production bundle output

Technical Deep-Dive (if audience is technical):
19. Show design tokens system (tokens.ts) — comprehensive token exports
20. Show Jotai state management — lightweight atoms
21. Show masking utility — clean, tested utility with edge cases
22. Show bootstrap.tsx — mount/unmount API for host integration

Screens/Features to Highlight:
- Profile page with all 7 fields
- Masked sensitive fields (mobile, PAN/ID)
- Error state with retry button
- Loading skeleton animation
- Responsive layout transitions
- Design token system

Sample Data:
- Profile: Rajesh Kumar, rajesh.kumar@example.com, 9876543210 (masked), 1990-05-15, ABCDE1234F (masked), Bangalore, Karnataka, 560001

Talking Points:
- "This MFE can be independently deployed and integrated into any host application at runtime"
- "Sensitive data is masked by default — privacy by design"
- "The design token system ensures visual consistency across the entire application"
- "Full accessibility compliance — keyboard navigation, screen reader support, WCAG AA contrast"
- "TDD approach — tests written first, comprehensive coverage"
- "Production-grade code quality — strict TypeScript, ESLint, Prettier, zero warnings"

Known Simplifications (transparent):
- Mock data only — no real backend API integration
- Single demo profile — no multi-user support
- No authentication — open access for demo
- No edit/update flows — view-only MVP
- No dark mode — light theme only
```

---

## 10. `/review` — Final Review

```
/review
Review the entire project specification and ensure:

Consistency Checks:
- Constitution principles align with spec requirements ✓
- Tech stack in constitution matches implementation ✓
- Masking rules consistent across constitution, spec, and implementation ✓
- Breakpoints consistent across spec and design tokens ✓
- Data model consistent across types, mock service, and spec ✓

Alignment with Original Project:
- All 13 components present ✓
- Design token system comprehensive ✓
- Mock service with error injection ✓
- Jotai state management with derived atoms ✓
- Module Federation bootstrap API ✓
- E2E + unit test coverage ✓
- Accessibility compliance ✓
- Responsive breakpoints ✓

Demo Readiness:
- Standalone mode works ✓
- Error handling demonstrates well ✓
- Responsive transitions smooth ✓
- Code quality passes validation ✓
- Documentation complete ✓

Improvement Suggestions:
1. Consider adding a second demo profile to show list/detail navigation
2. Add animated transitions between loading → loaded states
3. Consider Storybook for component documentation
4. Add performance monitoring (Web Vitals) for production readiness
```

---

## Command Execution Order

Run these commands in sequence:
1. `/constitution` — Establishes project foundation and principles
2. `/context` — Provides background for accurate reproduction
3. `/specify` — Converts vision into detailed requirements
4. `/architecture` — Defines system design and structure
5. `/plan` — Creates phased implementation strategy
6. `/tasks` — Breaks plan into actionable work items
7. `/implementation` — Provides build instructions and patterns
8. `/testing` — Defines test strategy and scenarios
9. `/demo` — Optimizes for client demonstration
10. `/review` — Final consistency and readiness check
