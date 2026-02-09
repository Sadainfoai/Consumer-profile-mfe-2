# Data Model: Profile Page (Profile MFE)

**Feature**: `001-profile-mfe` | **Date**: 2026-02-09 | **Status**: Design Phase 1

## Overview

The Profile MFE manages a single entity (Profile) representing user profile information. All data is mocked (in-memory) for the MVP; no persistent storage or backend integration is required.

---

## Entity: Profile

### Purpose
Represents a consumer's profile information displayed on the Profile page. All fields are read-only in this MVP.

### Fields

| Field | Type | Required | Constraints | Notes |
|-------|------|----------|-------------|-------|
| `id` | string | Yes | UUID or identifier | Unique profile identifier |
| `fullName` | string | Yes | 1–255 chars | Display name of the customer |
| `email` | string | Yes | Valid email format | Primary email address |
| `mobile` | string | Yes | E.164 or local format | Raw, unmasked mobile number; masking applied in UI |
| `dateOfBirth` | string | Yes | ISO 8601 or readable | Birth date (read-only); can be formatted for display |
| `panOrId` | string | Yes | 1–20 chars | Government ID (PAN, Aadhaar, etc.); raw, unmasked; masking in UI |
| `address` | object | Yes | See Address object | Current address (city, state, pin code) |
| `createdAt` | string (ISO) | No | ISO 8601 timestamp | Account creation date (informational) |
| `lastUpdated` | string (ISO) | No | ISO 8601 timestamp | Profile last modification date (informational) |

### TypeScript Definition

```typescript
// src/types/profile.ts

export interface Address {
  city: string;           // City name (e.g., "Bangalore")
  state: string;          // State/Province (e.g., "Karnataka")
  pinCode: string;        // Postal code (e.g., "560001")
}

export interface Profile {
  id: string;
  fullName: string;
  email: string;
  mobile: string;         // E.164 format: +919876543210
  dateOfBirth: string;    // ISO date: "1990-05-15"
  panOrId: string;        // e.g., "ABCDE1234F"
  address: Address;
  createdAt?: string;     // ISO timestamp
  lastUpdated?: string;   // ISO timestamp
}

export interface ProfileResponse {
  success: boolean;
  data?: Profile;
  error?: {
    code: string;
    message: string;
  };
}
```

### Validation Rules

1. **fullName**: Non-empty, max 255 characters.
2. **email**: Valid email format (RFC 5322 simplified).
3. **mobile**: E.164 format or local format (9–15 digits); preserved for masking.
4. **dateOfBirth**: ISO date (YYYY-MM-DD); must be past date.
5. **panOrId**: Alphanumeric, 1–20 characters, must end with at least 4 characters for masking.
6. **address**:
   - `city`: Non-empty, max 100 characters.
   - `state`: Non-empty, max 100 characters.
   - `pinCode`: 1–20 characters (supports various postal code formats).

### Constraints

- **Immutable**: Profile is read-only in this MVP; no update operations.
- **Single Instance**: Mock service returns a single demo profile (no list or pagination).
- **No Relationships**: No foreign keys or dependent entities in MVP.

---

## Entity: MaskingRule

### Purpose
Defines how sensitive fields are masked in the UI.

### Rules

```typescript
// src/utils/masking.ts

export interface MaskingRule {
  fieldName: 'mobile' | 'panOrId';
  maskChar: string;       // Character to use for masking (default: '*')
  visibleDigits: number;  // Number of trailing characters to show (default: 4)
}

export const DEFAULT_MASKING_RULES: Record<string, MaskingRule> = {
  mobile: {
    fieldName: 'mobile',
    maskChar: '*',
    visibleDigits: 4,
  },
  panOrId: {
    fieldName: 'panOrId',
    maskChar: '*',
    visibleDigits: 4,
  },
};

// Masking utility
export function maskValue(value: string, rule: MaskingRule): string {
  if (!value || value.length <= rule.visibleDigits) {
    return value;
  }
  const masked = rule.maskChar.repeat(value.length - rule.visibleDigits);
  const visible = value.slice(-rule.visibleDigits);
  return masked + visible;
}

// Example: maskValue('+919876543210', DEFAULT_MASKING_RULES.mobile) → "**********3210"
```

### UI Annotation (Accessibility)

Masked values include aria-labels for screen readers:

```typescript
export function getMaskedLabel(fieldName: string, value: string): string {
  if (fieldName === 'mobile') {
    const lastDigits = value.slice(-4);
    return `Mobile ending in ${lastDigits}`;
  }
  if (fieldName === 'panOrId') {
    const lastChars = value.slice(-4).toUpperCase();
    return `ID ending in ${lastChars}`;
  }
  return value;
}

// Example: getMaskedLabel('mobile', '+919876543210') → "Mobile ending in 3210"
```

---

## Entity: ErrorState

### Purpose
Represents error conditions returned by the mock profile service.

### Fields

