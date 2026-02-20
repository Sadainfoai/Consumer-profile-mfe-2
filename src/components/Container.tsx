/**
 * Container Component
 * 
 * Responsive container with max-width and centered padding.
 * Constrains content to readable line length and centers horizontally.
 * 
 * Usage:
 * <Container>
 *   <h1>Page content</h1>
 * </Container>
 * 
 * <Container size="lg" padded>
 *   Wider container with padding
 * </Container>
 */

import styled, { css } from 'styled-components';
import { tokens } from '@/styles/tokens';

type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'fluid';

interface ContainerProps {
  size?: ContainerSize;
  padded?: boolean;
}

/**
 * Size configurations for different container widths
 */
const sizeStyles = {
  sm: css`
    max-width: 640px;
  `,
  md: css`
    max-width: 960px;
  `,
  lg: css`
    max-width: 1200px;
  `,
  xl: css`
    max-width: 1400px;
  `,
  fluid: css`
    max-width: 100%;
  `,
};

/**
 * Container component
 */
export const Container = styled.div.attrs({ className: 'container' })<ContainerProps>`
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: ${tokens.spacing.md};
  padding-right: ${tokens.spacing.md};

  /* Mobile (375px) - default padding */
  /* Tablet Small (640px) */
  @media (min-width: 640px) {
    padding-left: ${tokens.spacing.lg};
    padding-right: ${tokens.spacing.lg};
  }

  /* Tablet Large (1024px) */
  @media (min-width: 1024px) {
    padding-left: ${tokens.spacing.xl};
    padding-right: ${tokens.spacing.xl};
  }

  /* Laptop (1920px) */
  @media (min-width: 1920px) {
    padding-left: ${tokens.spacing.xxl};
    padding-right: ${tokens.spacing.xxl};
  }

  /* Size */
  ${(props) => sizeStyles[props.size || 'lg']}

  /* Padded variant - adds top/bottom padding */
  ${(props) =>
    props.padded &&
    css`
      padding-top: ${tokens.spacing.lg};
      padding-bottom: ${tokens.spacing.lg};

      @media (min-width: 1024px) {
        padding-top: ${tokens.spacing.xl};
        padding-bottom: ${tokens.spacing.xl};
      }
    `}
`;

export default Container;
