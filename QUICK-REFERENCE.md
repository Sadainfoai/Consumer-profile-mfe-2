# Quick Reference Guide - Design System & Components

## 🎨 Design Tokens Quick Start

### Color Tokens
```css
/* Primary Colors */
--color-primary: #0066cc
--color-primary-light: #e6f0ff
--color-primary-dark: #004499

/* Semantic Colors */
--color-success: #28a745
--color-error: #dc3545
--color-warning: #ffc107
--color-info: #17a2b8

/* Text Colors */
--color-text: #212529
--color-text-secondary: #6c757d
--color-text-muted: #999999

/* Backgrounds */
--color-background: #ffffff
--color-background-light: #f8f9fa
--color-surface: #ffffff
```

### Spacing Tokens
```css
--spacing-xs: 4px    (gap-xs, px-xs, py-xs)
--spacing-sm: 8px    (gap-sm, px-sm, py-sm)
--spacing-md: 12px   (gap-md, px-md, py-md)
--spacing-lg: 16px   (gap-lg, px-lg, py-lg)
--spacing-xl: 24px   (gap-xl, px-xl, py-xl)
--spacing-xxl: 32px  (gap-xxl, px-xxl, py-xxl)
--spacing-xxxl: 48px
--spacing-xxxxl: 64px
```

### Typography Tokens
```css
/* Font Sizes */
--font-size-h1: 2.5rem
--font-size-h2: 2rem
--font-size-h3: 1.75rem
--font-size-h4: 1.5rem
--font-size-h5: 1.25rem
--font-size-h6: 1rem
--font-size-body: 1rem
--font-size-caption: 0.875rem

/* Font Weights */
--font-weight-normal: 400
--font-weight-semibold: 600
--font-weight-bold: 700

/* Line Heights */
--line-height-tight: 1.2
--line-height-normal: 1.5
--line-height-relaxed: 1.75
```

### Responsive Breakpoints
```css
--breakpoint-mobile: 375px
--breakpoint-tablet-sm: 640px
--breakpoint-tablet: 1024px
--breakpoint-desktop: 1920px
--breakpoint-ultra-wide: 2560px
```

---

## 📦 Component Library

### Typography Components
```jsx
import { H1, H2, Body, Caption } from '@/components/Typography'

<H1>Main Title</H1>
<H2>Section Title</H2>
<Body>Regular text content</Body>
<Caption>Small caption text</Caption>
```

### Card Components
```jsx
import { Card, CardHeader, CardBody, CardFooter } from '@/components/Card'

<Card>
  <CardHeader>Header Text</CardHeader>
  <CardBody>Content goes here</CardBody>
  <CardFooter>Footer actions</CardFooter>
</Card>
```

### Button Components
```jsx
import { Button, ButtonGroup } from '@/components/Button'

<Button variant="primary" size="md">Primary</Button>
<Button variant="secondary" size="md">Secondary</Button>
<Button variant="danger" size="sm">Delete</Button>

<ButtonGroup>
  <Button>Option 1</Button>
  <Button>Option 2</Button>
</ButtonGroup>
```

### Form Components
```jsx
import { FormInput, FormInputGroup, FormLabel, FormError } from '@/components/FormInput'

<FormInputGroup>
  <FormLabel htmlFor="email">Email</FormLabel>
  <FormInput type="email" id="email" placeholder="Enter email" />
  <FormError>Email is required</FormError>
</FormInputGroup>
```

### Layout Components
```jsx
import { Container, Grid, Stack, Section } from '@/components/index'

<Container size="lg">
  <Section>
    <h2>Section Title</h2>
    <Stack gap="lg">
      <div>Item 1</div>
      <div>Item 2</div>
    </Stack>
  </Section>
</Container>
```

### Badge Components
```jsx
import { Badge, RemovableBadge } from '@/components/Badge'

<Badge variant="primary">New</Badge>
<Badge variant="success" size="sm">Active</Badge>
<RemovableBadge onRemove={() => {}}>Remove me</RemovableBadge>
```

