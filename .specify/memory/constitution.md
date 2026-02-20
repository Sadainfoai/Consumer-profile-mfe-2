<!--
- Sync Impact Report
- Version change: 0.1.0 -> 0.2.0
- Modified principles:
	- [PRINCIPLE_1_NAME] -> Micro Frontend Architecture (MFE)
	- [PRINCIPLE_2_NAME] -> View-Only Privacy-First Design
	- [PRINCIPLE_3_NAME] -> Tech Stack & Constraints
	- [PRINCIPLE_4_NAME] -> Separation of Concerns
	- [PRINCIPLE_5_NAME] -> Quality & Delivery Bar
	- Added: Accessibility & Inclusive Design
- Added sections: Functional Requirements (project-specific user story + acceptance criteria)
- Removed sections: none
- Templates requiring updates:
	- .specify/templates/plan-template.md ✅ aligned (Constitution Check present)
	- .specify/templates/spec-template.md ✅ aligned (user story/test sections)
	- .specify/templates/tasks-template.md ✅ aligned (task organization mirrors principles)
	- .specify/templates/commands/ ⚠ pending (directory missing; verify command docs)
 - Follow-up TODOs:
 	- RATIFICATION_DATE: TODO(RATIFICATION_DATE): original adoption date unknown — fill with ISO date
-->

# Consumer Finance Profile MFE Constitution

## Core Principles

### Micro Frontend Architecture (MFE)
This project is implemented as a Micro Frontend. Modules MUST be independently runnable in standalone mode and MUST be integrable at runtime into a host/container application without requiring a rebuild of the host. Runtime integration MUST support dynamic mounting and unmounting.

### View-Only Privacy-First Design
The initial MVP is view-only: no edit or update flows are included. Data presented to users MUST be served from mocked services (no backend integration in MVP). Sensitive fields MUST be masked in the UI (see Functional Requirements). The UI MUST present user-friendly error messages when the mock service fails.

### Tech Stack & Constraints
Frontend implementation MUST use React with TypeScript. State and utilities include `jotai`, `react-i18next` for localization, and `styled-components` for styling. Build/test tooling includes `vite`, `vitest`, React Testing Library (RTL), and `cypress` for E2E. Use Module Federation or an equivalent runtime loading mechanism for the MFE.
Routing MUST work locally in standalone mode and support a host-controlled route prefix for runtime mounting. All data MUST be mocked for the MVP — no real backend dependencies.

### Separation of Concerns
Code MUST be organized with a clear separation between routing, data services, and UI components. Components should be design-system friendly and avoid hard dependencies on a single design system implementation.

### Quality & Delivery Bar
Deliverables MUST be demo-ready: clean error handling, responsive behavior across defined breakpoints, and no unused or dead code paths. Tests (unit/integration/E2E) are expected where practical for critical flows.

## Functional Requirements

User story
- As a consumer finance customer, I want to view my basic profile information on a dedicated Profile page, so that I can verify my personal details used for loan and account processing.

Acceptance criteria (MVP - view-only):
- The Profile page is view-only (no edit/update actions in MVP).
- Data is provided by a mock profile API (no real backend integration).
- Masking rules:
	- Mobile number MUST be masked except the last 4 digits (e.g., **** ******1234).
	- PAN or ID number MUST be masked except the last 4 characters (e.g., ********AB12).
- Error handling:
	- When the mock profile service fails, the UI MUST display a clear, user-friendly error message and a retry affordance.
- Responsive layout:
	- Desktop breakpoint: layout MUST work at widths >= 1280px.
	- Mobile breakpoint: layout MUST work at widths <= 768px without horizontal scrolling.

Non-functional requirements:
- Demo-ready appearance and behavior.
- No backend dependencies; all data mocked locally or via a mock service layer.
- Accessibility and Inclusive Design (MUST):
	- The application MUST follow core accessibility practices for the MVP. Required items include:
		- Keyboard operability: all interactive UI elements MUST be reachable and operable via keyboard alone.
		- Semantic HTML: use correct elements and ARIA roles where appropriate to expose structure to assistive
			technologies.
		- Visible focus indicators: interactive controls MUST show a clear focus state.
		- Color contrast: text and interactive elements MUST meet WCAG AA contrast ratios.
		- Labels and instructions: form fields and key profile values MUST have accessible labels or aria-labels.
		- Screen reader verification: key flows (profile display, error state) MUST be verified with a screen reader.
	- Testing and tooling:
		- Include automated accessibility checks in CI (e.g., `axe-core` or equivalent) for critical pages.
		- Add at least one accessibility-focused E2E test validating keyboard navigation and masking visibility with
			`cypress` + `cypress-axe` or equivalent.
	- Documentation:
		- Document accessibility decisions and any known limitations in the feature's `quickstart.md` or `README`.

## Accessibility (Inclusive Design)

Accessibility is a first-class requirement for the Profile MFE and MUST be considered from design through
delivery. For the MVP the focus is on ensuring the Profile page is perceivable, operable, and understandable:

- Perceivable: All user-visible text and controls MUST meet color contrast and provide text alternatives.
- Operable: Keyboard navigation and focus management MUST be implemented; interactive elements MUST be tabbable.
- Understandable: Masked data MUST still be announced clearly to screen readers (for example, announce "mobile
	ending in 1234").

Designers and engineers MUST validate the Profile page using a screen reader (NVDA/VoiceOver) and automated
tools during the feature acceptance checks.

## Development Workflow & Quality Gates
- Local routing and standalone run MUST be supported for developer testing.
- Route prefixing MUST be respected for runtime mounting by host apps.
- Tests: provide unit tests for critical components and at least one E2E happy-path via `cypress` that validates masking and error handling.

## Governance
Amendments to this constitution MUST follow the procedure below:

- Propose: create a PR that replaces or extends this file and includes a clear rationale, migration guidance, and tests or verification steps where applicable.
- Review: at least one maintainer MUST review and approve the PR. Major governance changes (removals or redefinitions of principles) require a two-maintainer approval.
- Versioning: follow semantic versioning for the constitution itself:
	- MAJOR when principles are removed or redefined incompatibly.
	- MINOR when a new principle or section is added, or material guidance is expanded.
	- PATCH for wording clarifications, typo fixes, or non-semantic refinements.
- Compliance: PRs implementing features MUST reference this constitution and show how the change complies (or justify exceptions).

**Version**: 0.1.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date unknown | **Last Amended**: 2026-02-09

