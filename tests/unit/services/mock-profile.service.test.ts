/**
 * Unit tests for mock profile service
 * Tests data fetching, error injection, and response handling
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
  fetchProfile,
  updateProfile,
  setProfileServiceError,
  getProfileServiceError,
} from '@/services/mock-profile.service';

describe('Mock Profile Service', () => {
  beforeEach(() => {
    setProfileServiceError(null);
  });

  describe('fetchProfile', () => {
    it('should return mock profile successfully', async () => {
      const response = await fetchProfile();

      expect(response.success).toBe(true);
      expect(response.data).toBeDefined();
      expect(response.data?.id).toBe('prof-001');
      expect(response.data?.fullName).toBe('Rajesh Kumar');
      expect(response.error).toBeUndefined();
    });

    it('should return error when service error is set', async () => {
      const errorMsg = 'Service unavailable';
      setProfileServiceError(errorMsg);

      const response = await fetchProfile();

      expect(response.success).toBe(false);
      expect(response.data).toBeUndefined();
      expect(response.error?.message).toBe(errorMsg);
      expect(response.error?.code).toBe('PROFILE_FETCH_ERROR');
    });

    it('should include all required profile fields', async () => {
      const response = await fetchProfile();

      expect(response.data).toHaveProperty('id');
      expect(response.data).toHaveProperty('fullName');
      expect(response.data).toHaveProperty('email');
      expect(response.data).toHaveProperty('mobile');
      expect(response.data).toHaveProperty('dateOfBirth');
      expect(response.data).toHaveProperty('panOrId');
      expect(response.data).toHaveProperty('address');
      expect(response.data?.address).toHaveProperty('city');
      expect(response.data?.address).toHaveProperty('state');
      expect(response.data?.address).toHaveProperty('pinCode');
    });

    it('should include timestamps', async () => {
      const response = await fetchProfile();

      expect(response.data?.createdAt).toBeDefined();
      expect(response.data?.lastUpdated).toBeDefined();
    });
  });

  describe('updateProfile', () => {
    it('should update profile with partial data', async () => {
      const partialProfile = {
        fullName: 'Updated Name',
      };

      const response = await updateProfile(partialProfile);

      expect(response.success).toBe(true);
      expect(response.data?.fullName).toBe('Updated Name');
      expect(response.data?.id).toBe('prof-001'); // Original id preserved
    });

    it('should update lastUpdated timestamp', async () => {
      const response = await updateProfile({});

      expect(response.data?.lastUpdated).toBeDefined();
      const lastUpdated = new Date(response.data?.lastUpdated || '');
      const now = new Date();
      const timeDiff = now.getTime() - lastUpdated.getTime();

      // Should be updated within last 5 seconds
      expect(timeDiff).toBeLessThan(5000);
    });

    it('should handle update errors', async () => {
      const errorMsg = 'Update failed';
      setProfileServiceError(errorMsg);

      const response = await updateProfile({ fullName: 'New Name' });

      expect(response.success).toBe(false);
      expect(response.error?.message).toBe(errorMsg);
      expect(response.error?.code).toBe('PROFILE_UPDATE_ERROR');
    });

    it('should preserve original data when updating partial fields', async () => {
      const originalResponse = await fetchProfile();
      const originalEmail = originalResponse.data?.email;

      const updatedResponse = await updateProfile({
        fullName: 'New Name',
      });

      expect(updatedResponse.data?.email).toBe(originalEmail);
    });
  });

  describe('Error Injection', () => {
    it('should set and get service errors', () => {
      const error = 'Test error';
      setProfileServiceError(error);

      expect(getProfileServiceError()).toBe(error);
    });

    it('should clear service errors', () => {
      setProfileServiceError('Error');
      setProfileServiceError(null);

      expect(getProfileServiceError()).toBeNull();
    });

    it('should apply errors to both fetch and update operations', async () => {
      const error = 'All operations failed';
      setProfileServiceError(error);

      const fetchResponse = await fetchProfile();
      const updateResponse = await updateProfile({ fullName: 'Test' });

      expect(fetchResponse.success).toBe(false);
      expect(updateResponse.success).toBe(false);
      expect(fetchResponse.error?.message).toBe(error);
      expect(updateResponse.error?.message).toBe(error);
    });
  });
});
