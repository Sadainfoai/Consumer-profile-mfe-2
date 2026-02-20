# Implementation Plan: Enhanced UI Design & Responsive Layout

**Branch**: `002-enhanced-ui-design` | **Date**: 2026-02-09 | **Spec**: [Feature Specification](./spec.md)

**Input**: Feature specification from `/specs/002-enhanced-ui-design/spec.md`

## Summary

Enhance the Profile MFE visual design and responsive layout to be sleek, modern, and professional. The design will adapt fluidly across breakpoints (375px mobile → 2560px ultra-wide) with a cohesive design system, modern color palette, proper typography hierarchy, and polished components. This transformation eliminates the plain, mobile-first constraint that dominates the current desktop view and delivers a professional, visually confident experience.

## Technical Context

**Language/Version**: TypeScript 5.x, React 18.x  
**Styling**: styled-components 6.x (CSS-in-JS, no external UI library)  
**Design System**: Custom design tokens (colors, spacing, typography, shadows, breakpoints)  
**Build Tool**: Vite 5.x (no CSS preprocessor needed; tokens via CSS variables)  
**Target Browsers**: All modern browsers (Chrome, Firefox, Safari, Edge)  
**Performance Goals**: LCP <2.5s, CLS <0.1, Lighthouse score ≥95  
**Accessibility**: WCAG AA compliance, focus states, semantic markup, sufficient color contrast  
**Responsive Approach**: Mobile-first with fluid scaling; explicit breakpoints at 375px, 640px, 1024px, 1920px, 2560px  
**Testing**: Visual regression tests (Chromatic/Percy), accessibility audits (axe), responsive tests at 5 breakpoints

## Constitution Check

**GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.**

| Principle | Status | Notes |
|-----------|--------|-------|
| Design System Consistency | ✅ PASS | Design tokens document all colors, spacing, typography, shadows |
| Responsive Design | ✅ PASS | 6 breakpoints from 375px to 2560px with fluid scaling |
| Accessibility Compliance | ✅ PASS | WCAG AA targets explicit in requirements, color contrast defined |
| Performance Optimization | ✅ PASS | LCP <2.5s, CLS <0.1, optimized CSS, no external libraries |
| Visual Hierarchy | ✅ PASS | Typography scale, spacing scale, color contrast all defined |
| Maintainability | ✅ PASS | Design tokens in CSS variables, reusable styled-components, DRY CSS |
| No Breaking Changes | ✅ PASS | Enhancement to existing Profile page, backward compatible |

**All gates passed.** Proceed to Phase 0 research.

## Project Structure

### Documentation (this feature)

```text
specs/002-enhanced-ui-design/
├── spec.md                          # Feature specification
├── plan.md                          # This file
├── design-tokens.md                 # Design system reference
├── contracts/                       # (if needed)
│   └── design-api.contract.md
├── checklists/
│   └── requirements.md              # Spec quality checklist ✅
└── tasks.md                         # Phase 2 output (implementation tasks)
```

### Source Code (repository root)

```text
consumer-fin-profile-mfe/
├── src/
│   ├── styles/                      # NEW: Design system
│   │   ├── tokens.css               # CSS variables for colors, spacing, etc.
│   │   ├── tokens.ts                # TypeScript design token exports
│   │   ├── globals.css              # Global styles, reset, base typography
│   │   └── themes.css               # (future) Theme support for dark mode
│   │
│   ├── components/                  # UPDATED: Styled with design system
│   │   ├── ErrorBoundary.tsx        # Refresh styling
│   │   ├── LoadingState.tsx         # Refresh styling
│   │   ├── Button.tsx               # NEW: Reusable button component
│   │   ├── Card.tsx                 # NEW: Card component with design tokens
│   │   ├── Typography.tsx           # NEW: H1, H2, H3, Body, Label components
│   │   └── FormInput.tsx            # NEW: Styled form input with focus states
│   │
│   ├── pages/
│   │   └── ProfilePageRoute.tsx     # UPDATED: Use new design system, responsive layout
│   │
│   └── App.tsx                      # UPDATED: Import global styles
│
├── src/styles/                      # NEW DIRECTORY
│   ├── tokens.css
│   ├── tokens.ts
│   ├── globals.css
│   └── themes.css
│
├── tests/                           # UPDATED: Add visual regression tests
│   ├── visual/                      # NEW: Chromatic/Percy snapshots
│   │   ├── profile-desktop.test.ts
│   │   ├── profile-tablet.test.ts
│   │   └── profile-mobile.test.ts
│   │
│   └── e2e/
│       ├── profile.cy.ts            # UPDATED: Responsive viewport tests
│       └── profile-responsive.cy.ts # NEW: Detailed responsive tests
│
├── vite.config.ts                   # No changes
├── package.json                     # No changes (styled-components already installed)
├── tsconfig.json                    # No changes
└── README.md                        # UPDATED: Design system documentation

```

**Structure Decision**: Add `src/styles/` directory for centralized design tokens and global styles. All components will reference design tokens via CSS variables and styled-components. No external UI library (Bootstrap, Material-UI) to keep bundle size minimal and maintain full design control.

---

## Architecture Overview

### Design System Architecture

**Tokens-Based Approach**:
- CSS variables in `src/styles/tokens.css` (single source of truth)
- TypeScript exports in `src/styles/tokens.ts` for type-safe access in components
- All styled-components reference tokens instead of hardcoded values

