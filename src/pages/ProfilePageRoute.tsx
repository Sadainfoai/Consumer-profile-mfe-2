/**
 * Profile Page Route
 * Main page for displaying user profile information using design system
 */

import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useProfile, useProfileError } from '../hooks/useProfile';
import { logger } from '../env';
import { maskValue, getMaskedLabel, DEFAULT_MASKING_RULES } from '../utils/masking';
import { tokens } from '@/styles/tokens';
import { setProfileServiceError } from '@/services/mock-profile.service';
import Container from '../components/Container';
import Card from '../components/Card';
import { H1, H2, Body, BodySecondary, Caption } from '../components/Typography';
import Button from '../components/Button';
import ProfileField from '../components/ProfileField';
import { Section, SectionTitle, SectionContent, SectionFooter } from '../components/Section';
import { Stack } from '../components/Spacer';
import { ProfileLoadingState } from '../components/LoadingState';

/**
 * Page wrapper with max-width constraint
 */
const PageWrapper = styled.main`
  width: 100%;
  padding: ${tokens.spacing.lg};

  @media (min-width: 1024px) {
    padding: ${tokens.spacing.xl};
  }
`;

/**
 * Page header section
 */
const PageHeader = styled.header`
  margin-bottom: ${tokens.spacing.xxxl};
  text-align: center;

  @media (max-width: 639px) {
    text-align: left;
    margin-bottom: ${tokens.spacing.xl};
  }

  h1 {
    margin-bottom: ${tokens.spacing.sm};
  }

  p {
    color: ${tokens.colors.textSecondary};
  }
`;

/**
 * Error alert card
 */
const ErrorAlert = styled(Card)`
  background-color: ${tokens.colors.errorLighter};
  border-color: ${tokens.colors.error};
  margin-bottom: ${tokens.spacing.xl};

  h3 {
    color: ${tokens.colors.error};
    margin: 0 0 ${tokens.spacing.md} 0;
  }

  p {
    color: ${tokens.colors.textSecondary};
    margin: 0 0 ${tokens.spacing.lg} 0;
  }
`;

/**
 * Profile content wrapper
 */
const ProfileCard = styled(Card)`
  background-color: ${tokens.colors.bgPrimary};
  margin-bottom: ${tokens.spacing.xl};

  &:last-of-type {
    margin-bottom: 0;
  }
`;

/**
 * Profile sections grid
 */
const SectionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${tokens.spacing.xl};
`;

/**
 * Empty state card
 */
const EmptyStateCard = styled(Card)`
  text-align: center;
  padding: ${tokens.spacing.xxxl} ${tokens.spacing.xl};

  p {
    color: ${tokens.colors.textSecondary};
    margin-bottom: ${tokens.spacing.lg};
  }
`;

/**
 * ProfilePageRoute Component
 * Displays profile information with loading and error states
 */
function ProfilePageRoute(): React.ReactElement {
  logger.debug('ProfilePageRoute mounted');

  const { profile, isLoading, error, refetch } = useProfile(false);
  const { clearError, hasError } = useProfileError();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mockError = params.get('mockError');

    setProfileServiceError(mockError ? 'Service unavailable' : null);
    refetch();
  }, [refetch]);

  if (isLoading && !profile) {
    return (
      <PageWrapper>
        <ProfileLoadingState />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Container size="lg">
        <PageHeader>
          <H1>My Profile</H1>
          <BodySecondary>Manage your personal and financial information</BodySecondary>
        </PageHeader>

        {hasError && error && (
          <ErrorAlert padding="lg" role="alert" aria-live="polite">
            <h3>Unable to Load Profile</h3>
            <Body>{error}</Body>
            <Stack gap="md" fullWidth>
              <Button
                variant="danger"
                onClick={() => {
                  clearError();
                  setProfileServiceError(null);
                  refetch();
                }}
                aria-label="Retry loading profile"
              >
                Try Again
              </Button>
            </Stack>
          </ErrorAlert>
        )}

        {profile && !isLoading && (
          <SectionsWrapper>
            {/* Personal Information */}
            <ProfileCard>
              <Section variant="default" padded>
                <SectionTitle>Personal Information</SectionTitle>
                <SectionContent>
                  <ProfileField label="Full Name" value={profile.fullName} />
                  <ProfileField label="Email" value={profile.email} copyable />
                  <ProfileField
                    label="Mobile"
                    value={maskValue(profile.mobile, DEFAULT_MASKING_RULES.mobile)}
                    masked
                    maskedLabel={getMaskedLabel('mobile', profile.mobile)}
                  />
                  <ProfileField label="Date of Birth" value={profile.dateOfBirth} />
                </SectionContent>
              </Section>
            </ProfileCard>

            {/* Identity */}
            <ProfileCard>
              <Section variant="default" padded>
                <SectionTitle>Identity</SectionTitle>
                <SectionContent>
                  <ProfileField
                    label="PAN / ID"
                    value={maskValue(profile.panOrId, DEFAULT_MASKING_RULES.panOrId)}
                    masked
                    maskedLabel={getMaskedLabel('panOrId', profile.panOrId)}
                  />
                </SectionContent>
              </Section>
            </ProfileCard>

            {/* Address */}
            <ProfileCard>
              <Section variant="default" padded>
                <SectionTitle>Address</SectionTitle>
                <SectionContent>
                  <ProfileField label="City" value={profile.address.city} />
                  <ProfileField label="State" value={profile.address.state} />
                  <ProfileField label="Pin Code" value={profile.address.pinCode} />
                </SectionContent>
              </Section>
            </ProfileCard>

            {/* Account Info */}
            {profile.createdAt && (
              <ProfileCard>
                <Section variant="default" padded>
                  <SectionTitle>Account Info</SectionTitle>
                  <SectionContent>
                    <ProfileField
                      label="Created"
                      value={new Date(profile.createdAt).toLocaleDateString()}
                    />
                    {profile.lastUpdated && (
                      <ProfileField
                        label="Last Updated"
                        value={new Date(profile.lastUpdated).toLocaleDateString()}
                      />
                    )}
                  </SectionContent>
                </Section>
              </ProfileCard>
            )}
          </SectionsWrapper>
        )}

        {!profile && !isLoading && !hasError && (
          <EmptyStateCard padding="lg">
            <Body>No profile data available.</Body>
            <Button variant="primary" onClick={() => refetch()} aria-label="Load profile">
              Load Profile
            </Button>
          </EmptyStateCard>
        )}
      </Container>
    </PageWrapper>
  );
}

export default ProfilePageRoute;
