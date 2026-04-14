export interface Contact {
  id: string;
  companyName: string;
  contactName: string;
  address: string;
  city?: string;
  mobileNumber: string;
  alternateNumber?: string;
  email?: string;
  gstNumber?: string;
  gstType?: 'Regular' | 'Composition' | 'Unregistered' | 'Consumer';
  latitude?: number;
  longitude?: number;
  visitingCardImage?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateContactDto {
  companyName: string;
  contactName: string;
  address: string;
  city?: string;
  mobileNumber: string;
  alternateNumber?: string;
  email?: string;
  gstNumber?: string;
  gstType?: string;
  latitude?: number;
  longitude?: number;
  tags?: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
