/**
 * Badge Component
 * 
 * Small, inline label component for categorization, status, or tags.
 * Supports multiple variants and sizes.
 * 
 * Usage:
 * <Badge>Default</Badge>
 * <Badge variant="success">Active</Badge>
 * <Badge variant="error" size="sm">Critical</Badge>
 */

import styled, { css } from 'styled-components';
import { tokens } from '@/styles/tokens';

type BadgeVariant = 'default' | 'success' | 'error' | 'warning' | 'info' | 'primary';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

/**
 * Variant styles
 */
const variantStyles = {
  default: css`
    background-color: ${tokens.colors.bgSecondary};
    color: ${tokens.colors.textPrimary};
    border-color: ${tokens.colors.borderSecondary};
  `,
  primary: css`
    background-color: ${tokens.colors.primaryLight};
    color: ${tokens.colors.primary};
    border-color: ${tokens.colors.primary};
  `,
  success: css`
    background-color: ${tokens.colors.successLight};
    color: ${tokens.colors.success};
    border-color: ${tokens.colors.success};
  `,
  error: css`
    background-color: ${tokens.colors.errorLight};
    color: ${tokens.colors.error};
    border-color: ${tokens.colors.error};
  `,
  warning: css`
    background-color: ${tokens.colors.warningLight};
    color: ${tokens.colors.warning};
    border-color: ${tokens.colors.warning};
  `,
  info: css`
    background-color: ${tokens.colors.infoLight};
    color: ${tokens.colors.info};
    border-color: ${tokens.colors.info};
  `,
};

/**
 * Size styles
 */
const sizeStyles = {
  sm: css`
    padding: ${tokens.spacing.xs} ${tokens.spacing.sm};
    font-size: ${tokens.typography.fontSize.caption};
    font-weight: ${tokens.typography.fontWeight.semibold};
    height: auto;
    line-height: 1.2;
  `,
  md: css`
    padding: ${tokens.spacing.sm} ${tokens.spacing.md};
    font-size: ${tokens.typography.fontSize.label};
    font-weight: ${tokens.typography.fontWeight.medium};
    height: auto;
    line-height: 1.4;
  `,
};

/**
 * Badge component
 */
export const Badge = styled.span<BadgeProps>`
  /* Base styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid;
  border-radius: ${tokens.radius.full};
  white-space: nowrap;
  font-family: ${tokens.typography.fontFamily.base};
  transition: ${tokens.transitions.all};

  /* Size */
  ${(props) => sizeStyles[props.size || 'md']}

  /* Variant */
  ${(props) => variantStyles[props.variant || 'default']}
`;

/**
 * Removable Badge component with close button
 */
export const RemovableBadge = styled(Badge)`
  padding-right: ${tokens.spacing.sm};
  gap: ${tokens.spacing.xs};

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    margin: 0;
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
    border-radius: ${tokens.radius.full};
    width: 1.2em;
    height: 1.2em;
    font-size: 0.9em;
    transition: ${tokens.transitions.background};

    &:hover {
      background-color: rgba(0, 0, 0, 0.1);
    }

    &:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: 2px;
    }
  }
`;

export default Badge;
