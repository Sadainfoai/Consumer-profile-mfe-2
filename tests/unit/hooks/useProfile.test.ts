/**
 * Unit tests for useProfile hook
 * Tests data fetching, error handling, and refetch functionality
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useProfile } from '@/hooks/useProfile';
import * as profileService from '@/services/mock-profile.service';
import React from 'react';
import { Provider, createStore } from 'jotai';

// Mock the profile service
vi.mock('@/services/mock-profile.service');

describe('useProfile Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const createWrapper = () => {
    const store = createStore();
    return ({ children }: { children: React.ReactNode }) =>
      React.createElement(Provider, { store }, children);
  };

  it('should fetch profile on mount when shouldFetch is true', async () => {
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

    vi.mocked(profileService.fetchProfile).mockResolvedValue({
      success: true,
      data: mockProfile,
    });

    const { result } = renderHook(() => useProfile(true), { wrapper: createWrapper() });

    expect(result.current.profile).toBeNull();

    // Effect triggers fetch shortly after mount
    await waitFor(() => {
      expect(result.current.isLoading).toBe(true);
    });

    // After fetch completes
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.profile).toEqual(mockProfile);
    expect(result.current.error).toBeNull();
  });

  it('should not fetch on mount when shouldFetch is false', async () => {
    const { result } = renderHook(() => useProfile(false), { wrapper: createWrapper() });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.profile).toBeNull();
    expect(vi.mocked(profileService.fetchProfile)).not.toHaveBeenCalled();
  });

  it('should handle fetch errors gracefully', async () => {
    const errorMessage = 'Network error';
    vi.mocked(profileService.fetchProfile).mockResolvedValue({
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message: errorMessage,
      },
    });

    const { result } = renderHook(() => useProfile(true), { wrapper: createWrapper() });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe(errorMessage);
    expect(result.current.profile).toBeNull();
  });

  it('should refetch profile on demand', async () => {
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

    vi.mocked(profileService.fetchProfile).mockResolvedValue({
      success: true,
      data: mockProfile,
    });

    const { result } = renderHook(() => useProfile(false), { wrapper: createWrapper() });

    // Manual refetch
    await act(async () => {
      await result.current.refetch();
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.profile).toEqual(mockProfile);
  });

  it('should reset profile state', async () => {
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

    vi.mocked(profileService.fetchProfile).mockResolvedValue({
      success: true,
      data: mockProfile,
    });

    const { result } = renderHook(() => useProfile(true), { wrapper: createWrapper() });

    await waitFor(() => {
      expect(result.current.profile).not.toBeNull();
    });

    // Reset state
    await act(async () => {
      await result.current.reset();
    });

    expect(result.current.profile).toBeNull();
    expect(result.current.error).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });
});
