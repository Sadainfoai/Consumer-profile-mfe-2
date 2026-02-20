# Tasks: Enhanced UI Design & Responsive Layout

**Input**: Design documents from `/specs/002-enhanced-ui-design/`  
**Prerequisites**: plan.md ✅, spec.md ✅, design-tokens.md ✅

**Tests**: Include visual regression tests, accessibility audits, responsive tests

**Organization**: Tasks grouped by implementation phase to build design system first, then apply to components/pages

---

## Format: `[ID] [P] [Phase] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Phase]**: DESIGN (tokens), BASE (components), LAYOUT (pages), TEST (validation), DEPLOY (release)
- Include exact file paths in descriptions

---

## Phase 0: Design System Foundation

**Purpose**: Create design tokens and global styles that all components will reference

### Design Tokens

- [ ] T001 [P] **DESIGN** Create `src/styles/tokens.css` with CSS variables:
  - Colors: --color-primary, --color-primary-light, --color-success, --color-error, --color-text-*, --color-background-*, --color-border-*
  - Spacing: --spacing-xs through --spacing-xxxxl (4px base scale)
  - Typography: --font-family, --font-size-h1 through --font-size-caption, --font-weight-*, --line-height-*
  - Shadows: --shadow-none through --shadow-lg (5 elevation levels)
  - Border radius: --radius-none through --radius-full
  - Transitions: --transition-fast (150ms), --transition-normal (300ms), --transition-slow (500ms)
  - Z-index: --z-dropdown, --z-sticky, --z-fixed, --z-modal-backdrop, --z-modal

- [ ] T002 [P] **DESIGN** Create `src/styles/tokens.ts` TypeScript file:
  - Export color tokens as object: `COLORS = { primary: '#0066cc', ... }`
  - Export spacing tokens as object: `SPACING = { xs: '4px', ... }`
  - Export typography tokens
  - Export breakpoints object: `BREAKPOINTS = { mobile: 375, tablet: 640, ... }`
  - Export mixin functions: `media.mobile()`, `media.tablet()`, `media.desktop()`
  - Type-safe exports for component usage

- [ ] T003 [P] **DESIGN** Create `src/styles/globals.css` with:
  - CSS reset (margin, padding, box-sizing, list-styles)
  - Base body styles: font, line-height, color, background
  - Base heading styles: H1-H6 with font-size, font-weight, line-height
  - Base link styles: color, text-decoration, hover state
  - Base button reset: background, border, cursor, padding reset
  - Base form input reset: border, padding, font, focus outline
  - Accessibility: focus-visible styles with high contrast
  - Print media: basic print styles

- [ ] T004 **DESIGN** Create `src/styles/index.css`:
  - Import tokens.css first
  - Import globals.css
  - Export from this single entry point

- [ ] T005 **DESIGN** Update `src/App.tsx` to import design system:
  - Add `import './styles/index.css'` at top
  - Verify CSS loads before components render

- [ ] T006 **DESIGN** Document design tokens in `README.md`:
  - Color palette with hex values
  - Spacing scale visualization
  - Typography sizes table
  - Breakpoints reference
  - CSS variable usage examples
  - styled-components token usage examples

**Checkpoint**: Design tokens in place; all subsequent components will reference tokens instead of hardcoded values.

---

## Phase 1: Base Styled Components

**Purpose**: Build reusable, design-system-aware components

### Utility Components

- [ ] T007 **BASE** Create `src/components/Typography.tsx`:
  - Export styled components: H1, H2, H3, Body, BodySmall, Label, Caption
  - Each uses design tokens for font-size, font-weight, line-height
  - Props: as, color, align, weight (optional overrides)
  - Example: `<H1>Profile</H1>` renders with proper semantic HTML + styling
  - Responsive font sizes using media queries

- [ ] T008 **BASE** Create `src/components/Card.tsx`:
  - Styled div with card styling: background, border, border-radius, padding, box-shadow
  - Props: children, elevated (boolean for shadow level), padding (optional), className
  - Hover state: shadow elevation increases on hover (elevation 2 → elevation 3)
  - Uses design tokens for all spacing and shadows

- [ ] T009 **BASE** Create `src/components/Button.tsx`:
  - Variants: primary, secondary, danger
  - States: default, hover, active, disabled, focus
  - Props: variant, size, onClick, disabled, children, aria-label
  - Minimum height: 44px (touch target)
  - Focus state: 2px solid outline with offset
  - Responsive padding: tighter on mobile, generous on desktop

- [ ] T010 **BASE** Create `src/components/FormInput.tsx`:
  - Styled input with form styling: border, padding, border-radius, font, focus states
  - Props: type, placeholder, value, onChange, disabled, error, label, aria-label
  - Focus state: 2px solid primary color outline
  - Error state: red border, error message below
  - Label above input or optional floating label
  - Minimum height: 44px (touch target)

- [ ] T011 **BASE** Create `src/components/Badge.tsx`:
  - Small label component for field status (masked, verified, etc.)
  - Props: variant (success, warning, error, info), children
  - Uses design tokens for colors and spacing
  - Compact size with semantic color background + contrasting text

