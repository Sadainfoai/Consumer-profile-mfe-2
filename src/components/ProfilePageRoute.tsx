/**
 * Profile Page Route
 * Main page for displaying user profile information
 */

import React from 'react';
import styled from 'styled-components';
import { useProfile, useProfileError } from '@/hooks/useProfile';
import { config, logger } from '@/env';

const PageContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: inherit;
`;

const Header = styled.header`
  margin-bottom: 30px;

  h1 {
    font-size: 28px;
    margin: 0 0 10px 0;
    color: #333;
  }

  p {
    font-size: 14px;
    color: #666;
    margin: 0;
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
  color: #666;
`;

const ErrorContainer = styled.div`
  background-color: #fee;
  border: 1px solid #fcc;
  border-radius: 4px;
  padding: 15px;
  margin-bottom: 20px;
  color: #c00;

  h3 {
    margin: 0 0 10px 0;
    font-size: 16px;
  }

  p {
    margin: 0;
    font-size: 14px;
  }

  button {
    margin-top: 10px;
    padding: 8px 16px;
    background-color: #c00;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;

    &:hover {
      background-color: #a00;
    }

    &:focus-visible {
      outline: 2px solid #0066cc;
      outline-offset: 2px;
    }
  }
`;

const ProfileContent = styled.div`
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;

  section {
    margin-bottom: 25px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  h2 {
    font-size: 18px;
    margin: 0 0 15px 0;
    color: #333;
    border-bottom: 2px solid #e0e0e0;
    padding-bottom: 10px;
  }

  .field {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid #eee;

    &:last-child {
      border-bottom: none;
    }

    label {
      font-weight: 500;
      color: #555;
      flex: 0 0 30%;
      font-size: 14px;
    }

    span {
      flex: 1;
      text-align: right;
      color: #333;
      word-break: break-word;
    }
  }

  @media (max-width: 768px) {
    padding: 15px;

    h2 {
      font-size: 16px;
    }

    .field {
      flex-direction: column;
      align-items: flex-start;

      label {
        margin-bottom: 5px;
        flex: 1;
      }

      span {
        text-align: left;
        width: 100%;
      }
    }
  }
`;

const SkeletonLoader = styled.div`
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  height: 20px;
  border-radius: 4px;
  margin-bottom: 10px;

  @keyframes loading {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }
`;

/**
 * ProfilePageRoute Component
 * Displays profile information with loading and error states
 */
export const ProfilePageRoute: React.FC = () => {
  logger.debug('ProfilePageRoute mounted');

  const { profile, isLoading, error, refetch } = useProfile();
  const { clearError, hasError } = useProfileError();

  if (isLoading && !profile) {
    return (
      <PageContainer>
        <Header>
          <h1>Loading Profile</h1>
          <p>Please wait while we fetch your profile information...</p>
        </Header>
        <ProfileContent>
          <SkeletonLoader />
          <SkeletonLoader style={{ width: '80%' }} />
          <SkeletonLoader style={{ width: '60%' }} />
        </ProfileContent>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Header>
        <h1>My Profile</h1>
        <p>Manage your personal and financial information</p>
      </Header>

      {hasError && error && (
        <ErrorContainer>
          <h3>Unable to Load Profile</h3>
          <p>{error}</p>
          <button onClick={() => { clearError(); refetch(); }}>
            Try Again
          </button>
        </ErrorContainer>
      )}

      {profile && !isLoading && (
        <ProfileContent>
          <section>
            <h2>Personal Information</h2>
            <div className="field">
              <label>Full Name</label>
              <span>{profile.fullName}</span>
            </div>
            <div className="field">
              <label>Email</label>
              <span>{profile.email}</span>
            </div>
            <div className="field">
              <label>Mobile</label>
              <span>{profile.mobile}</span>
            </div>
            <div className="field">
              <label>Date of Birth</label>
              <span>{profile.dateOfBirth}</span>
            </div>
          </section>

          <section>
            <h2>Identity</h2>
            <div className="field">
              <label>PAN / ID</label>
              <span>{profile.panOrId}</span>
            </div>
          </section>

          <section>
            <h2>Address</h2>
            <div className="field">
              <label>City</label>
              <span>{profile.address.city}</span>
            </div>
            <div className="field">
              <label>State</label>
              <span>{profile.address.state}</span>
            </div>
            <div className="field">
              <label>Pin Code</label>
              <span>{profile.address.pinCode}</span>
            </div>
          </section>

          {profile.createdAt && (
            <section>
              <h2>Account Info</h2>
              <div className="field">
                <label>Created</label>
                <span>{new Date(profile.createdAt).toLocaleDateString()}</span>
              </div>
              {profile.lastUpdated && (
                <div className="field">
                  <label>Last Updated</label>
                  <span>{new Date(profile.lastUpdated).toLocaleDateString()}</span>
                </div>
              )}
            </section>
          )}
        </ProfileContent>
      )}

      {!profile && !isLoading && !hasError && (
        <ErrorContainer>
          <p>No profile data available.</p>
          <button onClick={() => refetch()}>Load Profile</button>
        </ErrorContainer>
      )}
    </PageContainer>
  );
};

export default ProfilePageRoute;
