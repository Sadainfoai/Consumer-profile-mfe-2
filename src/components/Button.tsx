/**
 * Button Component
 * 
 * Primary, secondary, and danger button variants with full accessibility support.
 * Includes sizes, states (default, hover, active, disabled, focus), and ripple effect.
 * 
 * Usage:
 * <Button>Click Me</Button>
 * <Button variant="secondary" size="lg" disabled>Disabled</Button>
 * <Button as="a" href="/path">Link Button</Button>
 */

import styled, { css } from 'styled-components';
import { tokens, focusStyle } from '@/styles/tokens';

type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  fullWidth?: boolean;
}

/**
 * Variant styles
 */
const variantStyles = {
  primary: css`
    background-color: ${tokens.colors.primary};
    color: ${tokens.colors.textInverse};
    border: 2px solid ${tokens.colors.primary};

    &:hover:not(:disabled) {
      background-color: ${tokens.colors.primaryDark};
      border-color: ${tokens.colors.primaryDark};
    }

    &:active:not(:disabled) {
      background-color: ${tokens.colors.primaryDark};
      transform: scale(0.98);
    }

    &:disabled {
      background-color: ${tokens.colors.borderPrimary};
      border-color: ${tokens.colors.borderPrimary};
      color: ${tokens.colors.textDisabled};
    }
  `,
  secondary: css`
    background-color: ${tokens.colors.bgSecondary};
    color: ${tokens.colors.textPrimary};
    border: 2px solid ${tokens.colors.borderPrimary};

    &:hover:not(:disabled) {
      background-color: ${tokens.colors.bgTertiary};
      border-color: ${tokens.colors.primary};
    }

    &:active:not(:disabled) {
      background-color: ${tokens.colors.bgTertiary};
      transform: scale(0.98);
    }

    &:disabled {
      background-color: ${tokens.colors.bgSecondary};
      border-color: ${tokens.colors.borderSecondary};
      color: ${tokens.colors.textDisabled};
    }
  `,
  danger: css`
    background-color: ${tokens.colors.error};
    color: ${tokens.colors.textInverse};
    border: 2px solid ${tokens.colors.error};

    &:hover:not(:disabled) {
      background-color: ${tokens.colors.errorDark};
      border-color: ${tokens.colors.errorDark};
    }

    &:active:not(:disabled) {
      background-color: ${tokens.colors.errorDark};
      transform: scale(0.98);
    }

    &:disabled {
      background-color: ${tokens.colors.borderPrimary};
      border-color: ${tokens.colors.borderPrimary};
      color: ${tokens.colors.textDisabled};
    }
  `,
};

/**
 * Size styles
 */
const sizeStyles = {
  sm: css`
    height: 32px;
    padding: 0 ${tokens.spacing.md};
    font-size: 0.875rem;
    font-weight: ${tokens.typography.fontWeight.medium};
  `,
  md: css`
    height: ${tokens.components.button.height.md};
    padding: 0 ${tokens.spacing.lg};
    font-size: ${tokens.typography.fontSize.body};
    font-weight: ${tokens.typography.fontWeight.medium};
  `,
  lg: css`
    height: ${tokens.components.button.height.lg};
    padding: 0 ${tokens.spacing.xl};
    font-size: 1.125rem;
    font-weight: ${tokens.typography.fontWeight.medium};
  `,
};

/**
 * Button component
 */
export const Button = styled.button<ButtonProps>`
  /* Base styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${tokens.spacing.sm};
  width: ${(props) => (props.fullWidth ? '100%' : 'auto')};
  min-width: ${tokens.components.button.height.touch};
  min-height: ${tokens.components.button.height.touch};
  border-radius: ${tokens.components.button.borderRadius};
  font-family: ${tokens.typography.fontFamily.base};
  font-weight: ${tokens.typography.fontWeight.medium};
  line-height: ${tokens.typography.lineHeight.normal};
  text-decoration: none;
  text-align: center;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
  transition: ${tokens.components.button.transition};
  border: 2px solid transparent;

  /* Variant */
  ${(props) => variantStyles[props.variant || 'primary']}

  /* Size */
  ${(props) => sizeStyles[props.size || 'md']}

  /* Disabled state */
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  /* Focus state */
  &:focus-visible {
    ${focusStyle}
  }

  /* Responsive: Touch targets minimum 44x44px on mobile */
  @media (max-width: 767px) {
    min-height: ${tokens.a11y.touchTargetMin};
    min-width: ${tokens.a11y.touchTargetMin};
  }
`;

/**
 * Button group for grouping multiple buttons
 */
export const ButtonGroup = styled.div<{ vertical?: boolean }>`
  display: flex;
  flex-direction: ${(props) => (props.vertical ? 'column' : 'row')};
  gap: ${tokens.spacing.sm};
  width: 100%;

  ${Button} {
    flex: 1;
  }
`;

export default Button;