### Layout Components

- [ ] T012 [P] **BASE** Create `src/components/Container.tsx`:
  - Centered content container with max-width constraints
  - Props: children, maxWidth (optional, defaults to 1200px), padding (optional)
  - Responsive padding: 16px (mobile), 24px (tablet), 32px (desktop)
  - Uses CSS Grid or max-width + margin auto for centering

- [ ] T013 [P] **BASE** Create `src/components/Grid.tsx`:
  - Responsive grid layout component
  - Props: children, columns (default 1 mobile, 2 tablet, 3 desktop), gap (defaults to lg)
  - Uses CSS Grid with auto-fit/auto-fill for responsiveness
  - Media queries adjust column count at breakpoints

- [ ] T014 [P] **BASE** Create `src/components/Spacer.tsx`:
  - Vertical spacing component using design token scale
  - Props: size (xs, sm, md, lg, xl, xxl)
  - Example: `<Spacer size="xl" />` renders 24px height div

### Section Components

- [ ] T015 **BASE** Create `src/components/Section.tsx`:
  - Compound component: Section (wrapper), SectionTitle, SectionContent
  - Props: title (string), children, icon (optional)
  - Uses Card for container
  - Title uses H2 styling
  - Proper spacing between title and content
  - Icon displays left of title if provided

**Checkpoint**: All base components use design tokens; no hardcoded colors/spacing in components.

---

## Phase 2: Page Layout & Component Updates

**Purpose**: Apply design system to existing Profile page

### Component Updates

- [ ] T016 **LAYOUT** Update `src/components/ErrorBoundary.tsx`:
  - Refactor to use Card, Button, Typography components
  - Error container uses design tokens (background color, padding, border-radius)
  - Error heading uses H2 component
  - Error message uses Body component
  - Retry button uses Button component (primary variant)
  - Proper spacing using Spacer component

- [ ] T017 **LAYOUT** Update `src/components/LoadingState.tsx`:
  - Refactor to use design tokens for skeleton/spinner styling
  - Skeleton lines use background-color (light gray from tokens)
  - Animation uses transition tokens (300ms normal)
  - Proper spacing and padding from token scale

- [ ] T018 **LAYOUT** Create `src/components/ProfileField.tsx`:
  - Compound component for displaying profile fields (read-only)
  - Props: label (string), value (string), masked (boolean), maskedLabel (for a11y)
  - Layout: label above value (mobile), side-by-side (desktop)
  - Masked values: show visual distinction (different color or styling)
  - Uses flex or grid for layout
  - Proper spacing between label and value using tokens

- [ ] T019 **LAYOUT** Refactor `src/pages/ProfilePageRoute.tsx`:
  - Replace inline styled-components with design system
  - Page container: use Container component with proper padding
  - Page heading: use H1 component
  - Section structure: use Section component for each group (Personal, Identity, Address)
  - Field rendering: use ProfileField component instead of inline divs
  - Error state: use redesigned ErrorBoundary
  - Loading state: use redesigned LoadingState
  - Card layout: use Card component for content areas
  - Proper spacing: use Spacer components for vertical rhythm
  - Responsive: rely on design system breakpoints for adaptation

- [ ] T020 **LAYOUT** Update `src/App.tsx`:
  - Import design system (already done in T005)
  - Ensure global styles apply to all routes
  - Verify no competing styles from old CSS files

### Layout Testing

- [ ] T021 **LAYOUT** Test responsive layout at breakpoints:
  - Mobile 375px: single column, compact spacing, readable text
  - Tablet 640px: single column with increased spacing
  - Tablet 1024px: multi-column if appropriate
  - Desktop 1920px: full-width content area (max 1200px), generous spacing
  - Ultra-wide 2560px: proper scaling, no stretched content

**Checkpoint**: Profile page redesigned with modern, sleek appearance; responsive at all breakpoints.

---

## Phase 3: Testing & Validation

**Purpose**: Ensure design meets requirements and works across devices/browsers

### Visual Regression Tests

- [ ] T022 [P] **TEST** Create `tests/visual/profile-mobile.test.ts`:
  - Capture baseline screenshots at 375px viewport
  - Test: Page load, profile display, error state, loading state
  - Use Percy/Chromatic for visual regression comparison
  - Verify no horizontal scroll, readable text, proper spacing

- [ ] T023 [P] **TEST** Create `tests/visual/profile-tablet.test.ts`:
  - Capture baseline screenshots at 768px viewport
  - Test same scenarios as mobile
  - Verify layout transitions smoothly from mobile

- [ ] T024 [P] **TEST** Create `tests/visual/profile-desktop.test.ts`:
  - Capture baseline screenshots at 1920px viewport
  - Test: Full-width layout, generous spacing, professional appearance
  - Verify no mobile constraints, card-based layout visible

### Accessibility Tests