**Component Hierarchy**:
```
Global Styles (tokens.css, globals.css)
  ↓
Base Components (Typography, Card, Button, FormInput)
  ↓
Compound Components (ProfileDisplay with field groups)
  ↓
Page Components (ProfilePageRoute with layout)
```

**Responsive Strategy**:
- Mobile-first CSS (base mobile styles, enhance with @media)
- Breakpoints: 375px (mobile), 640px (tablet small), 1024px (laptop), 1920px (desktop), 2560px (ultra-wide)
- CSS Grid/Flexbox for layout, no floats or old grid frameworks
- Fluid typography: base size + scales between breakpoints

### Design Token System

**Colors** (11 semantic colors + variants):
```
Primary: #0066cc (brand blue)
Success: #00b341 (green)
Error: #d63031 (red)
Warning: #ff6b35 (orange)
Text: #1a1a1a, #666666, #999999
Background: #ffffff, #f5f5f5, #eeeeee
Border: #e0e0e0, #d0d0d0
```

**Spacing Scale** (4px base):
```
xs: 4px, sm: 8px, md: 12px, lg: 16px, xl: 24px, xxl: 32px, xxxl: 48px, xxxxl: 64px
```

**Typography**:
```
Font: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif
Sizes: 11px (caption) → 32px (H1)
Weights: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
Line Heights: 1.2 (tight), 1.5 (normal), 1.75 (relaxed)
```

**Shadows** (5 elevation levels):
```
Elevation 1: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)
Elevation 2: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23)
... (5 levels total)
```

### Responsive Layout Strategy

**Content Area**:
- Mobile (≤375px): 100% width, padding 16px (lg)
- Tablet (376–1023px): 100% width, padding 24px (xl)
- Laptop+ (≥1024px): max-width 1200px, centered, padding 32px (xxl)

**Grid Layouts**:
- Mobile: Single column (stacked)
- Tablet: 1-2 columns (responsive grid)
- Laptop+: 2-3 columns (flexible grid)

**Typography Scaling**:
- H1: 24px (mobile) → 28px (tablet) → 32px (desktop)
- Body: 13px (mobile) → 14px (tablet) → 16px (desktop)
- Fluid scaling between breakpoints with calc() formula

---

## Constitution Check (Post-Design)

✅ **All gates remain PASS after design phase.**

---

## Success Metrics

**Design System**:
- ✅ All 10 functional requirements (FR-001 to FR-010) implemented
- ✅ Design tokens documented and used consistently
- ✅ Zero hardcoded color/spacing values in components

**Responsive Design**:
- ✅ Passes visual tests at 5 breakpoints (375px, 640px, 1024px, 1920px, 2560px)
- ✅ No horizontal scroll at any breakpoint
- ✅ Touch targets ≥44px on mobile

**Visual Design**:
- ✅ Professional appearance passes stakeholder review
- ✅ No mobile-first constraint visible on desktop (full-width content)
- ✅ Card-based layout with proper shadows and spacing
- ✅ Clear visual hierarchy with typography scale

**Accessibility**:
- ✅ WCAG AA color contrast ratio ≥4.5:1 for normal text
- ✅ Focus states visible on all interactive elements
- ✅ Lighthouse accessibility score ≥95

**Performance**:
- ✅ LCP <2.5s on desktop and mobile
- ✅ CLS <0.1 (no layout shift)
- ✅ CSS is optimized, no unnecessary repaints

---

## Implementation Phases

### Phase 0: Design System Foundation
- Create design tokens in CSS and TypeScript
- Define global styles and typography reset
- Document design system in README

### Phase 1: Base Components
- Build reusable styled components (Button, Card, Typography, FormInput)
- Implement responsive utilities and helpers
- Add component examples/Storybook (optional)

### Phase 2: Page Layout Redesign
- Refactor ProfilePageRoute with new design system
- Update existing components (ErrorBoundary, LoadingState) with new styling
- Implement responsive layout (mobile → desktop)

### Phase 3: Testing & Polish
- Visual regression tests at 5 breakpoints
- Accessibility audits (axe, WAVE)
- Cross-browser testing (Chrome, Firefox, Safari, Edge)
- Performance optimization (CSS minification, layout optimization)

### Phase 4: Documentation & Deployment
- Update README with design system guide
- Document component API and usage
- Merge to main branch, deploy to production

---

## Risks & Mitigations

| Risk | Mitigation |
|------|-----------|
| Design token changes break existing pages | Use CSS variables with fallbacks, test extensively before merge |
| Performance regression (larger CSS) | Minify CSS, use CSS Grid/Flexbox (efficient), avoid unnecessary complexity |
| Responsive design breaks on edge cases | Test at 5+ breakpoints, use proper media queries with min-width approach |
| Accessibility issues | Use accessibility audits (axe), manual testing with keyboard + screen reader |
| Browser compatibility | Test on Chrome, Firefox, Safari, Edge; use CSS Grid with fallbacks if needed |

---

## Rollout Strategy

1. **Phase 0-1**: Design system + base components (low risk, internal infrastructure)
2. **Phase 2**: Page layout redesign (breaking change, requires careful testing)
3. **Phase 3-4**: Testing + deployment (final validation before production)

**Rollback Plan**: If issues arise after Phase 2, revert ProfilePageRoute to previous styled-components while keeping design tokens for future features.

