/**
 * Unit tests for Jotai profile store
 * Tests atoms, derived atoms, and state management
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useAtom } from 'jotai';
import { Provider, createStore } from 'jotai';
import React from 'react';
import {
  profileAtom,
  isLoadingAtom,
  errorAtom,
  hasErrorAtom,
  isIdleAtom,
  profileNameAtom,
  profileEmailAtom,
  resetProfileAtom,
  setErrorAtom,
  setLoadingAtom,
} from '@/store/profile.store';

const createTestWrapper = (store: ReturnType<typeof createStore>) => {
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(Provider, { store }, children);
};

describe('Profile Store (Jotai)', () => {
  describe('Primary Atoms', () => {
    it('should initialize profileAtom as null', () => {
      const { result } = renderHook(() => useAtom(profileAtom));
      expect(result.current[0]).toBeNull();
    });

    it('should initialize isLoadingAtom as false', () => {
      const { result } = renderHook(() => useAtom(isLoadingAtom));
      expect(result.current[0]).toBe(false);
    });

    it('should initialize errorAtom as null', () => {
      const { result } = renderHook(() => useAtom(errorAtom));
      expect(result.current[0]).toBeNull();
    });

    it('should set profile data', () => {
      const { result } = renderHook(() => useAtom(profileAtom));

      const mockProfile = {
        id: 'prof-001',
        fullName: 'John Doe',
        email: 'john@example.com',
        mobile: '9876543210',
        dateOfBirth: '1990-05-15',
        panOrId: 'ABCDE1234F',
        address: {
          city: 'Bangalore',
          state: 'Karnataka',
          pinCode: '560001',
        },
      };

      act(() => {
        result.current[1](mockProfile);
      });

      expect(result.current[0]).toEqual(mockProfile);
    });

    it('should set loading state', () => {
      const { result } = renderHook(() => useAtom(isLoadingAtom));

      act(() => {
        result.current[1](true);
      });

      expect(result.current[0]).toBe(true);
    });

    it('should set error message', () => {
      const { result } = renderHook(() => useAtom(errorAtom));

      act(() => {
        result.current[1]('Network error');
      });

      expect(result.current[0]).toBe('Network error');
    });
  });

  describe('Derived Atoms', () => {
    it('should derive hasErrorAtom from errorAtom', () => {
      const store = createStore();
      const wrapper = createTestWrapper(store);
      
      // Create both hooks in the same context
      const { result: hasErrorResult } = renderHook(() => useAtom(hasErrorAtom), { wrapper });
      const { result: errorResult } = renderHook(() => useAtom(errorAtom), {
        wrapper,
      });

      // Initially no error (hasErrorAtom derives from errorAtom which is null)
      expect(hasErrorResult.current[0]).toBe(false);

      // Set error using errorAtom
      act(() => {
        errorResult.current[1]('Test error');
      });

      // Check hasErrorAtom is now true with updated value
      expect(hasErrorResult.current[0]).toBe(true);
    });

    it('should derive isIdleAtom when not loading and no error', () => {
      const { result: loadingResult } = renderHook(() => useAtom(isLoadingAtom));
      const { result: errorResult } = renderHook(() => useAtom(errorAtom));

      // Set to idle state (not loading, no error)
      act(() => {
        loadingResult.current[1](false);
        errorResult.current[1](null);
      });

      const { result: isIdleResult } = renderHook(() => useAtom(isIdleAtom));
      expect(isIdleResult.current[0]).toBe(true);
    });

    it('should derive profileNameAtom from profile', () => {
      const { result: profileResult } = renderHook(() => useAtom(profileAtom));

      const mockProfile = {
        id: 'prof-001',
        fullName: 'Jane Doe',
        email: 'jane@example.com',
        mobile: '9876543211',
        dateOfBirth: '1991-06-20',
        panOrId: 'XYZAB5678F',
        address: {
          city: 'Mumbai',
          state: 'Maharashtra',
          pinCode: '400001',
        },
      };

      act(() => {
        profileResult.current[1](mockProfile);
      });

      const { result: nameResult } = renderHook(() => useAtom(profileNameAtom));
      expect(nameResult.current[0]).toBe('Jane Doe');
    });

    it('should return default name when profile is null', () => {
      // Reset profileAtom to ensure it's null
      const { result: profileResult } = renderHook(() => useAtom(profileAtom));
      act(() => {
        profileResult.current[1](null);
      });

      const { result: nameResult } = renderHook(() => useAtom(profileNameAtom));
      expect(nameResult.current[0]).toBe('User');
    });

    it('should derive profileEmailAtom from profile', () => {
      const { result: profileResult } = renderHook(() => useAtom(profileAtom));

      const mockProfile = {
        id: 'prof-001',
        fullName: 'Test User',
        email: 'test@example.com',
        mobile: '9876543212',
        dateOfBirth: '1992-07-25',
        panOrId: 'TEST1234F',
        address: {
          city: 'Delhi',
          state: 'Delhi',
          pinCode: '110001',
        },
      };

      act(() => {
        profileResult.current[1](mockProfile);
      });

      const { result: emailResult } = renderHook(() => useAtom(profileEmailAtom));
      expect(emailResult.current[0]).toBe('test@example.com');
    });

    it('should return empty string when profile is null', () => {
      // Reset profileAtom to ensure it's null
      const { result: profileResult } = renderHook(() => useAtom(profileAtom));
      act(() => {
        profileResult.current[1](null);
      });

      const { result: emailResult } = renderHook(() => useAtom(profileEmailAtom));
      expect(emailResult.current[0]).toBe('');
    });
  });

  describe('Action Atoms', () => {
    it('should reset profile state with resetProfileAtom', () => {
      const { result: profileResult } = renderHook(() => useAtom(profileAtom));
      const { result: loadingResult } = renderHook(() => useAtom(isLoadingAtom));
      const { result: errorResult } = renderHook(() => useAtom(errorAtom));
      const { result: resetResult } = renderHook(() => useAtom(resetProfileAtom));

      // Set initial state
      act(() => {
        profileResult.current[1]({
          id: 'prof-001',
          fullName: 'John',
          email: 'john@example.com',
          mobile: '9876543210',
          dateOfBirth: '1990-05-15',
          panOrId: 'ABCDE1234F',
          address: {
            city: 'Bangalore',
            state: 'Karnataka',
            pinCode: '560001',
          },
        });
        loadingResult.current[1](true);
        errorResult.current[1]('Some error');
      });

      // Reset
      act(() => {
        resetResult.current[1]();
      });

      // Verify reset
      const { result: profileResetResult } = renderHook(() =>
        useAtom(profileAtom)
      );
      const { result: loadingResetResult } = renderHook(() =>
        useAtom(isLoadingAtom)
      );
      const { result: errorResetResult } = renderHook(() => useAtom(errorAtom));

      expect(profileResetResult.current[0]).toBeNull();
      expect(loadingResetResult.current[0]).toBe(false);
      expect(errorResetResult.current[0]).toBeNull();
    });

    it('should set error with setErrorAtom', () => {
      const { result: setErrorResult } = renderHook(() => useAtom(setErrorAtom));
      const { result: errorResult } = renderHook(() => useAtom(errorAtom));

      const errorMsg = 'Test error message';

      act(() => {
        setErrorResult.current[1](errorMsg);
      });

      const { result: errorUpdated } = renderHook(() => useAtom(errorAtom));
      expect(errorUpdated.current[0]).toBe(errorMsg);
    });

    it('should set loading with setLoadingAtom', () => {
      const { result: setLoadingResult } = renderHook(() =>
        useAtom(setLoadingAtom)
      );
      const { result: loadingResult } = renderHook(() => useAtom(isLoadingAtom));

      act(() => {
        setLoadingResult.current[1](true);
      });

      const { result: loadingUpdated } = renderHook(() => useAtom(isLoadingAtom));
      expect(loadingUpdated.current[0]).toBe(true);
    });

    it('should clear error when setting loading', () => {
      const { result: errorResult } = renderHook(() => useAtom(errorAtom));
      const { result: setLoadingResult } = renderHook(() =>
        useAtom(setLoadingAtom)
      );

      // Set initial error
      act(() => {
        errorResult.current[1]('Some error');
      });

      // Set loading
      act(() => {
        setLoadingResult.current[1](true);
      });

      // Error should be cleared
      const { result: errorCleared } = renderHook(() => useAtom(errorAtom));
      expect(errorCleared.current[0]).toBeNull();
    });
  });

  describe('State Consistency', () => {
    it('should maintain state consistency across multiple updates', () => {
      const { result: profileResult } = renderHook(() => useAtom(profileAtom));
      const { result: loadingResult } = renderHook(() => useAtom(isLoadingAtom));

      const mockProfile = {
        id: 'prof-001',
        fullName: 'John Doe',
        email: 'john@example.com',
        mobile: '9876543210',
        dateOfBirth: '1990-05-15',
        panOrId: 'ABCDE1234F',
        address: {
          city: 'Bangalore',
          state: 'Karnataka',
          pinCode: '560001',
        },
      };

      // Sequence of updates
      act(() => {
        loadingResult.current[1](true);
      });

      act(() => {
        profileResult.current[1](mockProfile);
      });

      act(() => {
        loadingResult.current[1](false);
      });

      // Verify final state
      const { result: finalProfile } = renderHook(() => useAtom(profileAtom));
      const { result: finalLoading } = renderHook(() => useAtom(isLoadingAtom));

      expect(finalProfile.current[0]).toEqual(mockProfile);
      expect(finalLoading.current[0]).toBe(false);
    });
  });
});
