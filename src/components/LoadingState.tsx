/**
 * LoadingState Component
 * 
 * Displays a loading skeleton with smooth shimmer animation
 * using design system tokens and styling.
 * 
 * Usage:
 * <LoadingState title="Loading Profile" count={5} />
 * <LoadingState variant="card" />
 */

import React from 'react';
import styled, { keyframes } from 'styled-components';
import { tokens } from '@/styles/tokens';
import Card from './Card';
import Container from './Container';
import { Stack } from './Spacer';

type LoadingVariant = 'default' | 'card' | 'inline';

interface LoadingStateProps {
  title?: string;
  subtitle?: string;
  count?: number;
  variant?: LoadingVariant;
  fullHeight?: boolean;
}

/**
 * Shimmer animation for skeleton
 */
const shimmer = keyframes`
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
`;

/**
 * Skeleton line component
 */
const SkeletonLine = styled.div<{ width?: string; height?: string }>`
  background: linear-gradient(
    90deg,
    ${tokens.colors.bgTertiary} 25%,
    ${tokens.colors.bgSecondary} 50%,
    ${tokens.colors.bgTertiary} 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.5s infinite;
  height: ${(props) => props.height || '1rem'};
  width: ${(props) => props.width || '100%'};
  border-radius: ${tokens.radius.sm};
  flex-shrink: 0;
`;

/**
 * Skeleton paragraph (multiple lines)
 */
const SkeletonParagraph = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${tokens.spacing.sm};

  ${SkeletonLine}:last-child {
    width: 70%;
  }
`;

/**
 * Loading header with title and subtitle
 */
const LoadingHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${tokens.spacing.md};
  margin-bottom: ${tokens.spacing.xl};
`;

/**
 * Loading container with centered content
 */
const LoadingContainer = styled.div<{ fullHeight?: boolean }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: ${(props) => (props.fullHeight ? '100vh' : '300px')};
  padding: ${tokens.spacing.xl};
  width: 100%;
`;

/**
 * Loading card variant
 */
const LoadingCard = styled(Card)`
  width: 100%;
  max-width: 500px;
`;

/**
 * Profile section skeleton
 */
const SectionSkeleton = styled.div`
  margin-bottom: ${tokens.spacing.xl};

  &:last-child {
    margin-bottom: 0;
  }

  ${SkeletonLine}:first-child {
    height: 1.5rem;
    margin-bottom: ${tokens.spacing.md};
    width: 40%;
  }
`;

/**
 * Field skeleton (label + value)
 */
const FieldSkeleton = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${tokens.spacing.xs};
  padding: ${tokens.spacing.md} 0;
  border-bottom: 1px solid ${tokens.colors.borderSecondary};

  &:last-child {
    border-bottom: none;
  }
`;

/**
 * ProfilePage loading skeleton
 */
const ProfileLoadingSkeleton = styled.div`
  width: 100%;
`;

/**
 * LoadingState Component - Default variant
 */
const DefaultLoadingContent = ({ title, subtitle, count = 3 }: LoadingStateProps) => (
  <Stack gap="lg" align="center">
    {title && (
      <LoadingHeader>
        <SkeletonLine height="2rem" width="60%" />
        {subtitle && <SkeletonLine height="1rem" width="80%" />}
      </LoadingHeader>
    )}
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonParagraph key={i}>
        <SkeletonLine height="1rem" />
        <SkeletonLine height="1rem" />
        <SkeletonLine height="1rem" width="80%" />
      </SkeletonParagraph>
    ))}
  </Stack>
);

/**
 * Profile page loading skeleton variant
 */
const ProfileLoadingContent = () => (
  <ProfileLoadingSkeleton>
    {/* Header */}
    <SkeletonLine height="2.5rem" width="40%" style={{ marginBottom: tokens.spacing.lg }} />
    <SkeletonLine height="1rem" width="60%" style={{ marginBottom: tokens.spacing.xl }} />

    {/* Personal Information Section */}
    <SectionSkeleton>
      <SkeletonLine height="1.5rem" width="35%" />
      {Array.from({ length: 4 }).map((_, i) => (
        <FieldSkeleton key={i}>
          <SkeletonLine height="0.875rem" width="30%" />
          <SkeletonLine height="1rem" width="60%" />
        </FieldSkeleton>
      ))}
    </SectionSkeleton>

    {/* Identity Section */}
    <SectionSkeleton>
      <SkeletonLine height="1.5rem" width="25%" />
      <FieldSkeleton>
        <SkeletonLine height="0.875rem" width="25%" />
        <SkeletonLine height="1rem" width="50%" />
      </FieldSkeleton>
    </SectionSkeleton>

    {/* Address Section */}
    <SectionSkeleton>
      <SkeletonLine height="1.5rem" width="20%" />
      {Array.from({ length: 3 }).map((_, i) => (
        <FieldSkeleton key={i}>
          <SkeletonLine height="0.875rem" width="25%" />
          <SkeletonLine height="1rem" width="70%" />
        </FieldSkeleton>
      ))}
    </SectionSkeleton>
  </ProfileLoadingSkeleton>
);

/**
 * LoadingState component
 */
export const LoadingState = React.forwardRef<HTMLDivElement, LoadingStateProps>(
  (
    {
      title,
      subtitle,
      count = 3,
      variant = 'default',
      fullHeight = false,
    },
    ref
  ) => {
    if (variant === 'card') {
      return (
        <LoadingContainer fullHeight={fullHeight} ref={ref}>
          <LoadingCard padding="lg">
            <DefaultLoadingContent title={title} subtitle={subtitle} count={count} />
          </LoadingCard>
        </LoadingContainer>
      );
    }

    if (variant === 'inline') {
      return (
        <div ref={ref}>
          <DefaultLoadingContent title={title} subtitle={subtitle} count={count} />
        </div>
      );
    }

    // default variant
    return (
      <LoadingContainer fullHeight={fullHeight} ref={ref}>
        <Container size="lg">
          <DefaultLoadingContent title={title} subtitle={subtitle} count={count} />
        </Container>
      </LoadingContainer>
    );
  }
);

LoadingState.displayName = 'LoadingState';

/**
 * Profile-specific loading skeleton
 */
export const ProfileLoadingState = React.forwardRef<HTMLDivElement, Omit<LoadingStateProps, 'variant' | 'count'>>(
  ({ title = 'Loading Profile', subtitle = 'Please wait while we fetch your profile information...', fullHeight = false }, ref) => (
    <Container
      padded
      ref={ref}
      className="ProfileLoadingSkeleton Loading Skeleton"
      role="status"
      aria-live="polite"
      aria-label="Loading profile"
    >
      {title && <SkeletonLine height="2.5rem" width="40%" style={{ marginBottom: tokens.spacing.sm }} />}
      {subtitle && <SkeletonLine height="1rem" width="60%" style={{ marginBottom: tokens.spacing.xl }} />}
      <ProfileLoadingContent />
    </Container>
  )
);

ProfileLoadingState.displayName = 'ProfileLoadingState';

export default LoadingState;
