# Profile Micro Frontend (MFE)

A production-ready React 18 + TypeScript micro-frontend built with Module Federation, featuring profile management, responsive design, and accessibility compliance.

## 🎯 Features

- **Dual-Mode Architecture**: Standalone execution or runtime integration via Module Federation
- **Profile Display**: Read-only view of user profile information with masking for sensitive fields
- **Error Handling**: Graceful error states with retry functionality
- **Responsive Design**: Mobile-first approach supporting desktop and mobile viewports
- **Accessibility**: WCAG AA compliance with keyboard navigation and screen reader support
- **Type Safety**: Full TypeScript with strict mode enabled
- **State Management**: Jotai for lightweight, atom-based state management
- **Testing**: Unit tests (Vitest) and E2E tests (Cypress)

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Development](#development)
- [Testing](#testing)
- [Building](#building)
- [Module Federation Integration](#module-federation-integration)
- [Environment Configuration](#environment-configuration)
- [Contributing](#contributing)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm 9+
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd consumer-fin-profile-mfe

# Install dependencies
npm install

# Create local environment file
cp .env.example .env.local

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Standalone Mode

In standalone mode, the MFE runs as a complete application:

```bash
npm run dev
# Open http://localhost:5173 in your browser
```

## 🏗️ Architecture

### Module Federation Setup

This MFE is configured with `@module-federation/enhanced` to expose the following:

```javascript
// Entry points
./bootstrap  // mount/unmount API for host integration
./entry      // Standalone entry point
```

### Shared Dependencies

The following dependencies are shared with the host application (singleton mode):
- `react` (v18)
- `react-dom` (v18)
- `react-router-dom` (v6)
- `jotai` (v2)

This prevents dependency duplication and allows seamless integration with the host shell.

### Mount/Unmount API

```typescript
import { mount, unmount } from '@module-federation/share/runtime';

// Mount the MFE to a container
const api = await mount('#mfe-container', {
  basePath: '/mfe/profile',        // Route prefix
  locale: 'en-US',                 // Language/locale
  onNavigate: (url) => { /* ... */ } // Navigation callback
});

// Unmount when done
api.unmount('#mfe-container');
```

See [quickstart.md](./docs/quickstart.md) for detailed integration examples.

## 🎨 Design System & Tokens

This project uses a comprehensive design token system for consistent, maintainable styling.

### CSS Variables (Design Tokens)

All design tokens are defined in `src/styles/tokens.css` as CSS variables. These include:

- **Colors**: Primary, semantic (success/error/warning/info), text, backgrounds, borders
- **Typography**: Font families, sizes (h1-caption), weights (light-bold), line heights
- **Spacing**: 8-level scale (xs: 4px → xxxxl: 64px)
- **Shadows**: 5 elevation levels (xs-xl)
- **Border Radius**: 7 sizes (none → full)
- **Transitions**: Timing (fast/normal/slow) and easing functions
- **Z-Index**: Stacking context scales (base → tooltip)
- **Breakpoints**: 5 responsive tiers (375px → 2560px+)

### Using Tokens in Styled Components

#### CSS Variables (Direct)
```tsx
import styled from 'styled-components';

const Button = styled.button`
  background: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  transition: var(--transition-all);
`;
```

#### TypeScript Exports (Type-Safe)
```tsx
import styled from 'styled-components';
import { tokens } from '@/styles/tokens';

const Button = styled.button`
  background: ${tokens.colors.primary};
  padding: ${tokens.spacing.md};
  border-radius: ${tokens.radius.md};
  transition: ${tokens.transitions.all};
`;
```

### Responsive Design

Tokens include responsive typography scales. Font sizes automatically adjust at breakpoints:

```css
/* Mobile (375px) - Default */
--font-size-h1: 2rem;

/* Tablet Small (640px) */
@media (min-width: 640px) {
  --font-size-h1: 2.25rem;
}

/* Tablet Large (1024px) */
@media (min-width: 1024px) {
  --font-size-h1: 2.5rem;
}

/* Laptop (1920px+) */
@media (min-width: 1920px) {
  --font-size-h1: 3rem;
}
```

### Accessibility Features

- **Touch Targets**: 44px minimum (mobile-friendly)
- **Color Contrast**: WCAG AA compliant (≥4.5:1 for text)
- **Focus States**: 2px outline with offset
- **Reduced Motion**: Respects `prefers-reduced-motion` preference
- **High Contrast**: Enhanced borders/shadows for high contrast mode

### Global Styles

Global styles in `src/styles/globals.css` include:

- CSS reset and normalization
- Base typography styles
- Form element styling (inputs, labels, buttons)
- Link styles with focus states
- Table styling
- Accessibility utilities (`.sr-only` for screen reader only text)

For detailed token documentation, see [DESIGN_SYSTEM.md](./specs/002-enhanced-ui-design/DESIGN_SYSTEM.md).

## 📁 Project Structure

```
consumer-fin-profile-mfe/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── ErrorBoundary.tsx   # Error fallback component
│   │   └── ProfilePageRoute.tsx# Profile display component
│   ├── hooks/
│   │   └── useProfile.ts        # Profile data fetching hooks
│   ├── pages/
│   │   └── ProfilePageRoute.tsx # Route page component
│   ├── services/
│   │   └── mock-profile.service.ts # Profile API mock
│   ├── store/
│   │   └── profile.store.ts    # Jotai atoms
│   ├── styles/
│   │   ├── tokens.css          # Design tokens (CSS variables)
│   │   ├── tokens.ts           # TypeScript token exports
│   │   ├── globals.css         # Global styles & reset
│   │   └── index.css           # Styles entry point
│   ├── types/
│   │   └── profile.ts          # TypeScript type definitions
│   ├── utils/
│   │   ├── env.ts              # Environment config
│   │   ├── masking.ts          # Sensitive field masking
│   │   └── routing.ts          # Route path resolution
│   ├── App.tsx                  # Main app component
│   ├── App.css                  # Component-specific styles
│   ├── bootstrap.tsx            # Mount/unmount API
│   └── index.tsx                # Vite entry point
├── tests/
│   ├── unit/                    # Vitest unit tests
│   └── e2e/                     # Cypress E2E tests
├── specs/
│   └── 002-enhanced-ui-design/
│       ├── spec.md             # Feature specification
│       ├── design-tokens.md    # Design token reference
│       ├── plan.md             # Implementation plan
│       ├── tasks.md            # Detailed task breakdown
│       └── TASK_EXECUTION_GUIDE.md
├── cypress/
│   ├── support/
│   │   ├── e2e.ts             # Global Cypress hooks
│   │   └── commands.ts        # Custom Cypress commands
│   └── e2e/                   # E2E test files
├── vite.config.ts              # Vite + Module Federation config
├── vitest.config.ts            # Unit test config
├── cypress.config.ts           # E2E test config
├── tsconfig.json               # TypeScript config
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## 💻 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format

# Run unit tests
npm run test:unit

# Run E2E tests (requires running app)
npm run test:e2e

# Run all tests
npm run test
```

### Development Workflow

1. **Standalone Development**: Run `npm run dev` for local development without a host
2. **Host Integration Testing**: Build the MFE (`npm run build`) and configure in your host application
3. **Type Checking**: TypeScript strict mode is enabled - address all type errors before committing
4. **Linting & Formatting**: ESLint and Prettier are configured with pre-commit hooks

### Environment Variables

Create `.env.local` for local development (copy from `.env.example`):

```bash
# Profile API endpoint
VITE_PROFILE_API_URL=http://localhost:3000/api/profile

# Base path (in host mode, set by host)
VITE_BASE_PATH=/

# Logging level
VITE_LOG_LEVEL=debug

# MFE mode (standalone or hosted)
VITE_MFE_MODE=standalone
```

## 🧪 Testing

### Unit Tests

```bash
# Run unit tests with Vitest
npm run test:unit

# Run with coverage
npm run test:unit -- --coverage

# Watch mode
npm run test:unit -- --watch
```

### E2E Tests

```bash
# Start dev server in one terminal
npm run dev

# In another terminal, run Cypress
npm run test:e2e

# Open Cypress test runner
npm run test:e2e -- --open
```

### Accessibility Testing

E2E tests include cypress-axe for automated accessibility checks. Run tests to catch WCAG violations.

## 🔨 Building

### Production Build

```bash
# Build the MFE
npm run build

# Output in dist/ directory
ls -la dist/
```

### Build Output

- **ESM Format**: `dist/mfe-profile.js` (for Module Federation)
- **Source Maps**: `dist/*.js.map` (for debugging)
- **Shared Module**: Exports `./bootstrap` and `./entry` entry points

### Build Configuration

Module Federation exposes:
```javascript
{
  name: '@consumer-fin/profile-mfe',
  exposes: {
    './bootstrap': './src/bootstrap.tsx',
    './entry': './src/entry.tsx'
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
    'react-router-dom': { singleton: true },
    jotai: { singleton: true }
  }
}
```

## 🔗 Module Federation Integration

### Host Setup

In your host application's `vite.config.ts` or webpack config:

```typescript
const mfeProfile = {
  name: '@consumer-fin/profile-mfe',
  remotes: {
    '@consumer-fin/profile-mfe': 'http://localhost:5174/dist/mfe-profile.js'
  },
  shared: ['react', 'react-dom', 'react-router-dom', 'jotai']
};
```

### Runtime Integration

```typescript
import('@consumer-fin/profile-mfe/bootstrap').then((module) => {
  const { mount, unmount } = module.default;

  // Mount MFE
  const api = mount(containerElement, {
    basePath: '/profile',
    locale: 'en-US'
  });

  // Later, unmount
  api.unmount(containerElement);
});
```

## 🔑 Key Concepts

### Masking Rules

Sensitive fields are masked in the UI while being readable by screen readers:

```typescript
// Mobile number: 9876543210 → **********3210
// PAN: ABCDE1234F → **********34F
```

Masking rules are configurable in `src/utils/masking.ts`.

### State Management (Jotai)

Profile data is managed via atoms:

```typescript
import { useAtom } from 'jotai';
import { profileAtom, isLoadingAtom, errorAtom } from '@/store/profile.store';

function MyComponent() {
  const [profile, setProfile] = useAtom(profileAtom);
  const [isLoading] = useAtom(isLoadingAtom);
  const [error] = useAtom(errorAtom);
  // ...
}
```

### Error Handling

The MFE includes a top-level ErrorBoundary that catches React errors and provides a recovery UI.

## 📝 Configuration Files

- **`vite.config.ts`**: Build configuration with Module Federation
- **`vitest.config.ts`**: Unit test runner configuration
- **`cypress.config.ts`**: E2E test configuration
- **`tsconfig.json`**: TypeScript strict mode, path aliases (`@/*`)
- **`.eslintrc.json`**: Linting rules for React + TypeScript
- **`.prettierrc.json`**: Code formatting standards

## 🎨 Styling

- **CSS Framework**: styled-components (CSS-in-JS)
- **Global Styles**: `src/App.css` (resets, focus indicators, media queries)
- **Component Styles**: Scoped via styled-components to prevent style leakage
- **Responsive**: Mobile-first approach with breakpoints at 768px and 1280px

## ♿ Accessibility

This MFE aims for WCAG AA compliance:

- ✅ Semantic HTML (`<button>`, `<label>`, `<section>`, etc.)
- ✅ ARIA labels and live regions for dynamic content
- ✅ Keyboard navigation support
- ✅ Focus indicators (2px solid blue outline)
- ✅ Screen reader announcements for masked fields
- ✅ Color contrast (4.5:1 minimum)
- ✅ Responsive text sizing

Run `npm run test:e2e` to check for accessibility violations.

## 📚 Documentation

- [Architecture Plan](./docs/plan.md) - Detailed design and technical decisions
- [Data Model](./docs/data-model.md) - Profile entity and state structure
- [API Contracts](./docs/contracts/) - Profile service and mount API specs
- [Quick Start](./docs/quickstart.md) - Integration examples

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make changes and add tests
3. Run linting and formatting: `npm run lint && npm run format`
4. Commit: `git commit -m "feat: your feature"`
5. Push and create a pull request

## 📄 License

[Add your license here]

## 🆘 Support

For issues, questions, or contributions, please open an issue in the repository or contact the team.

---

**Last Updated**: 2024
**MFE Version**: 0.2.0
**React Version**: 18.2.0
**TypeScript Version**: 5.3.0
