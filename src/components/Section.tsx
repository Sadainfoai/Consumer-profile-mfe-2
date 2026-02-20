/**
 * Section Component
 * 
 * Semantic container for page sections with consistent styling.
 * Includes title, content, and footer areas with standard spacing.
 * 
 * Usage:
 * <Section>
 *   <SectionTitle>Section Title</SectionTitle>
 *   <SectionContent>
 *     Section content goes here
 *   </SectionContent>
 * </Section>
 * 
 * <Section variant="light">
 *   Content with light background
 * </Section>
 */

import styled, { css } from 'styled-components';
import { tokens } from '@/styles/tokens';

type SectionVariant = 'default' | 'light' | 'dark' | 'primary';

interface SectionProps {
  variant?: SectionVariant;
  padded?: boolean;
  fullWidth?: boolean;
}

/**
 * Variant styles for section background
 */
const variantStyles = {
  default: css`
    background-color: ${tokens.colors.bgSecondary};
  `,
  light: css`
    background-color: ${tokens.colors.bgSecondary};
  `,
  dark: css`
    background-color: ${tokens.colors.bgInverse};
    color: ${tokens.colors.textInverse};
  `,
  primary: css`
    background-color: ${tokens.colors.primary};
    color: ${tokens.colors.textInverse};
  `,
};

/**
 * Section - Main container
 */
export const Section = styled.section<SectionProps>`
  width: ${(props) => (props.fullWidth ? '100%' : 'auto')};
  border-radius: ${tokens.components.section.borderRadius};
  padding: ${(props) =>
    props.padded ? tokens.components.section.padding : tokens.spacing.lg};
  margin-bottom: ${tokens.components.section.marginBottom};

  /* Variant styles */
  ${(props) => variantStyles[props.variant || 'default']}

  /* Last section has no margin */
  &:last-child {
    margin-bottom: 0;
  }

  /* Responsive padding */
  @media (max-width: 639px) {
    padding: ${tokens.spacing.md};
  }
`;

/**
 * SectionTitle - Title/heading for section
 */
export const SectionTitle = styled.h2`
  font-size: ${tokens.components.sectionTitle.fontSize};
  font-weight: ${tokens.components.sectionTitle.fontWeight};
  color: ${tokens.components.sectionTitle.color};
  margin-bottom: ${tokens.components.sectionTitle.marginBottom};
  margin-top: 0;
  display: flex;
  align-items: center;
  gap: ${tokens.spacing.md};

  /* Icon support */
  svg {
    flex-shrink: 0;
    width: 1.25em;
    height: 1.25em;
  }

  /* Dark variant */
  ${(props) =>
    props.color === 'inverse' &&
    css`
      color: ${tokens.colors.textInverse};
    `}
`;

/**
 * SectionSubtitle - Optional subtitle
 */
export const SectionSubtitle = styled.p`
  font-size: ${tokens.typography.fontSize.label};
  color: ${tokens.colors.textSecondary};
  margin: -${tokens.spacing.md} 0 ${tokens.spacing.lg} 0;
  font-weight: ${tokens.typography.fontWeight.normal};
`;

/**
 * SectionContent - Main content area
 */
export const SectionContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${tokens.spacing.md};

  & > *:last-child {
    margin-bottom: 0;
  }
`;

/**
 * SectionFooter - Optional footer area
 */
export const SectionFooter = styled.div`
  display: flex;
  flex-direction: row;
  gap: ${tokens.spacing.md};
  justify-content: flex-end;
  align-items: center;
  padding-top: ${tokens.spacing.md};
  border-top: 1px solid ${tokens.colors.borderSecondary};
  margin-top: ${tokens.spacing.lg};

  /* Responsive: Stack on mobile */
  @media (max-width: 639px) {
    flex-direction: column;
    align-items: stretch;

    button {
      width: 100%;
    }
  }
`;

/**
 * SectionDivider - Visual separator between sections
 */
export const SectionDivider = styled.hr`
  border: none;
  height: 1px;
  background-color: ${tokens.colors.borderSecondary};
  margin: ${tokens.spacing.lg} 0;
  width: 100%;
`;

/**
 * SectionGrid - Grid layout for section items
 */
interface SectionGridProps {
  columns?: number;
}

export const SectionGrid = styled.div<SectionGridProps>`
  display: grid;
  grid-template-columns: repeat(${(props) => props.columns || 1}, 1fr);
  gap: ${tokens.spacing.lg};
  width: 100%;

  /* Responsive: 2 columns on tablet */
  @media (min-width: 640px) {
    grid-template-columns: repeat(
      ${(props) => Math.min(props.columns || 1, 2)},
      1fr
    );
  }

  /* Responsive: Full columns on desktop */
  @media (min-width: 1024px) {
    grid-template-columns: repeat(${(props) => props.columns || 1}, 1fr);
  }
`;

export default Section;
