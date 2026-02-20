/**
 * Grid Component
 * 
 * Responsive CSS Grid layout with automatic column wrapping.
 * Provides responsive gap and column count adjustments.
 * 
 * Usage:
 * <Grid columns={2} gap="md">
 *   <Card>Item 1</Card>
 *   <Card>Item 2</Card>
 * </Grid>
 * 
 * <Grid responsive columns={3}>
 *   // Auto-adjusts on mobile
 * </Grid>
 */

import styled, { css } from 'styled-components';
import { tokens } from '@/styles/tokens';

interface GridProps {
  columns?: number;
  gap?: keyof typeof tokens.spacing;
  responsive?: boolean;
  minColumnWidth?: string;
  autoFlow?: 'row' | 'column' | 'dense';
}

/**
 * Grid component with responsive column layout
 */
export const Grid = styled.div.attrs({ className: 'grid' })<GridProps>`
  display: grid;
  gap: ${(props) =>
    props.gap ? tokens.spacing[props.gap] : tokens.spacing.lg};
  grid-template-columns: repeat(
    ${(props) => props.columns || 1},
    minmax(${(props) => props.minColumnWidth || '0'}, 1fr)
  );
  auto-flow: ${(props) => props.autoFlow || 'row'};
  width: 100%;

  /* Responsive: Mobile - 1 column */
  ${(props) =>
    props.responsive &&
    css`
      @media (max-width: 639px) {
        grid-template-columns: 1fr;
      }

      /* Tablet Small (640px) - 2 columns */
      @media (min-width: 640px) {
        grid-template-columns: repeat(2, 1fr);
      }

      /* Tablet Large (1024px) - 3 columns */
      @media (min-width: 1024px) {
        grid-template-columns: repeat(${(props) => props.columns || 3}, 1fr);
      }

      /* Laptop (1920px) - 4 columns */
      @media (min-width: 1920px) {
        grid-template-columns: repeat(
          ${(props) => props.columns || 4},
          minmax(${(props) => props.minColumnWidth || '0'}, 1fr)
        );
      }
    `}
`;

/**
 * Grid item with optional span
 */
interface GridItemProps {
  span?: number;
  rowSpan?: number;
}

export const GridItem = styled.div<GridItemProps>`
  grid-column: span ${(props) => props.span || 1};
  grid-row: span ${(props) => props.rowSpan || 1};
  width: 100%;
`;

/**
 * Auto-layout grid (masonry-like) - columns wrap automatically
 */
export const GridAuto = styled.div.attrs({ className: 'grid' })<{ gap?: keyof typeof tokens.spacing; minItemWidth?: string }>`
  display: grid;
  gap: ${(props) =>
    props.gap ? tokens.spacing[props.gap] : tokens.spacing.lg};
  grid-template-columns: repeat(
    auto-fit,
    minmax(${(props) => props.minItemWidth || '250px'}, 1fr)
  );
  width: 100%;
`;

export default Grid;
