'use client';

import { Listing } from '@/types/listing';

interface ListingSidebarProps {
  listings: Listing[];
  selectedListing: Listing | null;
  onSelectListing: (listing: Listing) => void;
  isLoading: boolean;
}

export default function ListingSidebar({
  listings,
  selectedListing,
  onSelectListing,
  isLoading,
}: ListingSidebarProps) {
  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
            <div className="h-3 bg-gray-100 rounded w-1/2 mb-1" />
            <div className="h-3 bg-gray-100 rounded w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        <svg
          className="mx-auto h-12 w-12 text-gray-300 mb-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <p className="text-sm font-medium">No listings yet</p>
        <p className="text-xs mt-1">Approved listings will appear here</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-100">
      {listings.map((listing) => (
        <button
          key={listing.id}
          onClick={() => onSelectListing(listing)}
          className={`w-full text-left p-4 hover:bg-blue-50 transition-colors ${
            selectedListing?.id === listing.id
              ? 'bg-blue-50 border-l-4 border-blue-500'
              : 'border-l-4 border-transparent'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-medium text-sm text-gray-900 truncate">
              {listing.name}
            </h3>
            <span className="shrink-0 inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
              {listing.category}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1 truncate">
            {listing.address}
          </p>
          <p className="text-xs text-gray-600 mt-1 line-clamp-2">
            {listing.description}
          </p>
          {listing.nearest_metro_station && (
            <p className="text-xs text-blue-600 mt-1.5 flex items-center gap-1">
              <span>🚇</span>
              <span>
                {listing.nearest_metro_station} — {listing.metro_distance_km} km
              </span>
            </p>
          )}
        </button>
      ))}
    </div>
  );
}
