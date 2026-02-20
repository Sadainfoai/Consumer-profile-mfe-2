/**
 * Design Tokens - TypeScript Exports
 * Generated from: specs/002-enhanced-ui-design/design-tokens.md
 * 
 * Usage in styled-components:
 * import { tokens } from '@/styles/tokens';
 * 
 * const Button = styled.button`
 *   background: ${tokens.colors.primary};
 *   padding: ${tokens.spacing.md};
 *   border-radius: ${tokens.radius.md};
 *   transition: ${tokens.transitions.all};
 * `;
 */

export const tokens = {
  // ========================================
  // Colors
  // ========================================
  colors: {
    // Primary
    primary: 'var(--color-primary)',
    primaryDark: 'var(--color-primary-dark)',
    primaryLight: 'var(--color-primary-light)',
    primaryLighter: 'var(--color-primary-lighter)',

    // Success
    success: 'var(--color-success)',
    successDark: 'var(--color-success-dark)',
    successLight: 'var(--color-success-light)',
    successLighter: 'var(--color-success-lighter)',

    // Error
    error: 'var(--color-error)',
    errorDark: 'var(--color-error-dark)',
    errorLight: 'var(--color-error-light)',
    errorLighter: 'var(--color-error-lighter)',

    // Warning
    warning: 'var(--color-warning)',
    warningDark: 'var(--color-warning-dark)',
    warningLight: 'var(--color-warning-light)',
    warningLighter: 'var(--color-warning-lighter)',

    // Info
    info: 'var(--color-info)',
    infoDark: 'var(--color-info-dark)',
    infoLight: 'var(--color-info-light)',
    infoLighter: 'var(--color-info-lighter)',

    // Text
    textPrimary: 'var(--color-text-primary)',
    textSecondary: 'var(--color-text-secondary)',
    textTertiary: 'var(--color-text-tertiary)',
    textDisabled: 'var(--color-text-disabled)',
    textInverse: 'var(--color-text-inverse)',

    // Background
    bgPrimary: 'var(--color-bg-primary)',
    bgSecondary: 'var(--color-bg-secondary)',
    bgTertiary: 'var(--color-bg-tertiary)',
    bgInverse: 'var(--color-bg-inverse)',
    bgOverlay: 'var(--color-bg-overlay)',

    // Border
    borderPrimary: 'var(--color-border-primary)',
    borderSecondary: 'var(--color-border-secondary)',
    borderFocus: 'var(--color-border-focus)',
    borderError: 'var(--color-border-error)',
  },

  // ========================================
  // Typography
  // ========================================
  typography: {
    fontFamily: {
      base: 'var(--font-family-base)',
      mono: 'var(--font-family-mono)',
    },
    fontSize: {
      h1: 'var(--font-size-h1)',
      h2: 'var(--font-size-h2)',
      h3: 'var(--font-size-h3)',
      h4: 'var(--font-size-h4)',
      h5: 'var(--font-size-h5)',
      body: 'var(--font-size-body)',
      label: 'var(--font-size-label)',
      caption: 'var(--font-size-caption)',
    },
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  // ========================================
  // Spacing (4px base unit)
  // ========================================
  spacing: {
    xs: 'var(--spacing-xs)',      // 4px
    sm: 'var(--spacing-sm)',       // 8px
    md: 'var(--spacing-md)',       // 16px
    lg: 'var(--spacing-lg)',       // 24px
    xl: 'var(--spacing-xl)',       // 32px
    xxl: 'var(--spacing-xxl)',     // 40px
    xxxl: 'var(--spacing-xxxl)',   // 48px
    xxxxl: 'var(--spacing-xxxxl)', // 64px
  },

  // ========================================
  // Shadows (Elevation Levels)
  // ========================================
  shadows: {
    none: 'var(--shadow-none)',
    xs: 'var(--shadow-xs)',
    sm: 'var(--shadow-sm)',
    md: 'var(--shadow-md)',
    lg: 'var(--shadow-lg)',
    xl: 'var(--shadow-xl)',
  },

  // ========================================
  // Border Radius
  // ========================================
  radius: {
    none: 'var(--radius-none)',
    xs: 'var(--radius-xs)',
    sm: 'var(--radius-sm)',
    md: 'var(--radius-md)',
    lg: 'var(--radius-lg)',
    xl: 'var(--radius-xl)',
    full: 'var(--radius-full)',
  },

  // ========================================
  // Transitions
  // ========================================
  transitions: {
    timing: {
      fast: 'var(--transition-fast)',
      normal: 'var(--transition-normal)',
      slow: 'var(--transition-slow)',
    },
    easing: {
      linear: 'var(--easing-linear)',
      easeIn: 'var(--easing-ease-in)',
      easeOut: 'var(--easing-ease-out)',
      easeInOut: 'var(--easing-ease-in-out)',
    },
    // Common transitions
    color: 'var(--transition-color)',
    background: 'var(--transition-background)',
    border: 'var(--transition-border)',
    shadow: 'var(--transition-shadow)',
    transform: 'var(--transition-transform)',
    all: 'var(--transition-all)',
  },

  // ========================================
  // Z-Index
  // ========================================
  zIndex: {
    base: 0,
    dropdown: 100,
    sticky: 200,
    fixed: 300,
    modalBackdrop: 400,
    modal: 500,
    popover: 600,
    tooltip: 700,
  },

  // ========================================
  // Breakpoints
  // ========================================
  breakpoints: {
    mobile: '375px',
    tabletSm: '640px',
    tabletLg: '1024px',
    laptop: '1920px',
    desktop: '2560px',
  },

  // ========================================
  // Containers
  // ========================================
  containers: {
    mobile: '100%',
    tabletSm: '95%',
    tabletLg: '90%',
    laptop: '1200px',
    desktop: '1400px',
  },

  // ========================================
  // Components
  // ========================================
  components: {
    button: {
      height: {
        sm: '32px',
        md: '40px',
        lg: '48px',
        touch: '44px',
      },
      paddingX: 'var(--button-padding-x)',
      paddingY: 'var(--button-padding-y)',
      fontWeight: 'var(--button-font-weight)',
      borderRadius: 'var(--button-border-radius)',
      transition: 'var(--button-transition)',
    },
    card: {
      background: 'var(--card-background)',
      border: 'var(--card-border)',
      borderRadius: 'var(--card-border-radius)',
      shadow: 'var(--card-shadow)',
      shadowHover: 'var(--card-shadow-hover)',
      padding: 'var(--card-padding)',
      transition: 'var(--card-transition)',
    },
    input: {
      height: 'var(--input-height)',
      heightMd: 'var(--input-height-md)',
      paddingX: 'var(--input-padding-x)',
      paddingY: 'var(--input-padding-y)',
      background: 'var(--input-background)',
      border: 'var(--input-border)',
      borderRadius: 'var(--input-border-radius)',
      borderFocus: 'var(--input-border-focus)',
      textColor: 'var(--input-text-color)',
      placeholderColor: 'var(--input-placeholder-color)',
      disabledBackground: 'var(--input-disabled-background)',
      disabledTextColor: 'var(--input-disabled-text-color)',
      transition: 'var(--input-transition)',
    },
    label: {
      fontSize: 'var(--label-font-size)',
      fontWeight: 'var(--label-font-weight)',
      color: 'var(--label-color)',
      marginBottom: 'var(--label-margin-bottom)',
    },
    link: {
      color: 'var(--link-color)',
      colorHover: 'var(--link-color-hover)',
      colorVisited: 'var(--link-color-visited)',
      colorActive: 'var(--link-color-active)',
    },
    section: {
      background: 'var(--section-background)',
      borderRadius: 'var(--section-border-radius)',
      padding: 'var(--section-padding)',
      marginBottom: 'var(--section-margin-bottom)',
    },
    sectionTitle: {
      fontSize: 'var(--section-title-font-size)',
      fontWeight: 'var(--section-title-font-weight)',
      color: 'var(--section-title-color)',
      marginBottom: 'var(--section-title-margin-bottom)',
    },
  },

  // ========================================
  // Accessibility
  // ========================================
  a11y: {
    touchTargetMin: '44px',
    focusVisibleOutline: 'var(--focus-visible-outline)',
    focusVisibleOffset: 'var(--focus-visible-offset)',
  },
} as const;

// ========================================
// Helper Functions
// ========================================

/**
 * Get a responsive font size for a given breakpoint and size key
 * Usage: getResponsiveFontSize('body', 'tabletSm')
 */
export function getResponsiveFontSize(
  sizeKey: keyof typeof tokens.typography.fontSize,
  breakpoint: 'mobile' | 'tabletSm' | 'tabletLg' | 'laptop' | 'desktop'
): string {
  const sizes = {
    mobile: tokens.typography.fontSize,
    tabletSm: tokens.typography.fontSize,
    tabletLg: tokens.typography.fontSize,
    laptop: tokens.typography.fontSize,
    desktop: tokens.typography.fontSize,
  };
  return sizes[breakpoint][sizeKey];
}

/**
 * Generate a media query for a given breakpoint
 * Usage: css`
 *   font-size: 14px;
 *   ${mq.tabletSm`
 *     font-size: 16px;
 *   `}
 * `
 */
export const mq = {
  mobile: (css: TemplateStringsArray | string) =>
    `@media (min-width: ${tokens.breakpoints.mobile}) { ${css} }`,
  tabletSm: (css: TemplateStringsArray | string) =>
    `@media (min-width: ${tokens.breakpoints.tabletSm}) { ${css} }`,
  tabletLg: (css: TemplateStringsArray | string) =>
    `@media (min-width: ${tokens.breakpoints.tabletLg}) { ${css} }`,
  laptop: (css: TemplateStringsArray | string) =>
    `@media (min-width: ${tokens.breakpoints.laptop}) { ${css} }`,
  desktop: (css: TemplateStringsArray | string) =>
    `@media (min-width: ${tokens.breakpoints.desktop}) { ${css} }`,
} as const;

/**
 * Focus state helper for accessibility
 * Usage: ${focusStyle}
 */
export const focusStyle = `
  outline: ${tokens.a11y.focusVisibleOutline};
  outline-offset: ${tokens.a11y.focusVisibleOffset};
`;

/**
 * Accessible visually hidden text
 * Usage: ${srOnlyStyle}
 */
export const srOnlyStyle = `
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  padding: 0 !important;
  margin: -1px !important;
  overflow: hidden !important;
  clip: rect(0, 0, 0, 0) !important;
  white-space: nowrap !important;
  border-width: 0 !important;
`;
