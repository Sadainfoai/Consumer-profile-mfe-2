# Quick Developer Reference

## 🚀 First-Time Setup (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env.local

# 3. Start development server
npm run dev

# 4. Open browser
# Visit http://localhost:5173
```

## 📝 Common Tasks

### Starting Development
```bash
npm run dev    # Dev server starts on :5173
```

### Building
```bash
npm run build   # Production build
npm run preview # Preview the build locally
```

### Testing
```bash
npm run test:unit          # Run all unit tests
npm run test:unit:watch    # Watch mode
npm run test:e2e           # Open Cypress UI
```

### Code Quality
```bash
npm run lint       # Check for errors
npm run lint:fix   # Auto-fix errors
npm run format     # Format with Prettier
npm run type-check # TypeScript check
```

## 🏗️ Project Layout

```
src/
├── index.tsx           ← Vite entry point
├── bootstrap.tsx       ← Mount/unmount API
├── App.tsx             ← Main app + routing
├── App.css             ← Global styles
├── env.ts              ← Config & logger
├── components/         ← React components
├── pages/              ← Route pages
├── hooks/              ← Custom hooks
├── services/           ← API layer
├── store/              ← State (Jotai)
├── types/              ← TypeScript types
└── utils/              ← Utility functions
```

## 💾 Key Files to Know

| File | Purpose |
|------|---------|
| `src/App.tsx` | Router & main layout |
| `src/bootstrap.tsx` | Mount/unmount API for host |
| `src/index.tsx` | Standalone or host detection |
| `src/env.ts` | Config object & logger |
| `src/store/profile.store.ts` | Jotai atoms (state) |
| `src/hooks/useProfile.ts` | Data fetching hooks |
| `src/services/mock-profile.service.ts` | Mock API |
| `vite.config.ts` | Vite + Module Federation |
| `package.json` | Dependencies & scripts |

## 🎯 Common Edits

### Add a New Component
```typescript
// src/components/MyComponent.tsx
import styled from 'styled-components';

const Container = styled.div`
  padding: 20px;
`;

export const MyComponent = () => {
  return <Container>Hello</Container>;
};
```

### Add a New Hook
```typescript
// src/hooks/useMyHook.ts
import { useAtom } from 'jotai';
import { someAtom } from '@/store/profile.store';

export const useMyHook = () => {
  const [state, setState] = useAtom(someAtom);
  return { state, setState };
};
```

### Add State (Atom)
```typescript
// In src/store/profile.store.ts
export const myNewAtom = atom<string>('default');

// Use in components
const [value, setValue] = useAtom(myNewAtom);
```

### Add Styled Component
```typescript
import styled from 'styled-components';

const Button = styled.button`
  padding: 10px 20px;
  background: #0066cc;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background: #0052a3;
  }

  &:focus-visible {
    outline: 2px solid #0066cc;
    outline-offset: 2px;
  }
`;
```

## 🔧 Debugging

### Enable Debug Logging
```typescript
// Set in .env.local
VITE_LOG_LEVEL=debug
```

### Access Logger
```typescript
import { logger } from '@/env';

logger.debug('Message');
logger.info('Message');
logger.warn('Message');
logger.error('Message');
```

### Check TypeScript Errors
```bash
npm run type-check
```

### Run Linter
```bash
npm run lint
```

## 🧪 Testing

### Write a Unit Test
```typescript
// tests/unit/myComponent.test.ts
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MyComponent } from '@/components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

### Write an E2E Test
```typescript
// tests/e2e/profile.cy.ts
describe('Profile Page', () => {
  it('displays profile info', () => {
    cy.visit('/');
    cy.contains('My Profile').should('be.visible');
  });
});
```

## 📦 Module Federation

### Standalone Mode
- App runs independently on port 5173
- Full React app with routing, state, etc.

### Host Integration Mode
```javascript
// In host app
import { mount, unmount } from '@consumer-fin/profile-mfe/bootstrap';

// Mount MFE
mount(containerElement, {
  basePath: '/mfe/profile',
  locale: 'en-US',
  onNavigate: (url) => { /* handle nav */ }
});

// Later, unmount
unmount(containerElement);
```

## 🎨 Styling Guidelines

### Colors
```
Primary: #0066cc
Success: #00aa44
Error: #cc0000
Warning: #ff9900
Background: #f9f9f9
Border: #ddd
```

### Responsive Breakpoints
```typescript
// Mobile: < 768px
// Tablet: 768px - 1279px
// Desktop: >= 1280px

@media (max-width: 768px) {
  // Mobile styles
}
```

### Focus Indicators
```typescript
&:focus-visible {
  outline: 2px solid #0066cc;
  outline-offset: 2px;
}
```

## 🔐 Environment Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `VITE_PROFILE_API_URL` | API endpoint | `http://localhost:3000/api/profile` |
| `VITE_BASE_PATH` | Route prefix | `/` or `/mfe/profile` |
| `VITE_LOG_LEVEL` | Log verbosity | `debug`, `info`, `warn`, `error` |
| `VITE_MFE_MODE` | Mode | `standalone` or `hosted` |

## 📚 Helpful Commands

```bash
# Install new package
npm install package-name

# Remove package
npm uninstall package-name

# Update dependencies
npm update

# Check outdated packages
npm outdated

# Clean node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check for security vulnerabilities
npm audit

# Fix automatic vulnerabilities
npm audit fix
```

## 🐛 Troubleshooting

### Port 5173 already in use
```bash
# Find process using port 5173
lsof -i :5173  # macOS/Linux
netstat -ano | findstr :5173  # Windows

# Or use different port
npm run dev -- --port 5174
```

### TypeScript errors
```bash
npm run type-check
# Fix errors shown in output
```

### Module not found errors
```bash
# Check imports use correct path aliases
# ✅ import from '@/components/MyComponent'
# ❌ import from './components/MyComponent'
```

### Vite cache issues
```bash
rm -rf node_modules/.vite
npm run dev
```

## 📖 Documentation Links

- [React Router v6](https://reactrouter.com/)
- [Jotai](https://jotai.org/)
- [styled-components](https://styled-components.com/)
- [Vite](https://vitejs.dev/)
- [Vitest](https://vitest.dev/)
- [Cypress](https://cypress.io/)
- [TypeScript](https://www.typescriptlang.org/)

## 💡 Tips & Tricks

1. **Use Path Aliases**: `@/components` instead of `../../../components`
2. **Check Logs**: Use `logger.debug()` for debugging
3. **Hot Reload**: Vite auto-reloads on file changes
4. **Type Safety**: Don't ignore TypeScript errors
5. **Component Stories**: Consider Storybook for UI component catalog
6. **Testing**: Aim for >80% test coverage

## 🎯 Development Workflow

1. Create feature branch: `git checkout -b feature/my-feature`
2. Make changes in src/
3. Run tests: `npm run test:unit`
4. Check quality: `npm run lint && npm run type-check`
5. Format code: `npm run format`
6. Commit: `git commit -m "feat: my feature"`
7. Push: `git push origin feature/my-feature`
8. Create pull request

---

**Last Updated**: January 2024  
**Quick Reference v1.0**  
**For detailed guide, see README.md**