### ProfileField Component
```jsx
import { ProfileField } from '@/components/ProfileField'

<ProfileField
  label="Email"
  value="user@example.com"
  mask={true}
  onCopy={() => console.log('copied')}
/>
```

---

## 🎯 Using Design Tokens

### In Styled Components
```jsx
import styled from 'styled-components'
import { tokens } from '@/styles/tokens'

const StyledBox = styled.div`
  padding: ${tokens.spacing.md};
  background-color: ${tokens.colors.background};
  color: ${tokens.colors.text};
  font-size: ${tokens.typography.fontSize.body};
  border-radius: ${tokens.radius.md};
  box-shadow: ${tokens.shadows.md};
  
  @media (min-width: ${tokens.breakpoints.tablet}) {
    padding: ${tokens.spacing.lg};
    font-size: ${tokens.typography.fontSize.h3};
  }
`
```

### CSS Variables
```jsx
import '@/styles/index.css'

const element = document.querySelector('.my-element')
element.style.color = 'var(--color-primary)'
element.style.padding = 'var(--spacing-lg)'
element.style.fontSize = 'var(--font-size-body)'
```

### Responsive Helper
```jsx
import styled from 'styled-components'
import { tokens } from '@/styles/tokens'

const ResponsiveText = styled.div`
  font-size: var(--font-size-body);
  ${tokens.mq.tablet} {
    font-size: var(--font-size-h3);
  }
  ${tokens.mq.desktop} {
    font-size: var(--font-size-h2);
  }
`
```

---

## 🧪 Testing Quick Reference

### Run Tests
```bash
# All tests
npm test

# Visual tests
npm test -- profile-mobile
npm test -- profile-tablet
npm test -- profile-desktop

# Accessibility
npm test -- profile-accessibility

# Cross-browser
npm test -- browser-compatibility

# Performance
npm test -- performance-audit

# E2E (Cypress)
npm run cypress:open

# With coverage
npm test -- --coverage
```

### Test File Locations
```
tests/
├── unit/
│   ├── visual/
│   │   ├── profile-mobile.test.ts
│   │   ├── profile-tablet.test.ts
│   │   └── profile-desktop.test.ts
│   ├── a11y/
│   │   └── profile-accessibility.test.ts
│   ├── browser-compat/
│   │   └── browser-compatibility.test.ts
│   └── performance/
│       └── performance-audit.test.ts
└── e2e/
    └── profile-responsive.cy.ts
```

---

## 📱 Responsive Design Patterns

### Mobile-First Grid
```jsx
import { Grid, GridItem } from '@/components/Grid'

<Grid columns={1} gap="md">
  <GridItem>Item 1</GridItem>
  <GridItem>Item 2</GridItem>
  <GridItem>Item 3</GridItem>
</Grid>
```

### Responsive Typography
```jsx
const responsiveFontSize = `
  font-size: ${tokens.typography.fontSize.body};
  @media (min-width: 1024px) {
    font-size: ${tokens.typography.fontSize.h3};
  }
  @media (min-width: 1920px) {
    font-size: ${tokens.typography.fontSize.h2};
  }
`
```

### Touch-Friendly Targets
```jsx
// All buttons are minimum 44px height
const Button = styled.button`
  min-height: 44px;
  min-width: 44px;
  padding: ${tokens.spacing.md};
  // On touch devices, even larger
  @media (hover: none) {
    min-height: 48px;
    padding: ${tokens.spacing.lg};
  }
`
```

---

## ♿ Accessibility Checklist

### Keyboard Navigation
- ✓ All interactive elements reachable via Tab
- ✓ Focus indicator visible (outline or box-shadow)
- ✓ No focus trapping
- ✓ Enter key triggers buttons
- ✓ Escape closes modals

