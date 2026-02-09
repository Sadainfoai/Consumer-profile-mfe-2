# Contract: Mock Profile Service API

**Feature**: `001-profile-mfe` | **Date**: 2026-02-09 | **Version**: 1.0.0

## Overview

This contract defines the interface between the Profile MFE and its mock profile data service. The service provides profile information via a simple, in-memory API with no real HTTP calls.

## Service Interface

### Function: `getProfile()`

Fetches the user's profile information.

**Signature**:
```typescript
function getProfile(): Promise<ProfileResponse>
```

**Input**: None

**Output**:
```typescript
interface ProfileResponse {
  success: boolean;
  data?: Profile;
  error?: {
    code: string;
    message: string;
  };
}

interface Profile {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  panOrId: string;
  address: {
    city: string;
    state: string;
    pinCode: string;
  };
  createdAt?: string;
  lastUpdated?: string;
}
```

### Success Response

**HTTP Status** (if wrapped in HTTP): `200 OK`

**Body**:
```json
{
  "success": true,
  "data": {
    "id": "demo-001",
    "fullName": "Rajesh Kumar",
    "email": "rajesh.kumar@example.com",
    "mobile": "+919876543210",
    "dateOfBirth": "1990-05-15",
    "panOrId": "ABCDE1234F",
    "address": {
      "city": "Bangalore",
      "state": "Karnataka",
      "pinCode": "560001"
    },
    "createdAt": "2025-01-01T00:00:00Z",
    "lastUpdated": "2025-06-01T00:00:00Z"
  }
}
```

**Latency**: ~500ms (simulated)

### Error Response

**HTTP Status** (if wrapped in HTTP): `500 Internal Server Error`

**Body**:
```json
{
  "success": false,
  "error": {
    "code": "PROFILE_FETCH_FAILED",
    "message": "Failed to fetch profile"
  }
}
```

**Latency**: ~500ms (simulated)

### Possible Error Codes

| Code | Message | Retryable | Cause |
|------|---------|-----------|-------|
| `PROFILE_FETCH_FAILED` | "Failed to fetch profile" | Yes | Service error or simulated failure |
| `SERVICE_TIMEOUT` | "The request took too long" | Yes | Simulated timeout |
| `INVALID_RESPONSE` | "Received an invalid response" | Yes | Malformed data |
| `UNKNOWN` | "An unexpected error occurred" | Yes | Unhandled exception |

## Mock Profile Data

### Default Profile

```json
{
  "id": "demo-001",
  "fullName": "Rajesh Kumar",
  "email": "rajesh.kumar@example.com",
  "mobile": "+919876543210",
  "dateOfBirth": "1990-05-15",
  "panOrId": "ABCDE1234F",
  "address": {
    "city": "Bangalore",
    "state": "Karnataka",
    "pinCode": "560001"
  },
  "createdAt": "2025-01-01T00:00:00Z",
  "lastUpdated": "2025-06-01T00:00:00Z"
}
```

## Implementation Notes

1. **In-Memory Only**: No HTTP calls or real backend integration; data is hardcoded or stored in memory.
2. **Latency Simulation**: Service introduces a ~500ms delay to simulate network latency.
3. **Error Simulation**: Service can be configured to simulate errors for testing; see `setProfileServiceError()`.
4. **Validation**: Service validates response structure before returning; invalid responses are caught and converted to error responses.
5. **No Authentication**: MVP does not require authentication; service returns a single demo profile.

## Usage Example

```typescript
import { getProfile } from './services/mock-profile.service';

// Success path
try {
  const response = await getProfile();
  if (response.success && response.data) {
    console.log('Profile loaded:', response.data);
  } else if (response.error) {
    console.error('Service error:', response.error);
  }
} catch (error) {
  console.error('Unexpected error:', error);
}

// Error path (for testing)
import { setProfileServiceError } from './services/mock-profile.service';
setProfileServiceError(true);
const errorResponse = await getProfile();
// errorResponse.error will be populated
```

## Testing

### Happy Path Test

```typescript
test('getProfile returns valid profile on success', async () => {
  const response = await getProfile();
  expect(response.success).toBe(true);
  expect(response.data).toBeDefined();
  expect(response.data?.fullName).toBe('Rajesh Kumar');
  expect(response.data?.mobile).toBe('+919876543210');
});
```

### Error Path Test

```typescript
test('getProfile returns error when service fails', async () => {
  setProfileServiceError(true);
  const response = await getProfile();
  expect(response.success).toBe(false);
  expect(response.error).toBeDefined();
  expect(response.error?.code).toBe('PROFILE_FETCH_FAILED');
  setProfileServiceError(false); // Cleanup
});
```

### Latency Test

```typescript
test('getProfile resolves after ~500ms', async () => {
  const start = performance.now();
  await getProfile();
  const duration = performance.now() - start;
  expect(duration).toBeGreaterThanOrEqual(500);
});
```

## Future Enhancements (Out of Scope for MVP)

- Add HTTP/REST wrapper for real backend integration.
- Add authentication token passing.
- Support multiple profiles (list endpoint).
- Add real database persistence.
- Add caching/local storage.

---

**Contract Version**: 1.0.0 | **Status**: Stable | **Last Updated**: 2026-02-09
