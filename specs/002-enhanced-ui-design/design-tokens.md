# Design System: Colors, Typography, Spacing

**Feature**: Enhanced UI Design & Responsive Layout  
**Branch**: `002-enhanced-ui-design`  
**Version**: 1.0  
**Date**: 2026-02-09

---

## Color Palette

### Primary Colors
```
Primary Brand: #0066cc (Blue) - Main CTA, brand color
Primary Light: #E6F2FF
Primary Dark: #003d99
```

### Secondary Colors
```
Accent Green: #00b341 (Success)
Accent Orange: #ff6b35 (Warning)
Accent Red: #d63031 (Error)
```

### Neutral Colors
```
Text Primary: #1a1a1a (Dark gray/black)
Text Secondary: #666666 (Medium gray)
Text Tertiary: #999999 (Light gray)
Text Disabled: #cccccc

Background Light: #ffffff (White)
Background Medium: #f5f5f5 (Light gray)
Background Dark: #eeeeee (Medium light gray)

Border: #e0e0e0 (Light border)
Border Dark: #d0d0d0 (Medium border)
```

### Semantic Colors
```
Success: #00b341 (Green)
Warning: #ff6b35 (Orange)
Error: #d63031 (Red)
Info: #0066cc (Blue)
```

---

## Typography

### Font Family
```
Primary Font: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif
Code Font: 'Monaco', 'Courier New', monospace
```

### Font Sizes
```
H1 (Page Title): 32px / 40px (desktop), 28px / 36px (tablet), 24px / 32px (mobile)
H2 (Section): 24px / 32px (desktop), 20px / 28px (tablet), 18px / 26px (mobile)
H3 (Subsection): 18px / 26px (desktop), 16px / 24px (tablet), 16px / 24px (mobile)
Body Large: 16px / 24px (desktop), 15px / 23px (tablet), 14px / 22px (mobile)
Body: 14px / 20px (desktop), 14px / 20px (tablet), 13px / 19px (mobile)
Body Small: 12px / 18px (desktop), 12px / 18px (tablet), 11px / 17px (mobile)
Label: 12px / 16px (all devices)
Caption: 11px / 16px (all devices)
```

### Font Weights
```
Light: 300
Regular: 400
Medium: 500
Semibold: 600
Bold: 700
```

### Line Heights
```
Tight: 1.2 (Headings)
Normal: 1.5 (Body text)
Relaxed: 1.75 (Long-form content)
```

---

## Spacing Scale (4px base unit)

```
xs: 4px
sm: 8px
md: 12px
lg: 16px
xl: 24px
xxl: 32px
xxxl: 48px
xxxxl: 64px
```

### Margin Examples
```
Section margin-bottom: 32px (xxl)
Card padding: 24px (xl)
Inline spacing: 16px (lg)
Compact spacing: 8px (sm)
```

---

## Shadow System

```
Elevation 0: none
Elevation 1: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)
Elevation 2: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23)
Elevation 3: 0 10px 20px rgba(0, 0, 0, 0.19), 0 3px 6px rgba(0, 0, 0, 0.23)
Elevation 4: 0 15px 25px rgba(0, 0, 0, 0.15), 0 5px 10px rgba(0, 0, 0, 0.05)
Elevation 5: 0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.05)
```

---

## Breakpoints

```
Mobile: 0 - 375px
Tablet Small: 376px - 639px
Tablet Large: 640px - 1023px
Laptop: 1024px - 1919px
Desktop: 1920px - 2559px
Ultra-wide: 2560px+
```

### CSS Media Queries
```css
/* Mobile First Approach */
@media (min-width: 376px) { /* Tablet Small */ }
@media (min-width: 640px) { /* Tablet Large */ }
@media (min-width: 1024px) { /* Laptop */ }
@media (min-width: 1920px) { /* Desktop */ }
@media (min-width: 2560px) { /* Ultra-wide */ }
```

---

## Border Radius

```
none: 0
xs: 2px
sm: 4px
md: 8px
lg: 12px
xl: 16px
full: 50% (circular)
```

---

## Component Tokens

### Buttons
```
Primary Button:
  Background: #0066cc
  Text: #ffffff
  Padding: 12px 24px (lg padding)
  Border Radius: 8px (md)
  Height: 44px (minimum touch target)
  Font Weight: 600

Secondary Button:
  Background: #f5f5f5
  Text: #1a1a1a
  Padding: 12px 24px
  Border: 1px solid #e0e0e0
  Border Radius: 8px
  Height: 44px
```

### Cards
```
Background: #ffffff
Border: 1px solid #e0e0e0
Border Radius: 12px (lg)
Padding: 24px (xl)
Box Shadow: Elevation 1
Hover Shadow: Elevation 2 (on interaction)
```

### Form Inputs
```
Height: 44px (minimum touch target)
Padding: 12px 16px (vertical, horizontal)
Border: 1px solid #e0e0e0
Border Radius: 8px (md)
Font Size: 14px (Body)
Focus Outline: 2px solid #0066cc
Focus Outline Offset: 2px

Disabled:
  Background: #f5f5f5
  Text: #cccccc
  Border: 1px solid #e0e0e0
  Cursor: not-allowed
```

### Sections/Content Areas
```
Max Width: 1200px (content area on desktop)
Padding: 32px (xxl) on desktop, 24px (xl) on tablet, 16px (lg) on mobile
Margin: 0 auto (centered)
```

---

## Animation & Transitions

### Timing
```
Fast: 150ms (hover states, quick feedback)
Normal: 300ms (transitions, standard interactions)
Slow: 500ms (modals, complex animations)
```

### Easing
```
Ease In: cubic-bezier(0.4, 0, 1, 1)
Ease Out: cubic-bezier(0, 0, 0.2, 1)
Ease In-Out: cubic-bezier(0.4, 0, 0.2, 1)
Linear: linear
```

### Common Transitions
```
Background Color: background-color 300ms ease-out
Color: color 300ms ease-out
Transform: transform 300ms ease-out
Box Shadow: box-shadow 300ms ease-out
```

---

## Accessibility

### Color Contrast
```
Normal text (14px): Minimum WCAG AA 4.5:1 contrast
Large text (18px+): Minimum WCAG AA 3:1 contrast
Focus indicators: 2px solid outline with 2px offset
```

### Interactive Elements
```
Minimum Touch Target: 44px × 44px
Focus Visible: Always present, high contrast (2px solid #0066cc)
Hover State: Visual feedback (color change, shadow, scale)
Disabled State: Visual indication (reduced opacity, disabled cursor)
```

---

## Implementation

### CSS Variables (in src/styles/tokens.css)
```css
:root {
  /* Colors */
  --color-primary: #0066cc;
  --color-primary-light: #E6F2FF;
  --color-text-primary: #1a1a1a;
  --color-background: #ffffff;
  --color-border: #e0e0e0;
  
  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 12px;
  --spacing-lg: 16px;
  --spacing-xl: 24px;
  
  /* Typography */
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-size-h1: 32px;
  --font-size-body: 14px;
  --line-height-normal: 1.5;
  
  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.12);
  --shadow-md: 0 3px 6px rgba(0, 0, 0, 0.16);
}
```

### Styled-Components Usage
```typescript
const CardStyle = styled.div`
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-sm);
  
  &:hover {
    box-shadow: var(--shadow-md);
  }
`;
```