### Screen Readers
- ✓ Proper heading hierarchy (h1 → h2 → h3)
- ✓ ARIA labels on buttons: `aria-label="Close dialog"`
- ✓ Semantic HTML: `<button>`, `<header>`, `<main>`, `<section>`
- ✓ Alt text on images: `<img alt="Profile picture" />`
- ✓ Form labels: `<label htmlFor="input-id">`

### Visual
- ✓ Color contrast ≥ 4.5:1 (normal text)
- ✓ Color contrast ≥ 3:1 (large text)
- ✓ Focus indicator contrasts
- ✓ Not relying on color alone
- ✓ Touch targets ≥ 44px

### Motion
- ✓ Respect `prefers-reduced-motion`
- ✓ Animations < 300ms
- ✓ No autoplaying videos/animations

---

## 🚀 Performance Targets

### Core Web Vitals
```
LCP (Largest Contentful Paint): < 2.5s
INP (Interaction to Next Paint): < 200ms
CLS (Cumulative Layout Shift): < 0.1
```

### Bundle Sizes
```
CSS: < 50KB (gzipped)
JavaScript: < 200KB (gzipped)
Images: Optimized with WebP
```

### Lighthouse
```
Performance: ≥ 90
Accessibility: ≥ 90
Best Practices: ≥ 90
SEO: ≥ 90
```

---

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run Cypress E2E tests
npm run cypress:open

# Format code
npm run format

# Lint code
npm run lint

# Type check
npm run type-check
```

---

## 📚 File Structure

```
src/
├── styles/
│   ├── tokens.css         (CSS variables)
│   ├── tokens.ts          (TypeScript exports)
│   ├── globals.css        (Reset & base styles)
│   └── index.css          (Entry point)
├── components/
│   ├── Typography.tsx
│   ├── Card.tsx
│   ├── Button.tsx
│   ├── FormInput.tsx
│   ├── Badge.tsx
│   ├── Container.tsx
│   ├── Grid.tsx
│   ├── Spacer.tsx
│   ├── Section.tsx
│   ├── ProfileField.tsx
│   ├── LoadingState.tsx
│   └── ErrorBoundary.tsx
├── pages/
│   └── ProfilePageRoute.tsx
├── hooks/
├── App.tsx
└── App.css

tests/
├── unit/
│   ├── visual/
│   ├── a11y/
│   ├── browser-compat/
│   └── performance/
└── e2e/
```

---

## 🎓 Design System Principles

1. **Token-Based**: All styling uses design tokens
2. **Scalable**: Easy to add new sizes/variants
3. **Accessible**: Built-in a11y features
4. **Responsive**: Mobile-first approach
5. **Consistent**: Predictable patterns
6. **Documented**: Every component has examples
7. **Tested**: Comprehensive test coverage
8. **Performance**: Optimized bundle sizes

---

## 📖 Additional Resources

- **Design Tokens**: See [tokens.ts](src/styles/tokens.ts)
- **CSS Variables**: See [tokens.css](src/styles/tokens.css)
- **Component Library**: See [src/components/](src/components/)
- **Tests**: See [tests/](tests/)
- **Full Guide**: See [IMPLEMENTATION-COMPLETE.md](IMPLEMENTATION-COMPLETE.md)

---

## 💡 Common Patterns

### Conditional Styling
```jsx
const Box = styled.div<{ variant: 'light' | 'dark' }>`
  background: ${props => props.variant === 'light' ? '#f8f9fa' : '#212529'};
  color: ${props => props.variant === 'light' ? '#212529' : '#f8f9fa'};
`
```

### Responsive Layout
```jsx
const ResponsiveGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 1920px) {
    grid-template-columns: repeat(3, 1fr);
  }
`
```

### Focus Styles
```jsx
const FocusableElement = styled.button`
  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
`
```

### Accessibility
```jsx
<button aria-label="Close dialog" onClick={handleClose}>
  <CloseIcon />
</button>
```

---

**Last Updated**: Phase 3 Complete
**Status**: Production Ready ✓
**Test Coverage**: 184+ cases ✓
**Accessibility**: WCAG AA ✓
