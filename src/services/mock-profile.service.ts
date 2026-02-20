/**
 * Mock Profile Service
 * Simulates profile API calls with configurable success/error scenarios
 */

import { Profile, ProfileResponse } from '@/types/profile';
import { config, logger } from '@/env';

let mockServiceError: string | null = null;

export const setProfileServiceError = (error: string | null): void => {
  mockServiceError = error;
  if (error) {
    logger.warn(`Mock service error set: ${error}`);
  } else {
    logger.info('Mock service error cleared');
  }
};

export const getProfileServiceError = (): string | null => {
  return mockServiceError;
};

const MOCK_PROFILE: Profile = {
  id: 'prof-001',
  fullName: 'Rajesh Kumar',
  email: 'rajesh.kumar@example.com',
  mobile: '9876543210',
  dateOfBirth: '1990-05-15',
  panOrId: 'ABCDE1234F',
  address: {
    city: 'Bangalore',
    state: 'Karnataka',
    pinCode: '560001',
  },
  createdAt: '2023-01-10T10:30:00Z',
  lastUpdated: '2024-01-15T14:20:00Z',
};

/**
 * Fetches user profile
 * @returns Promise<ProfileResponse>
 */
export const fetchProfile = async (): Promise<ProfileResponse> => {
  logger.debug('Fetching profile from mock service');

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (mockServiceError) {
    logger.error(`Profile fetch failed: ${mockServiceError}`);
    return {
      success: false,
      error: {
        code: 'PROFILE_FETCH_ERROR',
        message: mockServiceError,
      },
    };
  }

  logger.info('Profile fetched successfully');
  return {
    success: true,
    data: MOCK_PROFILE,
  };
};

/**
 * Updates user profile (mock - no persistence)
 * @param profile - Partial profile update
 * @returns Promise<ProfileResponse>
 */
export const updateProfile = async (
  profile: Partial<Profile>
): Promise<ProfileResponse> => {
  logger.debug('Updating profile in mock service');

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (mockServiceError) {
    logger.error(`Profile update failed: ${mockServiceError}`);
    return {
      success: false,
      error: {
        code: 'PROFILE_UPDATE_ERROR',
        message: mockServiceError,
      },
    };
  }

  const updated = {
    ...MOCK_PROFILE,
    ...profile,
    lastUpdated: new Date().toISOString(),
  };

  logger.info('Profile updated successfully');
  return {
    success: true,
    data: updated,
  };
};
