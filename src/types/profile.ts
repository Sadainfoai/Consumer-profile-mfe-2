/**
 * Profile entity types and interfaces
 */

export interface Address {
  city: string;
  state: string;
  pinCode: string;
}

export interface Profile {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  panOrId: string;
  address: Address;
  createdAt?: string;
  lastUpdated?: string;
}

export interface ProfileResponse {
  success: boolean;
  data?: Profile;
  error?: {
    code: string;
    message: string;
  };
}
