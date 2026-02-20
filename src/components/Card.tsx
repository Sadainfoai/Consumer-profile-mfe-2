/**
 * Card Component
 * 
 * A flexible container with shadow, border, and padding using design tokens.
 * Supports elevation states and hover transitions.
 * 
 * Usage:
 * <Card>
 *   <h3>Card Title</h3>
 *   <p>Card content</p>
 * </Card>
 * 
 * <Card as="section" padding="lg">
 *   Content
 * </Card>
 */

import styled from 'styled-components';
import { tokens } from '@/styles/tokens';

interface CardProps {
  /**
   * Padding level - applies to all sides
   */
  padding?: keyof typeof tokens.spacing;
  /**
   * Elevation level for shadow
   */
  elevation?: 'sm' | 'md' | 'lg';
  /**
   * Whether to show hover elevation effect
   */
  interactive?: boolean;
  /**
   * Background color override
   */
  bgColor?: string;
  /**
   * Border color override
   */
  borderColor?: string;
}

/**
 * Card base component
 */
export const Card = styled.div.attrs({ className: 'card' })<CardProps>`
  background: ${(props) => props.bgColor || tokens.components.card.background};
  border: ${(props) =>
    props.borderColor
      ? `1px solid ${props.borderColor}`
      : tokens.components.card.border};
  border-radius: ${tokens.components.card.borderRadius};
  padding: ${(props) =>
    props.padding ? tokens.spacing[props.padding] : tokens.components.card.padding};
  box-shadow: ${(props) => {
    switch (props.elevation) {
      case 'md':
        return tokens.shadows.md;
      case 'lg':
        return tokens.shadows.lg;
      case 'sm':
      default:
        return tokens.components.card.shadow;
    }
  }};
  transition: ${tokens.components.card.transition};

  ${(props) =>
    props.interactive &&
    `
    cursor: pointer;

    &:hover {
      box-shadow: ${tokens.components.card.shadowHover};
    }

    &:active {
      transform: scale(0.98);
      transition: transform ${tokens.transitions.timing.fast} ${tokens.transitions.easing.easeOut};
    }
  `}
`;

/**
 * CardHeader - Optional header section with border
 */
export const CardHeader = styled.div`
  padding: ${tokens.spacing.lg};
  border-bottom: 1px solid ${tokens.colors.borderSecondary};
  margin: -${tokens.spacing.lg} -${tokens.spacing.lg} 0 -${tokens.spacing.lg};
  border-radius: ${tokens.radius.lg} ${tokens.radius.lg} 0 0;

  &:only-child {
    margin: 0;
    border-bottom: none;
    border-radius: ${tokens.radius.lg};
  }
`;

/**
 * CardBody - Main content section
 */
export const CardBody = styled.div`
  padding: ${tokens.spacing.lg};

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }
`;

/**
 * CardFooter - Optional footer section with border
 */
export const CardFooter = styled.div`
  padding: ${tokens.spacing.lg};
  border-top: 1px solid ${tokens.colors.borderSecondary};
  margin: 0 -${tokens.spacing.lg} -${tokens.spacing.lg} -${tokens.spacing.lg};
  border-radius: 0 0 ${tokens.radius.lg} ${tokens.radius.lg};

  &:only-child {
    margin: 0;
    border-top: none;
    border-radius: ${tokens.radius.lg};
  }
`;

/**
 * CardImage - Image container with rounded top corners
 */
export const CardImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  border-radius: ${tokens.radius.lg} ${tokens.radius.lg} 0 0;
  object-fit: cover;
`;

export default Card;
