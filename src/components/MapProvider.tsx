'use client';

import { LoadScript } from '@react-google-maps/api';
import { ReactNode } from 'react';

const libraries: ('places')[] = ['places'];

interface MapProviderProps {
  children: ReactNode;
}

export default function MapProvider({ children }: MapProviderProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
        <div className="text-center p-6">
          <p className="text-gray-500 text-sm font-medium">
            Google Maps API key not configured
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your .env.local
          </p>
        </div>
      </div>
    );
  }

  return (
    <LoadScript googleMapsApiKey={apiKey} libraries={libraries}>
      {children}
    </LoadScript>
  );
}
