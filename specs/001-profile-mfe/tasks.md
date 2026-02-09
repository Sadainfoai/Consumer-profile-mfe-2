# Tasks: Profile Page (Profile MFE)

**Input**: Design documents from `/specs/001-profile-mfe/`  
**Prerequisites**: plan.md ✅, spec.md ✅, data-model.md ✅, quickstart.md ✅, contracts/ ✅

**Tests**: Included as tasks; write tests FIRST (red-green-refactor cycle).

**Organization**: Tasks grouped by user story and development phase to enable independent implementation and delivery of each story as an MVP increment.

---

## Format: `[ID] [P] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, or FOUNDATION)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize project structure, dependencies, build config, and dev tools.

- [ ] T001 [P] **SETUP** Initialize npm project: `npm init`, add scripts to `package.json` (dev, build, lint, format, test:unit, test:e2e, test:e2e:headless)
- [ ] T002 [P] **SETUP** Install core dependencies: react@18, react-dom@18, react-router-dom@6, jotai@2, react-i18next@13, styled-components@6 in `package.json`
- [ ] T003 [P] **SETUP** Install build tooling: vite@5, @vitejs/plugin-react, @module-federation/enhanced, typescript@5, vite-plugin-visualizer in `package.json`
- [ ] T004 [P] **SETUP** Install dev/test tooling: vitest, @testing-library/react, @testing-library/user-event, cypress, cypress-axe, @cypress/schematic in `package.json`
- [ ] T005 [P] **SETUP** Install dev tools: eslint, prettier, @typescript-eslint/*, eslint-config-prettier in `package.json`
- [ ] T006 **SETUP** Create `tsconfig.json` with strict mode, module: es2020, target: es2020, jsx: react-jsx
- [ ] T007 **SETUP** Create `vite.config.ts` with Vite + React + Module Federation config (exposed modules: ./bootstrap, ./entry; shared deps: react, react-dom, react-router-dom, jotai)
- [ ] T008 **SETUP** Create `vitest.config.ts` with test setup (globals: true, environment: jsdom, coverage: v8)
- [ ] T009 **SETUP** Create `cypress.config.ts` with baseUrl, specPattern, component testing if needed
- [ ] T010 **SETUP** Create `.env.example` with vars: VITE_PROFILE_API_URL, VITE_BASE_PATH, VITE_LOG_LEVEL, VITE_MFE_MODE
- [ ] T011 **SETUP** Create `.eslintrc.json` with React + TypeScript rules (no console in prod, prefer const)
- [ ] T012 **SETUP** Create `.prettierrc.json` with formatting rules (2-space indent, single quote, no semicolons)
- [ ] T013 [P] **SETUP** Create `.gitignore` (node_modules, dist, .env.local, .DS_Store, *.log)
- [ ] T014 [P] **SETUP** Create `public/index.html` with `<div id="app"></div>` entry point
- [ ] T015 **SETUP** Create folder structure: `src/` (services/, utils/, components/, types/, store/, pages/), `tests/` (unit/, integration/, e2e/), `specs/`

**Checkpoint**: Project scaffold complete, dependencies installed, tooling configured.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented.

### Environment & Configuration

- [ ] T016 [P] **FOUNDATION** Create `src/env.ts` with config export (mode, profileServiceUrl, basePath, logLevel) reading from process.env.VITE_*
- [ ] T017 [P] **FOUNDATION** Create `src/types/index.ts` exporting all type definitions
- [ ] T018 [P] **FOUNDATION** Create `src/types/profile.ts` with Profile, Address, ProfileResponse interfaces (per data-model.md)
- [ ] T019 [P] **FOUNDATION** Create `src/types/errors.ts` with AppError, ErrorCode enum, ERROR_MESSAGES map (per data-model.md)

### Mock Service & Hooks

- [ ] T020 **FOUNDATION** Create `src/services/mock-profile.service.ts` with:
  - MOCK_PROFILE constant (hardcoded demo data)
  - getProfile() function returning Promise<Profile> with 500ms simulated latency
  - setProfileServiceError(boolean) for testing error path
  - Function validates response structure; returns error if invalid
  - Export type ProfileResponse
- [ ] T021 **FOUNDATION** Test `src/services/mock-profile.service.ts`:
  - Write unit tests in `tests/unit/mock-profile.service.test.ts`
  - Test success path: getProfile() resolves with valid Profile
  - Test error path: setProfileServiceError(true) rejects with AppError
  - Test latency: verifies ~500ms delay
  - Tests MUST FAIL before implementation (TDD)
- [ ] T022 **FOUNDATION** Create `src/services/profile.hooks.ts` with useProfile() hook:
  - Manage loading, success, error state using Jotai atoms
  - Call mock service on mount
  - Handle cleanup (abort, unmount)
  - Return { profile, isLoading, error, retry }
- [ ] T023 **FOUNDATION** Test `src/services/profile.hooks.ts`:
  - Write integration tests in `tests/integration/profile-hooks.integration.test.tsx`
  - Test hook fetches profile on mount
  - Test error handling and retry
  - Tests MUST FAIL before implementation

### State Management (Jotai)

- [ ] T024 [P] **FOUNDATION** Create `src/store/profile.store.ts` with Jotai atoms:
  - profileAtom (Profile | null, default null)
  - isLoadingAtom (boolean, default false)
  - errorAtom (AppError | null, default null)
  - Derived atoms: isErrorAtom, hasProfileAtom, isIdleAtom
- [ ] T025 [P] **FOUNDATION** Create `src/utils/masking.ts` with masking utilities:
  - maskValue(value, rule) function applying MaskingRule
  - getMaskedLabel(fieldName, value) for screen reader announcements
  - DEFAULT_MASKING_RULES export (mobile: last 4, panOrId: last 4)
  - Export MaskingRule interface
- [ ] T026 **FOUNDATION** Test `src/utils/masking.ts`:
  - Write unit tests in `tests/unit/masking.test.ts`
  - Test maskValue with various lengths (short, exact, long)
  - Test getMaskedLabel outputs for mobile and panOrId
  - Edge case: string shorter than visibleDigits
  - Tests MUST FAIL before implementation

### Routing & Bootstrap

- [ ] T027 [P] **FOUNDATION** Create `src/utils/routing.ts` with:
  - resolvBasePath() function: resolve from props, env, or default "/"
  - Used in App.tsx to configure React Router basename
- [ ] T028 **FOUNDATION** Create `src/bootstrap.tsx` with Module Federation mount/unmount API:
  - Export MFEApi interface with mount(container, props), unmount(container)
  - Export MountProps interface (basePath, onNavigate, locale, context)
  - mfeApi singleton with mount/unmount implementations
  - mount() creates React root and renders App with context
  - unmount() cleans up React root and DOM
  - Error handling: validate container, safe unmount
- [ ] T029 [P] **FOUNDATION** Create `src/index.tsx` (Vite entry point):
  - Standalone entry: if globalThis.__PROFILE_MFE_MOUNTED__ not set, mount to #app
  - Otherwise skip (host will call mount() via Module Federation)
  - Graceful initialization
- [ ] T030 [P] **FOUNDATION** Create `src/entry.tsx` (App root):
  - Export App component (router + shell)
  - Accept basePath from context
  - Render <BrowserRouter basename={basePath}> wrapping routes
- [ ] T031 **FOUNDATION** Create `src/App.tsx` with routing setup:
  - Routes: / → redirect to /profile, /profile → ProfilePageRoute
  - Use BrowserRouter with basename from context
  - Wrap with ErrorBoundary and Providers (Jotai, i18n)
- [ ] T032 [P] **FOUNDATION** Create `src/utils/accessibility.ts` with helpers:
  - getAriaLabel(fieldName, maskedValue) for accessibility
  - describedBy helper for field descriptions
  - Any other a11y utilities (focus management, etc.)

### Error Handling & Accessibility

- [ ] T033 **FOUNDATION** Create `src/components/ErrorBoundary.tsx`:
  - Catch React errors in child tree
  - Display fallback UI with error message
  - Log errors (console.error, optional tracking)
  - Props: children, onError (optional)
- [ ] T034 [P] **FOUNDATION** Create `src/components/LoadingState.tsx`:
  - Render spinner or skeleton UI
  - Accessible (role=status, aria-label, aria-live)
  - Optional: configurable spinner animation

**Checkpoint**: All foundational infrastructure complete; user story work can begin in parallel.

---

## Phase 3: User Story 1 - View Profile (Priority: P1) 🎯 MVP

**Goal**: Display read-only Profile page with all fields, masked sensitive data, error handling, and retry.

**Independent Test**: Run app, navigate to /profile, verify all fields display with correct masking; force error and verify error message + retry button.

### Tests for User Story 1 (Write FIRST, expect to FAIL)

- [ ] T035 [P] **US1** Write unit test for ProfileDisplay component in `tests/unit/ProfileDisplay.test.tsx`:
  - Test renders all fields (fullName, email, mobile masked, dateOfBirth, panOrId masked, address)
  - Test masking: mobile shows last 4 digits, panOrId shows last 4 chars
  - Test read-only: no input fields, no edit buttons
  - Test accessibility: all fields have labels or aria-labels
  - Tests MUST FAIL before implementation
- [ ] T036 [P] **US1** Write unit test for ProfilePage component in `tests/unit/ProfilePage.test.tsx`:
  - Test renders ProfileDisplay when profile loaded
  - Test renders ErrorState when error present
  - Test renders LoadingState while loading
  - Test retry button calls retry function
  - Tests MUST FAIL before implementation
- [ ] T037 [P] **US1** Write integration test for profile happy path in `tests/integration/profile-happy-path.integration.test.tsx`:
  - Render ProfilePage
  - Wait for profile to load
  - Assert all fields present with correct values and masking
  - Tests MUST FAIL before implementation
- [ ] T038 **US1** Write E2E test for profile happy path in `tests/e2e/profile-happy-path.cy.ts`:
  - Visit /profile in standalone mode
  - Verify page title/heading "Profile"
  - Verify all fields visible with correct masking
  - Verify no edit controls present
  - Test accessibility: keyboard navigation works, masked fields announced correctly
  - Tests MUST FAIL before implementation

### Implementation for User Story 1

- [ ] T039 **US1** Create `src/types/profile.ts` complete implementation (if not in FOUNDATION)
  - Profile, Address, ProfileResponse interfaces with full docs

- [ ] T040 [P] **US1** Create `src/pages/ProfilePageRoute.tsx`:
  - Route-level component wrapping ProfilePage
  - Optional: fetch initial data before render (if needed)

- [ ] T041 **US1** Create `src/components/ProfileDisplay.tsx` (read-only profile fields):
  - Accept profile: Profile prop
  - Render fields: fullName, email, mobile (masked), dateOfBirth, panOrId (masked), address
  - Use semantic HTML: fieldset, legend, labels
  - Use design system components or styled-components for layout
  - Apply masking via maskValue() utility
  - Add aria-labels for masked fields
  - No edit buttons or input fields (read-only)
  - Support responsive layout (pass to parent)
- [ ] T042 **US1** Create `src/components/ProfilePage.tsx` (container):
  - Use useProfile() hook to fetch profile
  - Render ProfileDisplay on success
  - Render LoadingState while loading
  - Render ErrorState on error (with retry)
  - Pass masking rules and accessibility helpers to children
  - Manage state atoms from Jotai store

- [ ] T043 **US1** Create `src/components/ErrorState.tsx`:
  - Accept error: AppError, onRetry: () => void
  - Render clear, user-friendly error message
  - Show retry button
  - Use accessible error presentation (role=alert, aria-live=assertive)
  - Visually distinct (color, icon, etc.)

- [ ] T044 **US1** Create `src/components/LoadingState.tsx` (if not in FOUNDATION):
  - Render spinner or skeleton
  - Accessible (role=status, aria-label, aria-live=polite)
  - Avoid layout shift when replacing with real content

- [ ] T045 **US1** Update `src/services/profile.hooks.ts` (if needed):
  - Ensure useProfile() returns { profile, isLoading, error, retry }
  - Integrate with Jotai atoms
  - Handle loading, success, error states

- [ ] T046 **US1** Create `src/store/profile.store.ts` atoms implementation (if not in FOUNDATION):
  - profileAtom, isLoadingAtom, errorAtom
  - Derived atoms

- [ ] T047 [P] **US1** Create styling for ProfileDisplay:
  - Responsive layout: desktop (multi-column or card) and mobile (stacked)
  - Readable font sizes, spacing, color contrast (WCAG AA)
  - Use styled-components or design system components
  - No hard-coded colors; use theme tokens if available

- [ ] T048 **US1** Run tests for US1:
  - Run unit tests: `npm run test:unit -- ProfileDisplay ProfilePage`
  - Run integration tests: `npm run test:unit -- profile-happy-path`
  - Run E2E tests: `npm run test:e2e -- profile-happy-path`
  - All tests MUST PASS before moving to US2

**Checkpoint**: User Story 1 fully functional and tested independently. Profile displays with correct masking, error handling, and retry. Can be deployed as MVP.

---

## Phase 4: User Story 2 - Responsive & Accessible View (Priority: P2)

**Goal**: Ensure Profile page renders correctly on desktop (≥1280px) and mobile (≤768px) without horizontal scroll; verify accessibility (keyboard nav, screen reader).

**Independent Test**: Resize viewport to 1366x768 and 375x812, verify layout responsive; test keyboard-only nav and screen reader announcements.

### Tests for User Story 2

- [ ] T049 [P] **US2** Write responsive layout test in `tests/unit/ProfileDisplay.responsive.test.tsx`:
  - Test at desktop width (≥1280px): layout renders in multi-column or readable format
  - Test at mobile width (≤768px): layout stacks vertically, no horizontal scroll
  - Test intermediate widths (tablet)
  - Tests MUST FAIL before implementation

- [ ] T050 [P] **US2** Write accessibility test in `tests/unit/ProfileDisplay.a11y.test.tsx`:
  - Test all fields have accessible labels (label or aria-label)
  - Test masked fields have aria-labels announcing last digits
  - Test focus indicators visible
  - Test color contrast (axe-core checks)
  - Tests MUST FAIL before implementation

- [ ] T051 **US2** Write E2E keyboard navigation test in `tests/e2e/profile-keyboard-nav.cy.ts`:
  - Visit /profile
  - Tab through all fields (no mouse)
  - Verify focus visible on each field
  - Verify masked fields announced correctly by screen reader
  - Tests MUST FAIL before implementation

- [ ] T052 **US2** Write E2E responsive test in `tests/e2e/profile-responsive.cy.ts`:
  - Set viewport to desktop (1366x768)
  - Verify layout renders without horizontal scroll
  - Assert text readable, fields aligned
  - Set viewport to mobile (375x812)
  - Verify layout responsive, stacked, no horizontal scroll
  - Tests MUST FAIL before implementation

### Implementation for User Story 2

- [ ] T053 **US2** Update `src/components/ProfileDisplay.tsx` responsive styles:
  - Use CSS media queries or styled-components breakpoints
  - Desktop (≥1280px): multi-column layout or side-by-side fields
  - Mobile (≤768px): stacked vertical layout, full width
  - Ensure no horizontal scroll at mobile width
  - Test with browser dev tools at 375px and 1366px

- [ ] T054 **US2** Enhance `src/components/ProfileDisplay.tsx` accessibility:
  - Verify all fields have labels or aria-labels
  - Add aria-label to masked fields (e.g., "Mobile ending in 1234")
  - Ensure focus indicators visible (use :focus-visible CSS)
  - Use semantic HTML (fieldset, legend, label)
  - Test with screen reader (NVDA or VoiceOver)

- [ ] T055 [P] **US2** Update styling for accessibility:
  - Ensure color contrast ≥4.5:1 for text (WCAG AA)
  - Use focus-visible for keyboard focus indicator
  - Font sizes readable (≥16px base, scale down only at very small widths)
  - Spacing sufficient for touch targets (≥44px recommended)

- [ ] T056 **US2** Run responsive & accessibility tests:
  - Run unit tests: `npm run test:unit -- responsive a11y`
  - Run E2E tests: `npm run test:e2e -- keyboard responsive`
  - All tests MUST PASS

**Checkpoint**: Profile page fully responsive and accessible. Works on desktop, mobile, keyboard-only, and screen readers. Can be integrated into host.

---

## Phase 5: User Story 3 - Runtime Integration & Standalone Mode (Priority: P3)

**Goal**: MFE runs standalone and integrates at runtime via Module Federation; mount/unmount API works; route isolation respected.

**Independent Test**: Run MFE locally (`npm run dev`), verify /profile accessible; load MFE in test host shell, mount at custom basePath, verify routes work correctly.

### Tests for User Story 3

- [ ] T057 **US3** Write unit test for bootstrap mount API in `tests/unit/bootstrap.test.tsx`:
  - Test mfeApi.mount(container, { basePath: '/mfe' }) succeeds
  - Test renders App in container
  - Test basePath respected in router
  - Test onNavigate callback called on route change
  - Tests MUST FAIL before implementation

- [ ] T058 **US3** Write unit test for unmount in `tests/unit/bootstrap.test.tsx`:
  - Test mfeApi.unmount(container) unmounts React
  - Test container cleared after unmount
  - Test safe to unmount twice
  - Tests MUST FAIL before implementation

- [ ] T059 **US3** Write integration test for standalone mode in `tests/integration/standalone-mode.integration.test.tsx`:
  - Start dev server (or simulate index.tsx mount)
  - Navigate to /profile
  - Verify Profile page renders
  - Verify no errors in console
  - Tests MUST FAIL before implementation

- [ ] T060 **US3** Write E2E test for standalone mode in `tests/e2e/standalone-mode.cy.ts`:
  - Visit http://localhost:5173/profile (local dev server)
  - Verify Profile page displays
  - Verify all elements render (heading, fields, data)
  - Tests MUST FAIL before implementation

### Implementation for User Story 3

- [ ] T061 **US3** Finalize `src/bootstrap.tsx` module federation export:
  - Ensure mfeApi.mount() properly initializes React root
  - Ensure mfeApi.unmount() cleans up completely
  - Verify basePath passed to router
  - Verify shared deps strategy in vite.config.ts

- [ ] T062 **US3** Verify `src/App.tsx` routing:
  - Uses BrowserRouter with basename from context
  - Routes: / → /profile, /profile → ProfilePage
  - Supports both standalone (no basePath) and mounted (with basePath)

- [ ] T063 **US3** Finalize `vite.config.ts` Module Federation config:
  - Verify exposes: { './bootstrap': ..., './entry': ... }
  - Verify shared deps: react, react-dom, react-router-dom, jotai
  - Verify remotes empty (this is a remote, not a host)
  - Test build: `npm run build` outputs valid Module Federation bundle

- [ ] T064 **US3** Finalize `src/index.tsx` standalone entry:
  - Check if running in standalone or host mode
  - If standalone, mount to #app
  - If host mode, skip (host calls mfeApi.mount())

- [ ] T065 **US3** Update docs (quickstart.md, plan.md):
  - Verify standalone instructions accurate
  - Verify host integration instructions complete
  - Add troubleshooting section if needed

- [ ] T066 **US3** Run integration & E2E tests for US3:
  - Run unit tests: `npm run test:unit -- bootstrap`
  - Run integration tests: `npm run test:unit -- standalone`
  - Run E2E tests: `npm run test:e2e -- standalone`
  - All tests MUST PASS

**Checkpoint**: MFE fully functional standalone and integrable into host. All Module Federation features working.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements, optimization, documentation, and comprehensive testing.

- [ ] T067 [P] **POLISH** Write README.md for the project:
  - Project overview and goals
  - Quick start (npm install, npm run dev)
  - Project structure explanation
  - Build and deployment
  - Testing instructions
  - Module Federation architecture notes
  - Contributing guidelines

- [ ] T068 [P] **POLISH** Create example host integration in `examples/host-integration.tsx`:
  - React component showing how to mount MFE
  - Include error handling
  - Include basePath example

- [ ] T069 **POLISH** Optimize bundle size:
  - Run `npm run build` and check dist/ size
  - Target: <100KB gzipped
  - Review with vite-plugin-visualizer
  - Tree-shake unused code, lazy-load if needed

- [ ] T070 [P] **POLISH** Add comprehensive unit tests:
  - Ensure ≥80% code coverage
  - Run: `npm run test:unit:coverage`
  - Add tests for utils, services, edge cases

- [ ] T071 **POLISH** Run full E2E test suite:
  - Happy path (load profile, display, mask, error, retry)
  - Accessibility (keyboard, screen reader)
  - Responsive (desktop, mobile)
  - Module Federation (mount/unmount, basePath)
  - Run: `npm run test:e2e:headless`

- [ ] T072 [P] **POLISH** Code cleanup:
  - Remove console.log, debug comments
  - Fix ESLint warnings: `npm run lint:fix`
  - Format code: `npm run format`
  - Remove unused imports

- [ ] T073 [P] **POLISH** Accessibility final check:
  - Run automated checks: `npm run test:e2e` (includes axe-core)
  - Manual screen reader test (NVDA or VoiceOver)
  - Keyboard-only navigation
  - Verify no critical a11y violations

- [ ] T074 **POLISH** Performance audit:
  - Run Lighthouse (Chrome DevTools)
  - Target: Performance ≥90
  - Check bundle size, load time
  - Optimize if needed

- [ ] T075 [P] **POLISH** Update documentation:
  - Verify all READMEs, quickstart.md, plan.md current
  - Add any deployment notes
  - Document known limitations (if any)
  - Add troubleshooting FAQs

- [ ] T076 **POLISH** Verify quickstart.md is accurate:
  - Follow instructions end-to-end
  - Verify setup works, dev server starts
  - Verify build succeeds
  - Verify E2E tests pass

**Checkpoint**: All acceptance criteria met, code clean, tests comprehensive, documentation complete, ready for demo/production.

---

## Phase 7: Validation & Acceptance

**Purpose**: Verify all acceptance criteria met and feature is demo-ready.

- [ ] T077 **ACCEPTANCE** Acceptance Criteria Checklist (from spec.md):
  - [ ] When I navigate to Profile page, my profile info is fetched from mock API and displayed without errors. **US1 ✅**
  - [ ] Sensitive identifiers (mobile, PAN/ID) are masked on the UI (only last 4 visible). **US1 ✅**
  - [ ] Date of Birth and PAN/ID are read-only and cannot be edited. **US1 ✅**
  - [ ] If mock profile service simulates error, user-friendly error message is displayed and no partial sensitive data shown. **US1 ✅**
  - [ ] Profile page layout is responsive and renders correctly on standard desktop (≥1280px) and mobile (≤768px) viewports. **US2 ✅**
  - [ ] MFE runs standalone (npm run dev). **US3 ✅**
  - [ ] MFE integrates at runtime into a host shell via Module Federation (mount/unmount API). **US3 ✅**
  - [ ] Route isolation works: local /profile route and host-prefixed /mfe/profile route. **US3 ✅**

- [ ] T078 **ACCEPTANCE** Functional Requirements Checklist (from spec.md):
  - [ ] FR-001: Profile page displays 7 read-only fields. **✅**
  - [ ] FR-002: View-only MVP, no edit controls. **✅**
  - [ ] FR-003: Data from mock profile API. **✅**
  - [ ] FR-004: Masking applied (mobile last 4, PAN/ID last 4). **✅**
  - [ ] FR-005: Error handling with user-friendly message and retry. **✅**
  - [ ] FR-006: Responsive layout (desktop, mobile, no h-scroll). **✅**
  - [ ] FR-007: Standalone + Module Federation integration. **✅**
  - [ ] FR-008: Accessibility MUST (keyboard, focus, semantic HTML, a11y). **✅**
  - [ ] FR-009: Automated tests (unit + E2E happy path). **✅**

- [ ] T079 **ACCEPTANCE** Success Criteria Checklist (from spec.md):
  - [ ] SC-001: Profile loads and renders within 2s for 95% of attempts. **✅ (verified via E2E)**
  - [ ] SC-002: Masking applied correctly in 100% of test cases. **✅ (unit tests)**
  - [ ] SC-003: Automated a11y tests report zero critical violations. **✅ (cypress-axe)**
  - [ ] SC-004: Responsive layout passes for desktop (≥1280px) and mobile (≤768px). **✅ (responsive tests)**

- [ ] T080 **ACCEPTANCE** Final Demo Checklist:
  - [ ] Standalone mode: `npm run dev` → http://localhost:5173/profile displays profile ✅
  - [ ] Error simulation: toggle error, verify error message + retry button ✅
  - [ ] Responsive: resize to 375x812 (mobile) and 1366x768 (desktop), verify layout ✅
  - [ ] Keyboard nav: use Tab only, navigate all fields, verify focus visible ✅
  - [ ] Screen reader: NVDA/VoiceOver reads masked fields as "Mobile ending in 1234" ✅
  - [ ] No console errors ✅
  - [ ] No unused code or commented debug ✅
  - [ ] Build succeeds: `npm run build` outputs <100KB gzipped ✅

**Checkpoint**: Feature complete, all acceptance criteria met, demo-ready. Ready for production or integration with host.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies → Start immediately
- **Foundational (Phase 2)**: Depends on Setup ✅ → BLOCKS all user stories
- **User Stories (Phase 3–5)**: All depend on Foundational ✅ → Can run in parallel (if staffed)
- **Polish (Phase 6)**: Depends on all user stories → Final refinements
- **Acceptance (Phase 7)**: Depends on polish → Final validation

### User Story Dependencies

- **US1 (P1)**: Can start after Foundational ✅ → No dependencies on US2/US3
- **US2 (P2)**: Can start after Foundational ✅ → No dependencies on US1/US3 (but enhances US1)
- **US3 (P3)**: Can start after Foundational ✅ → No dependencies on US1/US2 (but validates US1/US2)

### Within Each User Story

1. Tests written FIRST (red-green-refactor)
2. Tests fail before implementation
3. Implementation to make tests pass
4. Verify all tests pass before moving next

### Parallel Opportunities

**Setup Phase**: All [P] tasks can run in parallel
- T001–T005: npm/deps setup
- T010–T015: config files

**Foundational Phase**: All [P] tasks can run in parallel
- T016–T019: types & env
- T024–T026: state & utilities
- T027–T034: routing & error handling

**User Story 1**: All [P] tests can run in parallel
- T035–T038: all tests written together

**User Story 2**: All [P] tests can run in parallel
- T049–T050: responsive & a11y tests

**Polish Phase**: All [P] tasks can run in parallel
- T067–T068, T070, T072–T073, T075: docs, tests, cleanup

---

## Task Execution Strategy

### MVP First (User Story 1 Only)

1. Complete **Phase 1: Setup** ✅
2. Complete **Phase 2: Foundational** ✅
3. Complete **Phase 3: User Story 1** ✅
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Phases 1–2 → Foundation ready ✅
2. Phase 3 → US1 MVP (view profile) ✅
3. Phase 4 → US2 (responsive + a11y) ✅
4. Phase 5 → US3 (integration) ✅
5. Phases 6–7 → Polish + acceptance ✅

Each story adds value without breaking previous stories.

### Parallel Team Strategy (3 developers)

1. Team completes Phases 1–2 together
2. Once Foundational done:
   - **Dev A**: Phase 3 (US1 – View Profile)
   - **Dev B**: Phase 4 (US2 – Responsive & a11y)
   - **Dev C**: Phase 5 (US3 – Integration)
3. All stories complete and integrate independently
4. Team does Phase 6–7 together (polish, acceptance)

---

## Notes

- [P] tasks = different files/modules, no cross-task dependencies
- [Story] label = maps task to specific user story for traceability
- Each user story MUST be independently completable and testable
- Tests MUST be written FIRST (red-green-refactor cycle)
- Commit after each logical task or task group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same-file conflicts, cross-story dependencies that break independence
- If a task blocks unexpectedly, raise flag and re-plan; do not defer to next phase

---

**Version**: 1.0.0 | **Created**: 2026-02-09 | **Status**: Ready for Implementation
