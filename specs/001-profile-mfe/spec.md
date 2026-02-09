# Feature Specification: Profile Page (Profile MFE)

**Feature Branch**: `001-profile-mfe`  
**Created**: 2026-02-09  
**Status**: Draft  
**Input**: User description: "Build a standalone Profile micro-frontend that displays mock user profile information. The app must expose a Profile page via runtime integration while also being able to run independently. Read-only MVP with mocked data, masked sensitive fields, error handling, and responsive layout."

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - View Profile (Priority: P1)

As a consumer finance customer, I want to view my basic profile information on a dedicated Profile page, so that I can verify my personal details used for loan and account processing.

**Why this priority**: This is the core user value for the MVP — verifying identity and contact details is required for downstream loan/account processing and customer confidence.

**Independent Test**: Run the app in standalone mode or mounted in a host, load the Profile page, and verify that mocked profile data is displayed, sensitive fields are masked, and no edit controls are present.

**Acceptance Scenarios**:

1. **Given** the app is running and the mock profile service returns valid data, **When** the user navigates to the Profile page, **Then** the page displays Full name, Email, Mobile (masked), Date of birth, PAN/ID (masked), and Current address (city, state, pin code) in read-only form.
2. **Given** the mock profile service fails (network error or non-200 response), **When** the user opens the Profile page, **Then** the UI shows a clear, user-friendly error message with a retry button.

---

### User Story 2 - Responsive and Accessible View (Priority: P2)

As a consumer using mobile or desktop devices, I want the Profile page to be usable without horizontal scrolling and accessible via keyboard and screen readers, so that I can view my details on any device.

**Why this priority**: Ensures the feature is demonstrable across form factors and meets basic accessibility expectations.

**Independent Test**: Resize the viewport to desktop (>=1280px) and mobile (<=768px) and verify layout; test keyboard-only navigation and run a screen reader over the page to confirm meaningful announcements for masked data.

**Acceptance Scenarios**:

1. **Given** the user is on desktop (>=1280px), **When** viewing the Profile page, **Then** layout presents details in a multi-column/readable format without overlap.
2. **Given** the user is on mobile (<=768px), **When** viewing the Profile page, **Then** content stacks vertically, remains readable, and there is no horizontal scrolling.

---

### User Story 3 - Runtime Integration and Standalone Mode (Priority: P3)

As a host application integrator, I want the MFE to expose a mountable Profile route and also run standalone, so that it can be demonstrated independently and integrated at runtime.

**Why this priority**: Integration readiness is required for demos and eventual production embedding, but the MVP focuses on the profile UI and mock service.

**Independent Test**: Run the MFE in standalone mode and verify local routing; mount the build into a host shell (or simulate route prefix) and verify the Profile route renders correctly.

**Acceptance Scenarios**:

1. **Given** the MFE is started in standalone mode, **When** the developer navigates to `/profile` (or configured local route), **Then** the Profile page renders.
2. **Given** the MFE is mounted under a host-controlled prefix (e.g., `/mfe/profile`), **When** the host navigates to the mounted route, **Then** the Profile page renders and respects the prefix.

---

### Edge Cases

- Mock response missing fields: UI should show placeholder text like "Not provided" for missing non-critical fields and still render the page.
- Extremely long strings (name/address): layout must truncate or wrap gracefully without horizontal overflow.
- Masking edge cases: if mobile or PAN shorter than expected, display unmasked last available characters with clear label (e.g., "mobile ending in 123").
- Intermittent failures: retry should be available and should not duplicate UI components on retry.

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: The system MUST render a Profile page that displays the following read-only fields: Full name, Email address, Mobile number (masked), Date of birth, PAN/ID number (masked), Current address (city, state, pin code).
- **FR-002**: The Profile page MUST be view-only for this MVP; no edit/update controls shall be present.
- **FR-003**: The Profile data MUST be served from a mock profile API/service (local mock or in-memory mock) with a clear contract for the returned fields.
- **FR-004**: Masking rules MUST be applied:
  - Mobile number: mask all digits except the last 4 (e.g., "******1234").
  - PAN/ID number: mask all characters except the last 4 (e.g., "*******AB12").
- **FR-005**: The UI MUST handle errors from the mock profile service with a user-friendly message and provide a retry option.
- **FR-006**: The Profile layout MUST be responsive and function without horizontal scrolling at desktop (>=1280px) and mobile (<=768px) breakpoints.
- **FR-007**: The MFE MUST support running standalone and support being mounted under a host-controlled route prefix without requiring host rebuilds.
- **FR-008**: Basic accessibility MUST be satisfied for MVP: keyboard operability, visible focus indicators, semantic markup, sufficient color contrast, and screen reader announcements for masked values.
- **FR-009**: Basic automated tests MUST exist: unit tests for masking logic and an end-to-end (E2E) happy-path covering successful load and service-failure handling.

### Key Entities *(include if feature involves data)*

- **Profile**: Represents the user profile returned by the mock service. Key attributes:
  - `fullName` (string)
  - `email` (string)
  - `mobile` (string, E.164 or local format)
  - `dob` (string, ISO date or readable date)
  - `idNumber` (string, PAN or other ID)
  - `address` (object): `{ city, state, pinCode }`

No persistent storage is required for MVP; the mock service supplies the values at runtime.

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: On a local demo environment, the Profile page loads and renders visible data (or an error message) within 2 seconds for 95% of attempts.
- **SC-002**: Masking is correctly applied in 100% of test cases for mobile and PAN/ID formatting edge-cases covered by unit tests.
- **SC-003**: Accessibility checks: automated accessibility tests report zero critical violations for the Profile page in the main branch.
- **SC-004**: Responsive behavior: Profile page passes layout checks for desktop (>=1280px) and mobile (<=768px) with no horizontal scroll in 100% of visual tests.

## Assumptions

- No authentication is required for the MVP; the mock service returns a single demo profile.
- Date formats will be presented in a locale-aware readable format; localization is prepared but not required for MVP.
- The host application will provide a route prefix when mounting; the MFE must accept a configurable base path.

## Test Scenarios (quick)

- Happy path: mock service returns full profile → Profile page displays masked mobile and PAN, all fields present.
- Failure path: mock service returns error → Profile page shows friendly message and retry button; retry triggers another fetch.
- Accessibility path: keyboard-only navigation and screen reader announce masked fields as "mobile ending in 1234".
- Responsive path: validate at 1366x768 and 375x812 viewports; assert no horizontal scroll and readable layout.

## File references

- Spec created by `.specify/scripts/powershell/create-new-feature.ps1` → `specs/001-profile-mfe/spec.md`.

