/**
 * Typography Component
 * 
 * Provides semantic heading (H1-H6) and text components using design tokens.
 * Automatically scales responsively based on breakpoints.
 * 
 * Usage:
 * <H1>Page Title</H1>
 * <Body>Regular paragraph text</Body>
 * <Label htmlFor="input">Input Label</Label>
 * <Caption>Small caption text</Caption>
 */

import styled from 'styled-components';
import { tokens } from '@/styles/tokens';

/**
 * Base text component with common properties
 */
const BaseText = styled.span`
  font-family: ${tokens.typography.fontFamily.base};
  color: inherit;
  margin: 0;
`;

/**
 * H1 - Page title, largest heading
 */
export const H1 = styled(BaseText).attrs({ as: 'h1' })`
  font-size: ${tokens.typography.fontSize.h1};
  font-weight: ${tokens.typography.fontWeight.bold};
  line-height: ${tokens.typography.lineHeight.tight};
  color: ${tokens.colors.textPrimary};
  margin-bottom: ${tokens.spacing.md};

  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * H2 - Section heading
 */
export const H2 = styled(BaseText).attrs({ as: 'h2' })`
  font-size: ${tokens.typography.fontSize.h2};
  font-weight: ${tokens.typography.fontWeight.bold};
  line-height: ${tokens.typography.lineHeight.tight};
  color: ${tokens.colors.textPrimary};
  margin-bottom: ${tokens.spacing.md};

  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * H3 - Subsection heading
 */
export const H3 = styled(BaseText).attrs({ as: 'h3' })`
  font-size: ${tokens.typography.fontSize.h3};
  font-weight: ${tokens.typography.fontWeight.bold};
  line-height: ${tokens.typography.lineHeight.tight};
  color: ${tokens.colors.textPrimary};
  margin-bottom: ${tokens.spacing.md};

  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * H4 - Minor heading
 */
export const H4 = styled(BaseText).attrs({ as: 'h4' })`
  font-size: ${tokens.typography.fontSize.h4};
  font-weight: ${tokens.typography.fontWeight.bold};
  line-height: ${tokens.typography.lineHeight.tight};
  color: ${tokens.colors.textPrimary};
  margin-bottom: ${tokens.spacing.md};

  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * H5 - Small heading
 */
export const H5 = styled(BaseText).attrs({ as: 'h5' })`
  font-size: ${tokens.typography.fontSize.h5};
  font-weight: ${tokens.typography.fontWeight.bold};
  line-height: ${tokens.typography.lineHeight.tight};
  color: ${tokens.colors.textPrimary};
  margin-bottom: ${tokens.spacing.md};

  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * H6 - Minimal heading
 */
export const H6 = styled(BaseText).attrs({ as: 'h6' })`
  font-size: ${tokens.typography.fontSize.label};
  font-weight: ${tokens.typography.fontWeight.bold};
  line-height: ${tokens.typography.lineHeight.tight};
  color: ${tokens.colors.textPrimary};
  margin-bottom: ${tokens.spacing.md};

  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * Body - Regular paragraph text
 */
export const Body = styled(BaseText).attrs({ as: 'p' })`
  font-size: ${tokens.typography.fontSize.body};
  font-weight: ${tokens.typography.fontWeight.normal};
  line-height: ${tokens.typography.lineHeight.normal};
  color: ${tokens.colors.textPrimary};
  margin-bottom: ${tokens.spacing.md};

  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * BodySecondary - Secondary paragraph text with reduced emphasis
 */
export const BodySecondary = styled(BaseText).attrs({ as: 'p' })`
  font-size: ${tokens.typography.fontSize.body};
  font-weight: ${tokens.typography.fontWeight.normal};
  line-height: ${tokens.typography.lineHeight.normal};
  color: ${tokens.colors.textSecondary};
  margin-bottom: ${tokens.spacing.md};

  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * Label - Form label text
 */
export const Label = styled(BaseText).attrs({ as: 'label' })`
  display: block;
  font-size: ${tokens.typography.fontSize.label};
  font-weight: ${tokens.typography.fontWeight.medium};
  line-height: ${tokens.typography.lineHeight.normal};
  color: ${tokens.colors.textPrimary};
  margin-bottom: ${tokens.spacing.sm};
  cursor: pointer;
`;

/**
 * Caption - Small caption text
 */
export const Caption = styled(BaseText).attrs({ as: 'small' })`
  font-size: ${tokens.typography.fontSize.caption};
  font-weight: ${tokens.typography.fontWeight.normal};
  line-height: ${tokens.typography.lineHeight.normal};
  color: ${tokens.colors.textTertiary};
  margin-bottom: ${tokens.spacing.sm};

  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * CaptionStrong - Strong caption text
 */
export const CaptionStrong = styled(BaseText).attrs({ as: 'small' })`
  font-size: ${tokens.typography.fontSize.caption};
  font-weight: ${tokens.typography.fontWeight.semibold};
  line-height: ${tokens.typography.lineHeight.normal};
  color: ${tokens.colors.textPrimary};
`;

/**
 * Muted - Muted/disabled text
 */
export const Muted = styled(BaseText)`
  font-size: ${tokens.typography.fontSize.body};
  font-weight: ${tokens.typography.fontWeight.normal};
  line-height: ${tokens.typography.lineHeight.normal};
  color: ${tokens.colors.textDisabled};
`;

/**
 * Strong - Emphasized text
 */
export const Strong = styled(BaseText).attrs({ as: 'strong' })`
  font-weight: ${tokens.typography.fontWeight.bold};
`;

/**
 * Code - Inline code snippet
 */
export const Code = styled(BaseText).attrs({ as: 'code' })`
  font-family: ${tokens.typography.fontFamily.mono};
  font-size: 0.875em;
  background-color: ${tokens.colors.bgTertiary};
  color: ${tokens.colors.error};
  padding: ${tokens.spacing.xs} ${tokens.spacing.sm};
  border-radius: ${tokens.radius.sm};
`;

/**
 * Prose - Multi-purpose text wrapper with spacing
 */
export const Prose = styled.div`
  & > *:last-child {
    margin-bottom: 0;
  }

  & p {
    margin-bottom: ${tokens.spacing.md};
    line-height: ${tokens.typography.lineHeight.normal};
  }

  & h1,
  & h2,
  & h3,
  & h4,
  & h5,
  & h6 {
    margin-top: ${tokens.spacing.lg};
    margin-bottom: ${tokens.spacing.md};
  }

  & h1:first-child,
  & h2:first-child,
  & h3:first-child,
  & h4:first-child,
  & h5:first-child,
  & h6:first-child {
    margin-top: 0;
  }

  & ul,
  & ol {
    margin-bottom: ${tokens.spacing.md};
    padding-left: ${tokens.spacing.lg};
  }

  & li {
    margin-bottom: ${tokens.spacing.sm};
  }

  & blockquote {
    border-left: 4px solid ${tokens.colors.borderPrimary};
    padding-left: ${tokens.spacing.md};
    margin: ${tokens.spacing.md} 0;
    color: ${tokens.colors.textSecondary};
    font-style: italic;
  }

  & pre {
    background-color: ${tokens.colors.bgTertiary};
    border-radius: ${tokens.radius.md};
    padding: ${tokens.spacing.md};
    overflow-x: auto;
    margin-bottom: ${tokens.spacing.md};
  }

  & code {
    font-family: ${tokens.typography.fontFamily.mono};
  }

  & a {
    color: ${tokens.colors.primary};
    transition: ${tokens.transitions.color};

    &:hover {
      color: ${tokens.colors.primaryDark};
    }
  }
`;