- [ ] T025 **TEST** Create `tests/a11y/profile-accessibility.test.ts`:
  - Use axe-core to audit Profile page
  - Verify: color contrast (WCAG AA 4.5:1), focus states, semantic HTML
  - Test with keyboard navigation: Tab through all interactive elements
  - Verify focus order is logical and visible
  - Test with screen reader (NVDA/JAWS): verify announcements for masked fields

- [ ] T026 **TEST** Update E2E tests for responsive design:
  - Add viewport tests in `tests/e2e/profile.cy.ts`:
    - Test at 375px, 768px, 1920px
    - Verify layout adapts, no horizontal scroll
    - Verify touch targets ≥44px on mobile
    - Verify typography is readable at each breakpoint

### Browser Compatibility

- [ ] T027 **TEST** Test cross-browser rendering:
  - Chrome 120+: baseline
  - Firefox 121+: verify styles apply, no layout issues
  - Safari 17+: verify CSS Grid/Flexbox, focus states
  - Edge 120+: verify functionality

### Performance Tests

- [ ] T028 **TEST** Performance audit:
  - Run Lighthouse on Profile page: target ≥95 for accessibility, ≥90 for performance
  - Measure LCP: target <2.5s on desktop, <3.5s on mobile
  - Measure CLS: target <0.1
  - Measure CSS bundle size: should not exceed 50KB (gzipped)

**Checkpoint**: All tests pass; design meets all requirements; visual appearance approved by stakeholders.

---

## Phase 4: Documentation & Deployment

**Purpose**: Document design system and prepare for production

### Documentation

- [ ] T029 **DEPLOY** Create `DESIGN_SYSTEM.md`:
  - Design system overview and philosophy
  - Color palette with visual swatches
  - Typography scale with samples
  - Spacing scale visualization
  - Component library with usage examples
  - Responsive design guidelines
  - Accessibility requirements (WCAG AA, focus states)
  - CSS variable reference table
  - styled-components examples

- [ ] T030 **DEPLOY** Update `README.md`:
  - Add design system section
  - Add responsive design section
  - Link to DESIGN_SYSTEM.md
  - Add visual design principles

### Code Quality

- [ ] T031 **DEPLOY** Code review and cleanup:
  - Remove any old CSS files or inline styles
  - Ensure all colors/spacing use design tokens
  - Verify no hardcoded values remain
  - Check for DRY components (no duplication)

- [ ] T032 **DEPLOY** Final validation:
  - Lint check: `npm run lint` passes
  - Format check: `npm run format:check` passes
  - Type check: `npm run type-check` passes
  - Unit tests: `npm run test:unit` passes
  - Build: `npm run build` succeeds

### Deployment

- [ ] T033 **DEPLOY** Create feature branch and PR:
  - Branch: `002-enhanced-ui-design`
  - Include all changes from T001-T032
  - Provide visual screenshots/before-after
  - Document breaking changes (if any)
  - Request review from designers and stakeholders

- [ ] T034 **DEPLOY** Merge and release:
  - Merge PR to main branch
  - Run full test suite: unit, E2E, visual, accessibility
  - Deploy to staging environment
  - Final QA approval
  - Merge to production branch
  - Deploy to production

**Checkpoint**: Enhanced UI design deployed to production; all requirements met; documentation complete.

---

## Success Criteria Validation

After Phase 4, verify:

- ✅ SC-001: Responsive tests pass at 5 breakpoints (T022-T024)
- ✅ SC-002: Color contrast meets WCAG AA (T025)
- ✅ SC-003: Page renders full width on desktop (T024, T019)
- ✅ SC-004: Lighthouse accessibility ≥95 (T028)
- ✅ SC-005: Design tokens documented (T029)
- ✅ SC-006: Performance metrics met (T028)
- ✅ SC-007: Visual design approved (T024, stakeholder review)

---

## Task Summary

| Phase | Count | Status |
|-------|-------|--------|
| Phase 0: Design System | 6 tasks | Not started |
| Phase 1: Base Components | 9 tasks | Not started |
| Phase 2: Page Layout | 5 tasks | Not started |
| Phase 3: Testing | 7 tasks | Not started |
| Phase 4: Documentation | 6 tasks | Not started |
| **TOTAL** | **33 tasks** | - |

---

## Parallel Execution Opportunities

Tasks marked with [P] can run in parallel:
- **T001, T002, T003**: Design tokens (all files independent)
- **T007-T010**: Base components (can build simultaneously)
- **T012-T014**: Layout components (can build simultaneously)
- **T022-T024**: Visual tests (can capture simultaneously)

**Recommended Parallel Groups**:
1. T001 + T002 + T003 (design tokens, ~4 hours)
2. T007 + T008 + T009 + T010 + T012 + T013 + T014 (components, ~16 hours)
3. T016 + T017 + T018 + T019 (page updates, ~12 hours)
4. T022 + T023 + T024 + T025 + T026 (tests, ~8 hours)

**Total Estimated Time**: ~50-60 hours for experienced frontend engineer (can overlap phases)

