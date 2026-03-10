/**
 * Custom hooks for profile management
 * Encapsulates profile data fetching and state management
 */

import { useCallback, useEffect, useRef } from 'react';
import { useAtom } from 'jotai';
import {
  profileAtom,
  isLoadingAtom,
  errorAtom,
} from '@/store/profile.store';
import { fetchProfile } from '@/services/mock-profile.service';
import { logger } from '@/env';

/**
 * Hook to fetch and manage profile data
 * @param shouldFetch - Whether to fetch on mount (default: true)
 * @returns { profile, isLoading, error, refetch, reset }
 */
export const useProfile = (shouldFetch: boolean = true) => {
  const [profile, setProfile] = useAtom(profileAtom);
  const [isLoading, setIsLoading] = useAtom(isLoadingAtom);
  const [error, setError] = useAtom(errorAtom);

  const suppressAutoFetchRef = useRef(false);

  const refetch = useCallback(async (): Promise<void> => {
    logger.debug('Refetching profile...');
    suppressAutoFetchRef.current = false;
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetchProfile();

      if (response.success && response.data) {
        setProfile(response.data);
        logger.info('Profile loaded successfully');
      } else {
        const errorMsg = response.error?.message || 'Failed to load profile';
        setError(errorMsg);
        logger.error(`Profile load failed: ${errorMsg}`);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMsg);
      logger.error(`Profile fetch exception: ${errorMsg}`);
    } finally {
      setIsLoading(false);
    }
  }, [setError, setIsLoading, setProfile]);

  const reset = async (): Promise<void> => {
    logger.debug('Resetting profile state');
    // Avoid immediately re-triggering the mount auto-fetch after clearing profile.
    suppressAutoFetchRef.current = true;
    setIsLoading(false);
    setProfile(null);
    setError(null);
  };

  useEffect(() => {
    if (suppressAutoFetchRef.current) {
      return;
    }

    if (shouldFetch && !profile && !isLoading) {
      logger.debug('useProfile: Triggering initial fetch on mount');
      refetch();
    }
  }, [isLoading, profile, refetch, shouldFetch]);

  return {
    profile,
    isLoading,
    error,
    refetch,
    reset,
  };
};

/**
 * Hook to manage editing state
 * @returns { isEditing, editedProfile, setEditedProfile, toggleEditing }
 */
export const useProfileEdit = () => {
  const [profile] = useAtom(profileAtom);

  useEffect(() => {
    logger.debug('useProfileEdit hook mounted');
  }, []);

  return {
    profile,
    canEdit: profile !== null,
  };
};

/**
 * Hook for profile error handling
 * @returns { error, clearError, hasError }
 */
export const useProfileError = () => {
  const [error, setError] = useAtom(errorAtom);

  const clearError = (): void => {
    logger.debug('Clearing profile error');
    setError(null);
  };

  return {
    error,
    clearError,
    hasError: error !== null,
  };
};
