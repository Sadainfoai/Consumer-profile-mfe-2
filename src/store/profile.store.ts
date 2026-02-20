/**
 * Profile state atoms using Jotai
 * Lightweight, primitive-based state management
 */

import { atom } from 'jotai';
import { Profile } from '@/types/profile';

/**
 * Primary atoms
 */
export const profileAtom = atom<Profile | null>(null);
export const isLoadingAtom = atom<boolean>(false);
export const errorAtom = atom<string | null>(null);

/**
 * UI state atoms
 */
export const isEditingAtom = atom<boolean>(false);
export const selectedFieldAtom = atom<string | null>(null);

/**
 * Derived atoms (computed/selectors)
 */
export const hasErrorAtom = atom((get) => {
  return get(errorAtom) !== null;
});

export const isIdleAtom = atom((get) => {
  return !get(isLoadingAtom) && !get(hasErrorAtom);
});

export const profileNameAtom = atom((get) => {
  const profile = get(profileAtom);
  return profile?.fullName ?? 'User';
});

export const profileEmailAtom = atom((get) => {
  const profile = get(profileAtom);
  return profile?.email ?? '';
});

/**
 * Write-only atoms for actions
 */
export const resetProfileAtom = atom(null, (get, set) => {
  set(profileAtom, null);
  set(errorAtom, null);
  set(isLoadingAtom, false);
  set(isEditingAtom, false);
  set(selectedFieldAtom, null);
});

export const setErrorAtom = atom(null, (_get, set, error: string | null) => {
  set(errorAtom, error);
  if (error) {
    set(isLoadingAtom, false);
  }
});

export const setLoadingAtom = atom(null, (_get, set, loading: boolean) => {
  set(isLoadingAtom, loading);
  if (loading) {
    set(errorAtom, null);
  }
});
