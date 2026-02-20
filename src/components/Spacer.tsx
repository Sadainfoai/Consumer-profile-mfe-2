/**
 * Spacer Component
 * 
 * Flexible spacing utility component for consistent vertical and horizontal gaps.
 * Replaces margin utilities with semantic spacing scale.
 * 
 * Usage:
 * <div>Content</div>
 * <Spacer size="lg" />
 * <div>More content</div>
 * 
 * <Spacer size="md" axis="horizontal" />
 */

import styled, { css } from 'styled-components';
import { tokens } from '@/styles/tokens';

type SpacerSize = keyof typeof tokens.spacing;
type SpacerAxis = 'vertical' | 'horizontal';

interface SpacerProps {
  size?: SpacerSize;
  axis?: SpacerAxis;
  responsive?: boolean;
}

/**
 * Spacer component for vertical and horizontal spacing
 */
export const Spacer = styled.div<SpacerProps>`
  ${(props) => {
    const size = tokens.spacing[props.size || 'md'];

    if (props.axis === 'horizontal') {
      return css`
        display: inline-block;
        width: ${size};
        height: 1px;
      `;
    } else {
      return css`
        display: block;
        height: ${size};
        width: 100%;
      `;
    }
  }}

  /* Responsive: Reduce spacing on mobile */
  ${(props) =>
    props.responsive &&
    css`
      @media (max-width: 639px) {
        height: ${(props) => tokens.spacing.sm};
      }
    `}

  /* Prevent collapse with content */
  flex-shrink: 0;
`;

/**
 * Stack component - flexbox column with consistent gap
 */
interface StackProps {
  gap?: SpacerSize;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
  fullWidth?: boolean;
}

export const Stack = styled.div<StackProps>`
  display: flex;
  flex-direction: column;
  gap: ${(props) =>
    props.gap ? tokens.spacing[props.gap] : tokens.spacing.md};
  align-items: ${(props) => {
    switch (props.align) {
      case 'start':
        return 'flex-start';
      case 'center':
        return 'center';
      case 'end':
        return 'flex-end';
      case 'stretch':
        return 'stretch';
      default:
        return 'auto';
    }
  }};
  justify-content: ${(props) => {
    switch (props.justify) {
      case 'start':
        return 'flex-start';
      case 'center':
        return 'center';
      case 'end':
        return 'flex-end';
      case 'between':
        return 'space-between';
      case 'around':
        return 'space-around';
      default:
        return 'auto';
    }
  }};
  width: ${(props) => (props.fullWidth ? '100%' : 'auto')};
`;

/**
 * HStack component - flexbox row with consistent gap
 */
interface HStackProps {
  gap?: SpacerSize;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
  fullWidth?: boolean;
}

export const HStack = styled.div<HStackProps>`
  display: flex;
  flex-direction: row;
  gap: ${(props) =>
    props.gap ? tokens.spacing[props.gap] : tokens.spacing.md};
  align-items: ${(props) => {
    switch (props.align) {
      case 'start':
        return 'flex-start';
      case 'center':
        return 'center';
      case 'end':
        return 'flex-end';
      case 'stretch':
        return 'stretch';
      default:
        return 'auto';
    }
  }};
  justify-content: ${(props) => {
    switch (props.justify) {
      case 'start':
        return 'flex-start';
      case 'center':
        return 'center';
      case 'end':
        return 'flex-end';
      case 'between':
        return 'space-between';
      case 'around':
        return 'space-around';
      default:
        return 'auto';
    }
  }};
  width: ${(props) => (props.fullWidth ? '100%' : 'auto')};
`;

export default Spacer;
