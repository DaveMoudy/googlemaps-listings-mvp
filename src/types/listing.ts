export interface Listing {
  id: string;
  name: string;
  address: string;
  description: string;
  category: string;
  latitude: number;
  longitude: number;
  status: 'pending' | 'approved' | 'rejected';
  metro_distance_km: number | null;
  nearest_metro_station: string | null;
  created_at: string;
  updated_at: string;
}

export interface ListingFormData {
  name: string;
  address: string;
  description: string;
  category: string;
}

export type ListingStatus = 'pending' | 'approved' | 'rejected';

export const CATEGORIES = [
  'Restaurant',
  'Retail',
  'Healthcare',
  'Education',
  'Entertainment',
  'Services',
  'Real Estate',
  'Other',
] as const;