```typescript
// src/types/errors.ts

export interface AppError {
  code: string;                      // Error code (e.g., "PROFILE_FETCH_FAILED")
  message: string;                   // User-friendly error message
  details?: string;                  // Technical details (logged, not shown to user)
  retryable: boolean;                // Whether user can retry
  timestamp: string;                 // ISO timestamp when error occurred
}

export enum ErrorCode {
  PROFILE_FETCH_FAILED = 'PROFILE_FETCH_FAILED',
  SERVICE_TIMEOUT = 'SERVICE_TIMEOUT',
  INVALID_RESPONSE = 'INVALID_RESPONSE',
  UNKNOWN = 'UNKNOWN',
}

export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  [ErrorCode.PROFILE_FETCH_FAILED]: 'We\'re unable to load your profile right now. Please try again later.',
  [ErrorCode.SERVICE_TIMEOUT]: 'The request took too long. Please try again.',
  [ErrorCode.INVALID_RESPONSE]: 'Received an invalid profile response. Please try again.',
  [ErrorCode.UNKNOWN]: 'An unexpected error occurred. Please try again.',
};
```

---

## State Management (Jotai)

### Atoms

```typescript
// src/store/profile.store.ts

import { atom } from 'jotai';
import { Profile, AppError } from '../types';

// Profile data
export const profileAtom = atom<Profile | null>(null);

// Loading state
export const isLoadingAtom = atom<boolean>(false);

// Error state
export const errorAtom = atom<AppError | null>(null);

// Derived atoms
export const isErrorAtom = atom((get) => get(errorAtom) !== null);
export const hasProfileAtom = atom((get) => get(profileAtom) !== null);
export const isIdleAtom = atom((get) => !get(isLoadingAtom) && !get(isErrorAtom));
```

### Use Cases

1. **Fetch Profile**: Set `isLoadingAtom=true`, call service, update `profileAtom` or `errorAtom`.
2. **Retry**: Reset `errorAtom=null`, reset `profileAtom=null`, fetch again.
3. **Display**: Read `profileAtom`, `isLoadingAtom`, `errorAtom` in components.

---

## Mock Service Contract

### Function Signature

```typescript
// src/services/mock-profile.service.ts

export async function getProfile(): Promise<Profile> {
  // Simulates network latency with 500ms delay
  // Resolves with mock profile or rejects with error
}

export function setProfileServiceError(shouldError: boolean): void {
  // For testing: toggle error simulation
}
```

### Mock Response

```typescript
const MOCK_PROFILE: Profile = {
  id: 'demo-001',
  fullName: 'Rajesh Kumar',
  email: 'rajesh.kumar@example.com',
  mobile: '+919876543210',
  dateOfBirth: '1990-05-15',
  panOrId: 'ABCDE1234F',
  address: {
    city: 'Bangalore',
    state: 'Karnataka',
    pinCode: '560001',
  },
  createdAt: '2025-01-01T00:00:00Z',
  lastUpdated: '2025-06-01T00:00:00Z',
};
```

### Success Path

```
Request: getProfile()
Response: {
  success: true,
  data: { ...MOCK_PROFILE }
}
Status: 200 (if HTTP)
Latency: ~500ms
```

### Error Path

```
Request: getProfile() [when error flag set]
Response: {
  success: false,
  error: {
    code: 'PROFILE_FETCH_FAILED',
    message: 'Failed to fetch profile'
  }
}
Status: 500 (if HTTP)
Latency: ~500ms
```

---

## Relationships & Dependencies

```
┌─────────────┐
│   Profile   │ (1 entity, no relationships)
└─────────────┘
      │
      ├─→ Address (nested object, not separate entity)
      │
      └─→ [Masking Rules] (applied in UI layer)
           - mobile: show last 4 digits
           - panOrId: show last 4 characters
```

No foreign keys, references, or external dependencies in this MVP.

---

## Accessibility Considerations

### Masked Field Announcements

Screen readers MUST announce masked fields with meaning:

| Field | Masked Display | Screen Reader Announcement |
|-------|----------------|---------------------------|
| mobile | `**********3210` | "Mobile ending in 3210" |
| panOrId | `*******AB12` | "ID ending in AB12" |

### Field Labels

All fields MUST have accessible labels (either `<label>` or `aria-label`):

```html
<fieldset>
  <legend>Profile Information</legend>
  
  <div class="form-group">
    <label for="fullName">Full Name</label>
    <div id="fullName" role="text">Rajesh Kumar</div>
  </div>
  
  <div class="form-group">
    <label for="mobile">Mobile Number</label>
    <div id="mobile" role="text" aria-label="Mobile ending in 3210">**********3210</div>
  </div>
  
  <!-- Etc. -->
</fieldset>
```

---

## Validation & Error Handling

### Response Validation

```typescript
export function validateProfile(data: unknown): Profile {
  // Validate each field per constraints
  // Throw AppError if invalid
  // Return validated Profile
}
```

### Error Cases

| Scenario | Error Code | User Message |
|----------|-----------|--------------|
| Network failure | `PROFILE_FETCH_FAILED` | "We're unable to load your profile right now..." |
| Service timeout | `SERVICE_TIMEOUT` | "The request took too long..." |
| Invalid data structure | `INVALID_RESPONSE` | "Received an invalid response..." |
| Unexpected exception | `UNKNOWN` | "An unexpected error occurred..." |

All errors include a retry button for the user.

---

## Summary

The Profile MFE manages a single, read-only Profile entity. Data is entirely mocked, validated at the service layer, and presented in the UI with masking and accessibility annotations. No relationships or dependencies exist in the MVP; the model is intentionally minimal and focused.

**Next Steps**: 
- Implement service layer (`mock-profile.service.ts`).
- Build state atoms (`profile.store.ts`).
- Create UI components that render the Profile with masking.
- Add tests for validation and masking logic.
